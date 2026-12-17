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

  const countTimelines = (key: string, outputs: string[], includesDac: boolean, includesFft: boolean): number => {
    let result = 0
    includesDac = key === 'dac' || includesDac
    includesFft = key === 'fft' || includesFft

    if (outputs.includes('out')) {
      return includesDac && includesFft ? 1 : 0
    }

    const memoKey = `${key}-${includesDac}-${includesFft}`

    if (memo.has(memoKey)) {
      return memo.get(memoKey)!
    }

    for (const output of outputs) {
      result += countTimelines(output, devices.get(output)!, includesDac, includesFft)
    }

    memo.set(memoKey, result)

    return result
  }

  sum = countTimelines('svr', devices.get('svr'), false, false)

  console.log(devices)

  console.log('The result is: ', sum) // 662
})
