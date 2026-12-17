export type Point = { x: number, y: number }

type QueueItem = {
  point: Point,
  currentCost: number,
  prevPoints?: Point[],
  cheatsCount: number
}

const DIRECTIONS = [
  { x: 0, y: 1 },  // right
  { x: 1, y: 0 },  // down
  { x: 0, y: -1 }, // left
  { x: -1, y: 0 }  // up
]

export type Path = { cost: number, path: Point[] }

export class BFS {
  private readonly grid: string[][]
  private readonly rows: number
  private readonly cols: number
  private readonly directions: Point[] = DIRECTIONS

  constructor(grid: string[][]) {
    this.grid = grid
    this.rows = grid.length
    this.cols = grid[0].length
  }

  public findShortestPath(start: Point, end: Point, findAllPaths = false): Path | Point[][] {
    let visited: boolean[][] = Array.from({ length: this.rows }, () => Array(this.cols).fill(false))
    let prev: Point[][][] = Array.from({ length: this.rows }, () => Array.from({ length: this.cols }, () => [] as Point[]))
    let dir: number[][] = Array.from({ length: this.rows }, () => Array(this.cols).fill(null))
    let cost: number[][] = Array.from({ length: this.rows }, () => Array(this.cols).fill(Infinity))
    let foundPaths: Set<string> = new Set()

    let queue: QueueItem[] = [{
      point: start,
      currentCost: 0,
      prevPoints: [],
      cheatsCount: 0
    }]

    visited[start.x][start.y] = true
    cost[start.x][start.y] = 0

    let resultPath: Path = { cost: Infinity, path: [] }
    let paths: Point[][] = []

    const makePath = (end: Point, prev: Point[]): Point[][] => {
      let paths: Point[][] = []

      if (!prev) {
        return [[end]]
      }

      const generatePaths = (point: Point, currentPath: Point[]) => {
        if (!prev || prev.length === 0) {
          paths.push([point, ...currentPath])
          return
        }

        for (let pred of prev) {
          generatePaths(pred, [point, ...currentPath])
        }
      }

      generatePaths(end, [])

      return paths
    }

    while (queue.length > 0) {
      let currentState = queue.shift()!
      let currentPoint = currentState.point
      let currentX = currentPoint.x
      let currentY = currentPoint.y
      let currentCost = currentState.currentCost
      let prevPoints = currentState.prevPoints
      let cheatsCount = currentState.cheatsCount

      if (currentX === end.x && currentY === end.y) {
        if (!prevPoints) {
          paths.push([end])
          continue
        }
        const possiblePaths = makePath(end, prevPoints)
        paths.push(...possiblePaths)
      }

      for (let i = 0; i < 4; i++) {
        let newX = currentX + this.directions[i].x
        let newY = currentY + this.directions[i].y
        let newCost = currentCost + 1

        if (newX >= 0 && newY >= 0 && newX < this.rows && newY < this.cols) {
          if (this.grid[newX][newY] === '#' && cheatsCount <= 2) {
            // cheating
            if (cheatsCount < 2) {
              //cheats = [...cheats, { ...neighbor, cheatsCount }]
            }
            cheatsCount++
          }
          if (this.grid[newX][newY] !== '#' || cheatsCount <= 2) {
            if (newCost <= cost[newX][newY]) {
              cost[newX][newY] = newCost
              visited[newX][newY] = true
              prev[newX][newY] = [currentPoint]
              dir[newX][newY] = i
              queue.push({
                point: {x: newX, y: newY},
                currentCost: newCost,
                cheatsCount,
                prevPoints: [...(prevPoints || []), currentPoint]
              })
            }
          }
        }
      }
    }

    // VISUALIZATION
    if (findAllPaths) {
      for (let path of paths) {
        for (let p of path) {
          foundPaths.add(`${p.x},${p.y}`)
        }
      }

      const resultGrid = this.grid
      for (let y = 0; y < this.rows; y++) {
        for (let x = 0; x < this.cols; x++) {
          if (foundPaths.has(`${x},${y}`)) {
            resultGrid[x][y] = 'O'
          }
        }
      }

      console.log(
        this.grid.map(line => line.join('')).join('\n')
      )

      return paths
    }

    return resultPath
  }
}
