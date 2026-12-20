import fs from 'node:fs'
import { checkNumbers, processButton, numbers } from './helpers'

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split(' ').map(i => i.slice(1).slice(0, -1));

  let val, val2, val3

  for (let i = 0; i < input.length; i++) {
    val = processButton(input[i], 0)
    checkNumbers(val)

    for (let j = 0; j < input.length; j++) {
      val = processButton(input[i], 0)
      val2 = processButton(input[j], val)

      checkNumbers(val2)

      for (let k = 0; k < input.length; k++) {
        val = processButton(input[i], 0)
        val2 = processButton(input[j], val)
        val3 = processButton(input[k], val2)
        checkNumbers(val3)
      }
    }
  }

  const result = (Array.from(numbers.values()) as number[])

  // console.log(result.sort((a, b) => a - b))
  console.log(result.reduce((prev, curr) => prev + curr, 0))
})
