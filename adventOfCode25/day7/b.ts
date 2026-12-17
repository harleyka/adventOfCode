const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  let sum = 0
  const rows = data.split('\n')
  const array = rows.map(row => row.split(''))
  let startPoint: number[] = []

  for (let i = 0; i < rows.length; i++) {
    for (let j = 0; j < rows[i].length; j++) {
      if (array[i][j] === 'S') {
        startPoint = [i, j]
        array[i+1][j] = '|'
      }

      if (array[i][j] === '^') {
        array[i][j-1] = '|'
        if (array[i+1] && array[i+1][j-1] === '.') array[i+1][j-1] = '|'

        array[i][j+1] = '|'
      }

      if (array[i][j] === '|') {
        if (array[i+1] && array[i+1][j] === '.' && (array[i+1][j-1] !== '^' || array[i+1][j+1] !== '^')) {
          array[i+1][j] = '|'
        }
      }
    }
  }

  console.log(array.map(row => row.join('')).join('\n'))

  const memo = new Map<string, number>();

  const countTimelines = (i: number, j: number): number => {
    const key = `${i},${j}`

    if (i >= rows.length) {
      return 1
    }

    if (j < 0 || j >= rows[i].length) {
      return 0
    }

    if (memo.has(key)) {
      return memo.get(key)!
    }

    const cell = array[i][j]
    let result = 0

    if (cell === 'S' || cell === '|') {
      result = countTimelines(i + 1, j)
    }
    else if (cell === '^') {
      const leftCount = countTimelines(i, j - 1)
      const rightCount = countTimelines(i, j + 1)
      result = leftCount + rightCount
    }
    else if (cell === '.' || cell === ' ') {
      result = 0
    }
    memo.set(key, result)
    return result
  }

  const [i, j] = startPoint


  console.log('The result is: ', countTimelines(i, j)) // 3223365367809
})
