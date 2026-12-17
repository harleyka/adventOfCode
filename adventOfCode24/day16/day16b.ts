import { BFS, Point } from './BFS'
import * as fs from 'node:fs'

fs.readFile('input-test.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n')

  const grid = input.map(line => line.split(''))

  const start = input.findIndex(line => line.includes('S'))
  const startPoint: Point = {
    x: start,
    y: input[start].indexOf('S')
  }
  const end = input.findIndex(line => line.includes('E'))
  const endPoint: Point = {
    x: end,
    y: input[end].indexOf('E')
  }

  const bfs = new BFS(grid)
  const result = bfs.countBestPathTiles(startPoint, endPoint)

  if (result) {
    console.log(result) // 98416
  } else {
    console.log('Path not found')
  }
})
