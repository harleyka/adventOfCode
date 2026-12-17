const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const rows = data.split('\n')
  let sum = 0

  for (const row of rows) {
    const numbers = row.split('').map(n => parseInt(n))
    const numbersWithoutLast = numbers.slice(0, -11)
    let max = Math.max(...numbersWithoutLast)
    const maxCount = [...numbersWithoutLast].filter(x => x == max).length
    let finalNumber = 0

    for (let i = 0; i < maxCount; i++) {
      let number = max.toString()
      let stepNumber = max
      let restOfNumbers = numbers
      let maxIndex = restOfNumbers.indexOf(max)

      while (stepNumber.toString().length < 12) {
        restOfNumbers = restOfNumbers.slice(maxIndex + 1)

        const stepNumberLength = stepNumber.toString().length
        if (stepNumberLength + restOfNumbers.length === 12) {
          console.log('found ', stepNumber.toString() + restOfNumbers.join(''))
          stepNumber = parseInt(stepNumber.toString() + restOfNumbers.join(''))
          break
        }

        if (restOfNumbers.length === 0) {
          break
        }

        let max2 = 0
        const leftNumbers = 12 - stepNumber.toString().length // zbývá 9 čísel
        if (restOfNumbers.length > leftNumbers && leftNumbers > 1) {
          max2 = Math.max(...restOfNumbers.slice(0, - leftNumbers + 1))
        } else if (restOfNumbers.length === leftNumbers && leftNumbers !== 1) {
          max2 = restOfNumbers[0]
        } else {
          max2 = Math.max(...restOfNumbers)
        }

        maxIndex = restOfNumbers.indexOf(max2)
        number = number + max2.toString()

        if (parseInt(number) > stepNumber) {
          stepNumber = parseInt(number)
        }
        max = Math.max(...restOfNumbers)
      }

      if (stepNumber > finalNumber) {
        finalNumber = stepNumber
        console.log('finalNumber', finalNumber)
      }
    }
    sum += finalNumber
  }

  console.log('The result is: ', sum) // 172119830406258
})
