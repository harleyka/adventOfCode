const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  let sum = 0
  const rows = data.split('\n')
  const devices = new Map()

  for (const row of rows) {
    const [input, outputs] = row.split(': ')
    devices.set(input, outputs.split(' '))
  }

  const memo = new Map<string, number>()

  const countTimelines = (key: string, outputs: string[]): number => {
    console.log(key, outputs)
    let result = 0

    if (outputs.includes('out')) {
      return 1
    }

    if (memo.has(key)) {
      return memo.get(key)!
    }

    for (const output of outputs) {
      result += countTimelines(output, devices.get(output)!)
    }

    memo.set(key, result)
    return result
  }

  sum = countTimelines('you', devices.get('you'))

  console.log(devices)

  console.log('The result is: ', sum) // 662
})
