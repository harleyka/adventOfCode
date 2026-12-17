import fs from 'node:fs'

export type Registers = { A: number, B: number, C: number }
export type Program = number[]
export const runProgram = (program: Program, registers: Registers): number[] => {
  let output: number[] = []
  let pointer = 0

  while (pointer < program.length) {
    const opcode = program[pointer]
    let operand = program[pointer + 1]
    const literalOperand = operand
    if (operand > 3) {
      operand = operand === 4 ? registers.A : (operand === 5 ? registers.B : registers.C)
    }
    pointer += 2

    const adv = () => Math.floor(registers.A / Math.pow(2, operand))

    switch (opcode) {
      case 0:
      {
        registers.A = adv()
      }
        break
      case 1:
        registers.B ^= literalOperand
        break
      case 2:
        registers.B = operand % 8
        break
      case 3:
        if (registers.A !== 0) {
          pointer = literalOperand
        }
        break
      case 4:
        registers.B ^= registers.C
        break
      case 5:
        output.push(operand % 8)
        break
      case 6:
        registers.B = adv()
        break
      case 7:
        registers.C = adv()
        break
      default:
        throw new Error(`Unknown opcode: ${opcode}`)
    }
  }

  return output
}

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n\n')
  const program = input[1].split(': ')[1].split(',').map(Number)
  const registers = input[0].split('\n')
  const registerA = registers[0].split(': ')[1]
  const registerB = registers[1].split(': ')[1]
  const registerC = registers[2].split(': ')[1]

  const output = runProgram(program, {
    A: Number(registerA),
    B: Number(registerB),
    C: Number(registerC),
  })

  console.log(output.join(','))
})

