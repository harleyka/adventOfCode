// @ts-ignore
const fs: any = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n');
  const grid = input.map(line => line.split('').map(Number))

  const findPaths = (grid: number[][]): number => {
    const rows = grid.length
    const cols = grid[0].length
    const directions: [number, number][] = [
      [-1, 0], // up
      [0, 1],  // right
      [1, 0],  // down
      [0, -1], // left
    ]

    const visited: boolean[][] = Array.from({ length: rows }, () => Array(cols).fill(false))

    const dfs = (r: number, c: number, currentNumber: number): number => {
      if (currentNumber === 9) return 1

      visited[r][c] = true
      let reachable9Count = 0

      for (const [dr, dc] of directions) {
        const nr = r + dr
        const nc = c + dc

        if (
          nr >= 0 && nr < rows && nc >= 0 && nc < cols &&
          grid[nr][nc] === currentNumber + 1 && !visited[nr][nc]
        ) {
          reachable9Count += dfs(nr, nc, currentNumber + 1)
        }
      }

      visited[r][c] = false
      return reachable9Count
    }

    let totalScore = 0

    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (grid[i][j] === 0) {
          const score = dfs(i, j, 0)
          totalScore += score
        }
      }
    }

    return totalScore
  }

  console.log(findPaths(grid))  // Výstup: 1

})
