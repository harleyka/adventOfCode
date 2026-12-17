// @ts-ignore
const fs: any = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n');

  let sum = 0

  const equationExits = (numbers: number[], target: number) => {
    console.log('evaluting', numbers, target)

    const concat = (a: number, b: number): number => {
      return parseInt(a.toString() + b.toString(), 10)
    }

    const evaluate = (index: number, currentResult: number): boolean => {
      if (index === numbers.length) {
        return currentResult === target
      }

      return evaluate(index + 1, currentResult + numbers[index]) ||
        evaluate(index + 1, currentResult * numbers[index]) ||
        evaluate(index + 1, concat(currentResult, numbers[index]))
    }
    return evaluate(1, numbers[0])
  }

  for (const line of input) {
    const result = parseInt(line.slice(0, line.indexOf(':')))

    const numbers = line.slice(line.indexOf(':') + 2).split(' ').map(num => parseInt(num))

    if (equationExits(numbers, result)) {
      console.log('FOUND', result)
      sum += result
    }
  }

  console.log('RESULT', sum)
  // a 3312271365652
  // b 509463489296712
})
