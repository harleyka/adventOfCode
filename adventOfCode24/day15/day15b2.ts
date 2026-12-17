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

  // INITIALIZATION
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

  const findBoxes = (): string[] => {
    const boxes = []
    for (let i = 0; i < warehouse.length; i++) {
      for (let j = 0; j < warehouse[i].length; j++) {
        if (warehouse[i][j] === '[') {
          boxes.push(`${i},${j}`)
        }
      }
    }
    return boxes
  }

  const boxes = findBoxes()
  console.log(boxes)

  const moves = input[1].split('\n').flatMap((line: string) => line.split(''))
  console.log(moves)

  const replaceBox = (x: number, y: number, newX: number, newY: number) => {
    let boxIndex = boxes.findIndex(box => box === `${x},${y}`)
    console.log(`${x},${y}`, boxIndex, `${newX},${newY}`)
    if (boxIndex === -1) {
      boxIndex = boxes.findIndex(box => box === `${x},${y-1}`)
      if (boxIndex === -1) {
        console.log('no box found')
        return false
      }
      boxes[boxIndex] = `${newX},${newY-1}`
    } else {
      boxes[boxIndex] = `${newX},${newY}`
    }
  }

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
      replaceBox(x, y, newX, newY)
      warehouse[x][y] = EMPTY_SYMBOL
      return true
    }

    if (boxes.includes(`${newX},${newY}`) || boxes.includes(`${newX},${newY-1}`)) {
      if (replaceBoxes(newX, newY, direction)) {
        replaceBox(x, y, newX, newY)
        warehouse[x][y] = EMPTY_SYMBOL
        return true
      }
    }

    return false
  }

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
    console.log('Move', move)
    const direction = directions[directionIndex]

    const robotPosition = warehouse.findIndex(line => line.includes(ROBOT_SYMBOL))
    const robotX = robotPosition
    const robotY = warehouse[robotPosition].indexOf(ROBOT_SYMBOL)

    let newX = robotX + direction[0]
    let newY = robotY + direction[1]

    if (boxes.includes(`${newX},${newY}`) || boxes.includes(`${newX},${newY-1}`)) {
      if (replaceBoxes(newX, newY, direction)) {
        warehouse[newX][newY] = ROBOT_SYMBOL
        warehouse[robotX][robotY] = EMPTY_SYMBOL
        for (let i = 0; i < warehouse.length; i++) {
          warehouse[i] = warehouse[i].map(tile => (tile === '[' || tile === ']') ? '.' : tile)
        }
        // console.log('before')
        // console.log(warehouse.map(line => line.join('')).join('\n'))
        console.log(boxes)
        // console.log('after')
        for (let box of boxes) {
          const [x, y] = box.split(',').map(Number)
          warehouse[x][y] = '['
          warehouse[x][y+1] = ']'
        }
      }
    } else if (warehouse[newX][newY] === EMPTY_SYMBOL) {
      warehouse[newX][newY] = ROBOT_SYMBOL
      warehouse[robotX][robotY] = EMPTY_SYMBOL
    }
    console.log(warehouse.map(line => line.join('')).join('\n'))
  }

  const calculateGPS = () => {
    let sum = 0
    for (let box of boxes) {
      const [x, y] = box.split(',').map(Number)
      sum += 100 * x + y
    }
    return sum
  }

  console.log(warehouse.map(line => line.join('')).join('\n'))

  console.log('GPS: ', calculateGPS())
})
