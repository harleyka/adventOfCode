import fs from 'node:fs'
import { runProgram } from "./day17a"

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n\n')
  const program = input[1].split(': ')[1].split(',').map(Number)
  const registers = input[0].split('\n')
  const registerA = registers[0].split(': ')[1]
  const registerB = registers[1].split(': ')[1]
  const registerC = registers[2].split(': ')[1]

  console.log('program', program.join(','))

  const lowerBound = Math.pow(10, 14)
  const upperBound = Math.pow(10, 14) + Math.pow(10, 13)

  for (let i = lowerBound; i < upperBound; i++) {
    console.log(i)
    const output = runProgram(program, {
      A: Number(i),
      B: Number(registerB),
      C: Number(registerC),
    })
    if (program.join(',') === output.join(',')) {
      console.log('found', i)
      console.log('output', output.join(','))
      break
    }
  }

  // 7,1,2,3,2,6,7,2,5
  // 2,4,1,1,7,5,0,3,1,4,4,0,5,5,3,0
})

