// @ts-ignore
const fs: any = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n\n')
  const directions: [number, number][] = [
    [-1, 0], // up 1
    [0, 1],  // right 1
    [1, 0],  // down 2
    [0, -1], // left 3
  ]

  const BOX_SYMBOL = 'O'
  const ROBOT_SYMBOL = '@'
  const EMPTY_SYMBOL = '.'
  const BORDER_SYMBOL = '#'

  const warehouse = input[0].split('\n').map((line: string) => line.split(''))
  console.log(warehouse)

  const moves = input[1].split('\n').flatMap((line: string) => line.split(''))

  let directionIndex = 0

  for (let i = 0; i < moves.length; i++) {
    const move = moves[i]
    if (move === '>') {
      directionIndex = 1
    } else if (move === '<') {
      directionIndex = 3
    } else if (move === 'v') {
      directionIndex = 2
    } else if (move === '^') {
      directionIndex = 0
    }
    const direction = directions[directionIndex]

    const replaceBoxes = (x: number, y: number, direction: [number, number]): boolean => {
      const newX = x + direction[0]
      const newY = y + direction[1]

      if (
        newX < 0 ||
        newX >= warehouse.length ||
        newY < 0 ||
        newY >= warehouse[0].length ||
        warehouse[newX][newY] === BORDER_SYMBOL
      ) {
        return false
      }

      if (warehouse[newX][newY] === EMPTY_SYMBOL) {
        warehouse[newX][newY] = BOX_SYMBOL
        warehouse[x][y] = EMPTY_SYMBOL
        return true
      }

      if (warehouse[newX][newY] === BOX_SYMBOL) {
        if (replaceBoxes(newX, newY, direction)) {
          warehouse[newX][newY] = BOX_SYMBOL
          warehouse[x][y] = EMPTY_SYMBOL
          return true
        }
      }

      return false
    }

    const robotPosition = warehouse.findIndex(line => line.includes(ROBOT_SYMBOL))
    const robotX = robotPosition
    const robotY = warehouse[robotPosition].indexOf(ROBOT_SYMBOL)

    let newX = robotX + direction[0]
    let newY = robotY + direction[1]

    if (warehouse[newX][newY] === BOX_SYMBOL) {
      if (replaceBoxes(newX, newY, direction)) {
        warehouse[newX][newY] = ROBOT_SYMBOL
        warehouse[robotX][robotY] = EMPTY_SYMBOL
      }

    } else if (warehouse[newX][newY] === EMPTY_SYMBOL) {
      warehouse[newX][newY] = ROBOT_SYMBOL
      warehouse[robotX][robotY] = EMPTY_SYMBOL
    }
  }

  const calculateGPS = (grid: string[][]) => {
    let sum = 0
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[y].length; x++) {
        if (grid[y][x] === BOX_SYMBOL) {
          sum += 100 * y + x
        }
      }
    }
    return sum
  }

  console.log(warehouse.map(line => line.join('')).join('\n'))

  console.log('GPS: ', calculateGPS(warehouse))
})
