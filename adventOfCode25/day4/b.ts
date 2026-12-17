const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const rows = data.split('\n')
  const array = rows.map(row => row.split(''))

  const removeRollpapers = (array: string[][]): number => {
    let sum = 0
    for (let i = 0; i < rows.length; i++) {
      for (let j = 0; j < rows[i].length; j++) {
        let rollpapersSum = 0
        if (array[i][j] === '@') {
          if (array[i-1] && array[i-1][j] === '@') rollpapersSum++
          if (array[i-1] && array[i-1][j-1] === '@') rollpapersSum++
          if (array[i-1] && array[i-1][j+1] === '@') rollpapersSum++

          if (array[i+1] && array[i+1][j] === '@') rollpapersSum++
          if (array[i+1] && array[i+1][j-1] === '@') rollpapersSum++
          if (array[i+1] && array[i+1][j+1] === '@') rollpapersSum++

          if (array[i][j] === '@') rollpapersSum++
          if (array[i][j-1] === '@') rollpapersSum++
          if (array[i][j+1] === '@') rollpapersSum++

          console.log(i, j, array[i][j] , rollpapersSum)
          if (rollpapersSum <= 4) {
            array[i][j] = '.'
            sum++
          }
        }
      }
    }
    if (sum > 0) {
      return sum + removeRollpapers(array)
    }
    return sum
  }

  const sum = removeRollpapers(array)

  console.log('The result is: ', sum) // 9038
})
