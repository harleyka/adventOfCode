import fs from 'node:fs'
type Point = { x: number, y: number }

const bfsAllShortestPaths = (grid: string[][], start: Point, end: Point): string[][] => {
  const directions = [
    { x: 0, y: 1, char: '>' },  // right
    { x: 1, y: 0, char: 'v' },  // down
    { x: 0, y: -1, char: '<' }, // left
    { x: -1, y: 0, char: '^' }  // up
  ]

  const queue: [Point, string[], string[]][] = [[start, [`${start.x},${start.y}`], []]]
  const distances: { [key: string]: number } = { [`${start.x},${start.y}`]: 0 }
  const allPaths: string[][] = []

  while (queue.length > 0) {
    const [point, path, dirs] = queue.shift()!

    if (point.x === end.x && point.y === end.y) {
      if (allPaths.length === 0 || path.length === allPaths[0].length + 1) {
        allPaths.push(dirs)
      }
    }

    for (const direction of directions) {
      const newX = point.x + direction.x
      const newY = point.y + direction.y
      const char = direction.char

      if (newX >= 0 && newX < grid.length && newY >= 0 && newY < grid[0].length && !!grid[newX][newY]) {
        const neighbor = { x: newX, y: newY }
        const neighborKey = `${neighbor.x},${neighbor.y}`

        if (!(neighborKey in distances)) {
          distances[neighborKey] = distances[`${point.x},${point.y}`] + 1
          queue.push([neighbor, [...path, `${neighbor.x},${neighbor.y}`], [...dirs, char]])
        } else if (distances[neighborKey] === distances[`${point.x},${point.y}`] + 1) {
          queue.push([neighbor, [...path, `${neighbor.x},${neighbor.y}`], [...dirs, char]])
        }
      }
    }
  }

  return allPaths
}

const merge = (arr1: unknown[][], arr2: unknown[][]) => {
  const result = []
  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
      result.push([...arr1[i], ...arr2[j]])
    }
  }
  return result
}

const findShortestPaths = (arrays: string[][]) => {
  const strArrs = arrays.map(arr => arr.join(''))
  const minLength = strArrs.reduce((acc, curr) => Math.min(acc, curr.length), Infinity)
  return strArrs.filter(str => str.length === minLength).map(str => str.split(''))
}

const findSequences = (keypad: string[][], startPosition: Point, code: string[], getAll = false): string[][] => {
  let position = startPosition
  let sequences: string[][] = []

  for (const key of code) {
    const x = keypad.findIndex(row => row.includes(key))
    const y = keypad[x]?.findIndex(k => k === key)
    const keyPosition = { x, y }
    const shortestPaths = bfsAllShortestPaths(keypad, position, keyPosition)

    if (sequences.length === 0) {
      sequences.push(...shortestPaths.map(arr => [...arr, 'A']))
    } else {
      sequences = merge([...sequences], shortestPaths.map(arr => [...arr, 'A'])) as string[][]
    }
    position = keyPosition
  }
  return getAll ? sequences : [sequences[0]]
}

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  console.log(`
  +---+---+---+
  | 7 | 8 | 9 |
  +---+---+---+
  | 4 | 5 | 6 |
  +---+---+---+
  | 1 | 2 | 3 |
  +---+---+---+
      | 0 | A |
      +---+---+
  `)

  console.log(`
      +---+---+
      | ^ | A |
  +---+---+---+
  | < | v | > |
  +---+---+---+`)

  const keypad: string[][] = [
    ['7', '8', '9'],
    ['4', '5', '6'],
    ['1', '2', '3'],
    ['', '0', 'A']
  ]

  const directionalKeypad = [
    ['', '^', 'A'],
    ['<', 'v', '>'],
  ]

  const input = data.split('\n')
  let result = 0

  for (const code of input) {
    console.log('-------')
    console.log(code)

    let sequences = findSequences(keypad, { x: 3, y: 2 }, code.split(''), true)
    console.log('sequences', sequences.map(arr => arr.join('')))

    for (let i = 0; i < 25; i++) {
      let updatedSequences: string[][] = []
      console.log(i, sequences.length)
      for (const sequence of sequences) {
        updatedSequences.push(...findSequences(directionalKeypad, { x: 0, y: 2 }, sequence))
      }
      sequences = findShortestPaths(updatedSequences)
    }

    const lengthOfSequence = sequences[0].length
    const numericPartOFCode = parseInt(code)
    console.log(lengthOfSequence, '*',numericPartOFCode)
    result += numericPartOFCode * lengthOfSequence
  }

  console.log('Result', result)
})
