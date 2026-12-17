const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  let sum = 0
  const rows = data.split('\n')
  const firstArguments = rows[0].split(' ').map(arg => parseInt(arg)).filter(arg => !isNaN(arg))
  const secondArguments = rows[1].split(' ').map(arg => parseInt(arg)).filter(arg => !isNaN(arg))
  const thirdArguments = rows[2].split(' ').map(arg => parseInt(arg)).filter(arg => !isNaN(arg))
  const forthArguments = rows[3].split(' ').map(arg => parseInt(arg)).filter(arg => !isNaN(arg))
  const operations = rows[4].split(' ').map(arg => arg.trim()).filter(arg => arg !== '')

  for (let i = 0; i < operations.length; i++) {
    let result = 0
    if (operations[i] === '+') {
      result = firstArguments[i] + secondArguments[i] + thirdArguments[i] + forthArguments[i]
      console.log(operations[i], ': ', firstArguments[i], ' + ', secondArguments[i], ' + ', thirdArguments[i], '=', result)
    } else {
      result = firstArguments[i] * secondArguments[i] * thirdArguments[i] * forthArguments[i]
      console.log(operations[i], ': ', firstArguments[i], ' * ', secondArguments[i], ' * ', thirdArguments[i], '=', result)
    }
    sum += result
  }

  console.log('The result is: ', sum) // 5873191732773
})
