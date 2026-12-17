import { BFS, Point, Path } from './BFS'
import * as fs from 'node:fs'

const isTest = false

// @ts-ignore
fs.readFile(isTest ? 'input-test.txt' : 'input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const firstKB = isTest ? 12 : 1024
  const input = data.split('\n')
  const points = input.slice(0, firstKB)
  const otherPoints = input.slice(firstKB)

  const edge = isTest ? 6 : 70

  for (let point of otherPoints) {
    points.push(point)
    const grid: string[][] = Array(edge+1).fill(0).map(() => Array(edge).fill(0))

    for (let i = 0; i <= edge; i++) {
      for (let j = 0; j <= edge; j++) {
        grid[i][j] = points.includes(`${i},${j}`) ? '#' : '.'
      }
    }

    console.log(grid.map(line => line.join('')).join('\n'))

    const bfs = new BFS(grid)
    const result = bfs.findShortestPath({ x: 0, y: 0 }, { x: edge, y: edge }) as Path

    if (result && result.cost !== Infinity) {
      console.log(result.cost)
      // 450 ne
    } else {
      console.log('Path not found', point)
      break
    }
  }

})
