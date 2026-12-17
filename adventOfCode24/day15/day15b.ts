// @ts-ignore
const fs: any = require('node:fs')
fs.readFile('input-test.txt', 'utf8', (err: any, data: string) => {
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

  const oldWarehouse = input[0].split('\n').map((line: string) => line.split(''))
  const warehouse: string[][] = []

  for (let row of oldWarehouse) {
    let newRow: string[] = []

    for (let tile of row) {
      switch (tile) {
        case BORDER_SYMBOL:
          newRow.push('#')
          newRow.push('#')
          break
        case BOX_SYMBOL:
          newRow.push('[')
          newRow.push(']')
          break
        case EMPTY_SYMBOL:
          newRow.push('.')
          newRow.push('.')
          break
        case ROBOT_SYMBOL:
          newRow.push('@')
          newRow.push('.')
          break
      }
    }
    warehouse.push(newRow)
  }
  console.log(warehouse.map(line => line.join('')).join('\n'))

  const moves = input[1].split('\n').flatMap((line: string) => line.split(''))
  console.log(moves)

  let directionIndex = 0

  const replaceBlock = (x: number, y: number, newX: number, newY: number, move: string) => {
    if (move === '<') {
      warehouse[x][y] = '['
      warehouse[x][y + 1] = ']'
    }
    if (move === '>') {
      warehouse[x][y] = '['
      warehouse[x][y + 1] = ']'
    }
    if (move === 'v' || move === '^') {
      const oldSymbol = warehouse[x][y]
      console.log(x, newX)
      console.log(y, newY)

      if (oldSymbol === '[') {
        warehouse[newX][newY] = '['
        warehouse[newX][newY + 1] = ']'
        warehouse[x][y] = '.'
        warehouse[x][y + 1] = '.'
      } else if (oldSymbol === ']') {
        warehouse[newX][newY-1] = ']'
        warehouse[newX][newY] = '['
        warehouse[x][y-1] = '.'
        warehouse[x][y] = '.'
      }

    }
    console.log(warehouse.map(line => line.join('')).join('\n'))
  }

  const replaceBoxes = (x: number, y: number, direction: [number, number], move: string): boolean => {
    console.log('replaceBoxes start', x, y, direction, move, warehouse[x][y])
    const newX = x + direction[0]
    const newY = y + direction[1]

    if (
      newX < 0 ||
      newX >= warehouse.length ||
      newY < 0 ||
      newY + 1 >= warehouse[0].length ||
      warehouse[newX][newY] === BORDER_SYMBOL ||
      warehouse[newX][newY + 1] === BORDER_SYMBOL
    ) {
      return false
    }
    console.log('replaceBlock', warehouse[newX][newY])

    if (warehouse[newX][newY] === EMPTY_SYMBOL &&
      (((move === '<' && warehouse[newX][newY - 1] === EMPTY_SYMBOL) || (move === '>' && warehouse[newX][newY + 1] === EMPTY_SYMBOL)) || move === 'v' || move === '^')) {
      console.log('replace for dot')
      replaceBlock(x, y, newX, newY, move)
      return true
    }

    if (isBlock(newX, newY, move)) {
      console.log('another block')

      if (replaceBoxes(move === '<' || move === '>'? newX + direction[0] : newX, move === '<' || move === '>'? newY + direction[1] : newY, direction, move)) {
        console.log('before replaceBlock', x, y, newX, newY, move)
        replaceBlock(x, y, newX, newY, move)

        return true
      }
    }

    return false
  }

  const isBlock = (x: number, y: number, move: string) => {
    return ((
        (move === '<' || move === '>') &&
        ((warehouse[x][y - 1] === '[' && warehouse[x][y] === ']') ||
          (warehouse[x][y] === '[' && warehouse[x][y + 1] === ']'))
      )
      || (move === 'v' && (warehouse[x][y] === '[' || warehouse[x][y] === ']'))
      || (move === '^' && (warehouse[x][y] === '[' || warehouse[x][y] === ']')))
  }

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
    const robotPosition = warehouse.findIndex(line => line.includes(ROBOT_SYMBOL))
    console.log('robot position', robotPosition, move)
    const robotX = robotPosition
    const robotY = warehouse[robotPosition].indexOf(ROBOT_SYMBOL)

    let newX = robotX + direction[0]
    let newY = robotY + direction[1]

    console.log(warehouse[newX][newY], warehouse[newX][newY + 1])
    if (isBlock(newX, newY, move)) {
      console.log('first block on', newX, newY)
      if (replaceBoxes(newX, newY, direction, move)) {
        warehouse[newX][newY] = ROBOT_SYMBOL
        warehouse[robotX][robotY] = EMPTY_SYMBOL
      }

    } else if (warehouse[newX][newY] === EMPTY_SYMBOL) {
      warehouse[newX][newY] = ROBOT_SYMBOL
      warehouse[robotX][robotY] = EMPTY_SYMBOL
    }
    console.log(warehouse.map(line => line.join('')).join('\n'))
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

  console.log('GPS: ', calculateGPS(warehouse))
})
