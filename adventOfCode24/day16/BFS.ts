export type Point = { x: number, y: number }

type QueueItem = {
  point: Point,
  currentDirection: number,
  currentCost: number,
  prevPoints?: Point[]
}

const DIRECTIONS = [
  { x: 0, y: 1 },  // right
  { x: 1, y: 0 },  // down
  { x: 0, y: -1 }, // left
  { x: -1, y: 0 }  // up
]

type Path = { cost: number, path: Point[] }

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

  private calculateCost(prevDirection: number, newDirection: number): number {
    if (prevDirection === newDirection) {
      return 1
    } else {
      return 1001
    }
  }

  public findShortestPath(start: Point, end: Point, findAllPaths = false): Path | number {
    let visited: boolean[][] = Array.from({ length: this.rows }, () => Array(this.cols).fill(false))
    let prev: Point[][][] = Array.from({ length: this.rows }, () => Array.from({ length: this.cols }, () => [] as Point[]))
    let dir: number[][] = Array.from({ length: this.rows }, () => Array(this.cols).fill(null))
    let cost: number[][] = Array.from({ length: this.rows }, () => Array(this.cols).fill(Infinity))
    let foundPaths: Set<string> = new Set()

    let queue: QueueItem[] = [{
      point: start,
      currentDirection: 0,
      currentCost: 0,
      prevPoints: []
    }]

    visited[start.x][start.y] = true
    cost[start.x][start.y] = 0

    let resultPath: Path = { cost: Infinity, path: [] }
    let minCost = Infinity
    let paths: Point[][] = []

    const makePath = (end: Point, prev: Point[][][]): Point[][] => {
      let paths: Point[][] = []

      if (!prev[end.x][end.y]) {
        return [[end]]
      }

      const generatePaths = (point: Point, currentPath: Point[]) => {
        if (!prev[point.x][point.y] || prev[point.x][point.y].length === 0) {
          paths.push([point, ...currentPath])
          return
        }

        for (let pred of prev[point.x][point.y]) {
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
      let currentDirection = currentState.currentDirection
      let currentCost = currentState.currentCost
      let prevPoints = currentState.prevPoints

      if (currentX === end.x && currentY === end.y) {
        // console.log('path found', currentCost)
        const possiblePaths = makePath(end, prev)
        // let path: Point[] = []
        // let crawl: Point | null = end
        // while (crawl !== null) {
        //   path.push(crawl)
        //   crawl = prev[crawl.x][crawl.y][0] || null
        // }
        // path.reverse()

        if (currentCost < minCost) {
          minCost = currentCost
          paths = [...possiblePaths]

          resultPath.cost = currentCost
          resultPath.path = possiblePaths[0]

        } else if (currentCost === minCost) {
          paths.push(...possiblePaths)
        }
      }

      for (let i = 0; i < 4; i++) {
        // Skip if the direction is opposite of the previous one
        if (DIRECTIONS[i].x === DIRECTIONS[currentDirection].x * -1 && DIRECTIONS[i].y === DIRECTIONS[currentDirection].y * -1) continue

        let newX = currentX + this.directions[i].x
        let newY = currentY + this.directions[i].y
        let newCost = currentCost + this.calculateCost(currentDirection, i)

        if (newX >= 0 && newY >= 0 && newX < this.rows && newY < this.cols && this.grid[newX][newY] !== '#') {
          if (newCost < cost[newX][newY]) {
            cost[newX][newY] = newCost
            visited[newX][newY] = true
            prev[newX][newY] = [currentPoint]
            dir[newX][newY] = i
            queue.push({
              point: { x: newX, y: newY },
              currentDirection: i,
              currentCost: newCost,
              prevPoints: [...(prevPoints || []), currentPoint]
            })
          } else if (findAllPaths && newCost <= cost[newX][newY] + 5005) { // magic number
            prev[newX][newY].push(currentPoint)
            queue.push({
              point: { x: newX, y: newY },
              currentDirection: i,
              currentCost: newCost,
              prevPoints: [...(prevPoints || []), currentPoint]
            })
          }
        }
      }
    }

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

      return foundPaths.size
    }

    return resultPath
  }

  public countBestPathTiles(start: Point, end: Point): number {
    return this.findShortestPath(start, end, true) as number
  }
}
