const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const rows = data.split('\n')
  let sum = 0

  for (const row of rows) {
    const numbers = row.split('').map(n => parseInt(n))
    const numbersWithoutLast = numbers.slice(0, -1)
    const max = Math.max(...numbersWithoutLast)
    const maxCount = [...numbersWithoutLast].filter(x => x == max).length
    let finalNumber = 0
    for (let i = 0; i < maxCount; i++) {
      const maxIndex = numbers.indexOf(max)
      const restOfNumbers = numbers.slice(maxIndex + 1)
      const max2 = Math.max(...restOfNumbers)
      const number = max.toString() + max2.toString()
      if (parseInt(number) > finalNumber) {
        finalNumber = parseInt(number)
        console.log('finalNumber', finalNumber)
      }
    }
    sum += finalNumber
  }

  console.log('The result is: ', sum) // 17376
})
