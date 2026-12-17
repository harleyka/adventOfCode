export type Point = { x: number, y: number }
type CheatPath = { path: string[], cheats: (Point & { cheatsCount?: number })[], cheatsCount?: number }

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

  private makePath(end: Point, prev: Point[][][]): Point[][] {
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

  public findShortestPath(start: Point, end: Point): Path {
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

    let cheatingCost = 0

    while (queue.length > 0) {
      let currentState = queue.shift()!
      let currentPoint = currentState.point
      let currentX = currentPoint.x
      let currentY = currentPoint.y
      let currentDirection = currentState.currentDirection
      let currentCost = currentState.currentCost
      let prevPoints = currentState.prevPoints
      let cheating = false

      if (currentX === end.x && currentY === end.y) {
        // console.log('path found', currentCost)
        const possiblePaths = this.makePath(end, prev)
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
        let newX = currentX + this.directions[i].x
        let newY = currentY + this.directions[i].y
        let newCost = currentCost + 1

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
          }
        }
      }
    }

    return resultPath
  }

  public bfsWithCheat(start: Point, end: Point): CheatPath[] {
    const queue: [Point, string[], (Point & { cheatsCount?: number })[], number][] = [[start, [`${start.x},${start.y}`], [], 0]]
    const distances: { [key: string]: number } = { [`${start.x},${start.y}`]: 0 }
    const allPaths: CheatPath[] = []

    while (queue.length > 0) {
      let [point, path, cheats, cheatsCount] = queue.shift()!

      if (point.x === end.x && point.y === end.y) {
        allPaths.push({
          path,
          cheats,
        })
      }

      for (const direction of DIRECTIONS) {
        const newX = point.x + direction.x
        const newY = point.y + direction.y

        if (newX > 0 && newX < this.rows - 1 && newY > 0 && newY < this.cols - 1) {
          const neighbor = { x: newX, y: newY }
          const neighborKey = `${neighbor.x},${neighbor.y}`

          if (this.grid[newX][newY] === '#' && cheatsCount <= 2) {
            // cheating
            if (cheatsCount < 2) {
              cheats = [...cheats, { ...neighbor, cheatsCount }]
            }
            cheatsCount++
          }

          if (this.grid[newX][newY] !== '#' || cheatsCount <= 2) {
            if (!(neighborKey in distances)) {
              distances[neighborKey] = distances[`${point.x},${point.y}`] + 1
              queue.push([neighbor, [...path, `${neighbor.x},${neighbor.y}`], [...cheats], cheatsCount])
            } else if (distances[neighborKey] === distances[`${point.x},${point.y}`] + 1) {
              queue.push([neighbor, [...path, `${neighbor.x},${neighbor.y}`], [...cheats], cheatsCount])
            }
          }
        }
      }
    }

    return allPaths
  }

  public showPath(path: string[], cheats: (Point & { cheatsCount?: number })[]) {
    const grid = this.grid
    for (const coords of path) {
      const [x, y] = coords.split(',').map(Number)
      const cheat = cheats.find(cheat => cheat.x === x && cheat.y === y)
      if (cheat) {
        grid[x][y] = (cheat.cheatsCount! + 1).toString() ?? 'X'
      } else {
        grid[x][y] = 'O'
      }

    }
    console.log('\n')
    console.log(grid.map(line => line.join('')).join('\n'))
  }

  public countCheatsSavingTime(start: Point, end: Point, minSavings: number): number {
    const normalTime = this.findShortestPath(start, end).cost

    console.log(this.grid.map(line => line.join('')).join('\n'))
    const bestTimes = this.bfsWithCheat(start, end)

    for (const { path, cheats } of bestTimes) {
      console.log(cheats)
      this.showPath(path, cheats)
      const cheatTime = path.length - 1
    }

    //const sortedTimes = [...bestTimes].map(path => path.length).sort((a, b) => a - b)




    let count = 0
    // for (const time of sortedTimes) {
    //   if (normalTime - time >= minSavings) count++
    // }

    return count
  }
}
