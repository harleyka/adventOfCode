const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const isInvalid = (number: number) => {
    const str = number.toString()
    const leftSequence = str.slice(0, (str.length/2))
    const rightSequence = str.slice((str.length/2))
    return leftSequence === rightSequence
  }

  const rows = data.split(',')
  let sum = 0

  for (const row of rows) {
    const [first, last] = row.split('-')

    for (let i = parseInt(first); i <= parseInt(last); i++) {
      if (isInvalid(i)) {
        console.log('invalid', i)
        sum += i
      }
    }

  }

  console.log('The result is: ', sum) // 54234399924
})
