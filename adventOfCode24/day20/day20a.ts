import fs from 'node:fs'
import { BFS, Point } from './BFS'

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
  const shortestPath = bfs.findShortestPath(startPoint, endPoint, true)

  //const paths = bfs.bfsWithCheat(startPoint, endPoint)

  // console.log(startPoint, endPoint)
  // console.log(bfs.countCheatsSavingTime(startPoint, endPoint, 100))
})
