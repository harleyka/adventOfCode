const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  let sum = 0
  const rows = data.split('\n')
  const array = rows.map(row => row.split(''))

  for (let i = 0; i < rows.length; i++) {
    for (let j = 0; j < rows[i].length; j++) {
      if (array[i][j] === 'S') {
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

  for (let i = 0; i < rows.length; i++) {
    for (let j = 0; j < rows[i].length; j++) {
      if (array[i][j] === '^' && array[i-1][j] === '|') {
        sum++
      }
    }
  }

  console.log('The result is: ', sum) // 1543
})
