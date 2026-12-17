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
      [-1, 0],
      [0, 1],
      [1, 0],
      [0, -1],
    ]

    const visited: boolean[][] = Array.from({ length: rows }, () => Array(cols).fill(false))

    const dfs = (r: number, c: number, currentNumber: number, result: Set<string>): void => {
      if (currentNumber === 9) {
        result.add([r, c].toString())
        return
      }

      visited[r][c] = true

      for (const [dr, dc] of directions) {
        const nr = r + dr
        const nc = c + dc

        if (
          nr >= 0 && nr < rows && nc >= 0 && nc < cols &&
          grid[nr][nc] === currentNumber + 1 && !visited[nr][nc]
        ) {
          dfs(nr, nc, currentNumber + 1, result)
        }
      }

      visited[r][c] = false
    }

    let totalScore = 0

    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (grid[i][j] === 0) {
          const result = new Set<string>()
          dfs(i, j, 0, result)
          totalScore += result.size
        }
      }
    }

    return totalScore
  }

  console.log(findPaths(grid))

})
