import fs from 'node:fs'

type Number = {
  number: string
  x: number
  y: number
}

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n');

  const numbers: Number[] = []
  let restInstructions: string[] = []

  const decodeInstruction = (instruction: string) => {
    if (!instruction) return

    if (instruction.includes(' is at ')) {
      const [number, coordinates] = instruction.split(' is at ')
      const [x, y] = coordinates.split(',')
      numbers.push({ number, x: parseInt(x), y: parseInt(y) })
    }

    if (instruction.includes('from')) {
      const [number, rest] = instruction.split(' is ')
      // -2,+8 from X
      const [coordinates, numberFromString] = rest.split(' from ')
      const [x, y] = coordinates.split(',')

      const numberFrom = numbers.find(n => n.number === numberFromString)
      if (numberFrom) {
        const newX = numberFrom.x + parseInt(x)
        const newY = numberFrom.y + parseInt(y)
        numbers.push({ number, x: newX, y: newY })
        if (restInstructions.includes(instruction)) {
          restInstructions.splice(restInstructions.indexOf(instruction), 1)
        }
      } else {
        if (!restInstructions.includes(instruction)) {
          restInstructions.push(instruction)
        }
      }
    }

    if (instruction.includes(' is between ')) {
      const [number, rest] = instruction.split(' is between ')
      const [numberXString, numberYString] = rest.split(' and ')

      const numberX = numbers.find(n => n.number === numberXString)
      const numberY = numbers.find(n => n.number === numberYString)
      if (numberX && numberY) {
        const newX = (numberX.x + numberY.x) / 2
        const newY = (numberX.y + numberY.y) / 2
        numbers.push({ number, x: newX, y: newY })

        if (restInstructions.includes(instruction)) {
          restInstructions.splice(restInstructions.indexOf(instruction), 1)
        }

      } else {
        if (!restInstructions.includes(instruction)) {
          restInstructions.push(instruction)
        }
      }
    }
  }

  const isAtInstructions = input.filter(i => i.includes(' is at '))
  const isAtNotInstructions = input.filter(i => !i.includes(' is at '))

  for (let i = 0; i < isAtInstructions.length;  i++) {
    decodeInstruction(isAtInstructions[i])
  }

  for (let i = 0; i < isAtNotInstructions.length;  i++) {
    decodeInstruction(isAtNotInstructions[i])
  }

  let i = restInstructions.length - 1
  let shovel = undefined
  while (restInstructions.length > 0 && i >= 0 && !shovel) {

    decodeInstruction(restInstructions[i])
    i--
    if (i < 0) {
      i = restInstructions.length - 1
    }

    shovel = numbers.find(n => n.number === 'SHOVEL')
  }

  console.log(numbers)
  console.log(shovel!.x + ',' + shovel!.y)
})
