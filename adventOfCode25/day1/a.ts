const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  // console.log(data)

  const rows = data.split('\n')
  let result = 50
  let password = 0

  for (const row of rows) {
    const direction = row.slice(0, 1)
    const distance = parseInt(row.slice(1))

    if (direction === 'R') {
      result += distance
    } else {
      result -= distance
    }

    while (result < 0 || result > 99) {
      if (result > 99) {
        result = result - 100
        console.log('corrected result', result)
      } else if (result < 0) {
        result = 100 + result
        console.log('corrected result', result)
      }
    }

    if (result === 0) {
      password++
    }

  }

  console.log('The result is: ', password) // 1150
})
