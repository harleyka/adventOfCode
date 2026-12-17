import fs from 'node:fs'

type Gate = {
  key: string
  value: string
}

type GateAndWire = {
  input: {
    gate1: string
    wire: string
    gate2: string
  },
  output: string
  result: boolean | null
}

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n\n');

  let gates: Gate[] = input[0].split('\n').map((line: string) => {
    const [key, value] = line.split(': ')
    return { key, value }
  })

  const gatesAndWires: GateAndWire[] = input[1].split('\n').map((line: string) => {
    const [inputLine, output] = line.split(' -> ')
    const input = inputLine.split(' ')
    return {
      input: {
        gate1: input[0],
        wire: input[1],
        gate2: input[2],
      },
      output,
      result: null
    }
  })

  let gatesWithValues = gates.map(gate => gate.key)

  const count = (countableGates: GateAndWire[], gates: Gate[]) => {

    for (const gate of countableGates) {
      const gate1 = gates.find(g => g.key === gate.input.gate1)
      const gate2 = gates.find(g => g.key === gate.input.gate2)

      if (gate1 === undefined || gate2 === undefined) {
        throw new Error('Gate not found')
      }

      switch (gate.input.wire) {
        case 'AND':
          gate.result = gate1.value === '1' && gate2.value === '1'
          break
        case 'OR':
          gate.result = gate1.value === '1' || gate2.value === '1'
          break
        case 'XOR':
          gate.result = (gate1.value === '1' && gate2.value !== '1') || (gate1.value !== '1' && gate2.value === '1')
          break
      }

      gates.push({
        key: gate.output,
        value: gate.result ? '1' : '0'
      })
    }

    return gates
  }

  let countableGates = gatesAndWires.filter(gate =>
    gatesWithValues.includes(gate.input.gate1) &&
    gatesWithValues.includes(gate.input.gate2) &&
    gate.result === null)

  while (countableGates.length > 0) {
    gates = count(countableGates, gates)
    gatesWithValues = gates.map(gate => gate.key)
    countableGates = gatesAndWires.filter(gate =>
      gatesWithValues.includes(gate.input.gate1) &&
      gatesWithValues.includes(gate.input.gate2) &&
      gate.result === null)

  }

  const xGates = gates.filter(gate => gate.key.startsWith('x')).sort(((a,b) => {
    if(b.key < a.key) { return -1 }
    if(b.key > a.key) { return 1 }
    return 0
  }))

  const yGates = gates.filter(gate => gate.key.startsWith('y')).sort(((a,b) => {
    if(b.key < a.key) { return -1 }
    if(b.key > a.key) { return 1 }
    return 0
  }))
  const xDigit = parseInt(xGates.map(gate => gate.value).join(''), 2)
  const yDigit = parseInt(yGates.map(gate => gate.value).join(''), 2)

  const correctAnswer = (xDigit + yDigit).toString(2)

  console.log(gates)
  console.log(xGates.map(gate => gate.value).join(''), xDigit)
  console.log(yGates.map(gate => gate.value).join(''), yDigit)
  console.log(xDigit + yDigit)
  console.log(correctAnswer)

  console.log('--------')
  gates = gates.filter(gate => gate.key.startsWith('z')).sort(((a,b) => {
    if(b.key < a.key) { return -1 }
    if(b.key > a.key) { return 1 }
    return 0
  }))

  console.log(gates.map(gate => gate.value).join(''))
  const binaryDigit = gates.map(gate => gate.value).join('')
  const digit = parseInt(binaryDigit, 2)
  console.log(digit)

  const xorGates = []
  for (let i = 0; i < binaryDigit.length; i++) {
    if (binaryDigit[i] !== correctAnswer[i]) {
      const gateName = 'z' + i.toString().padStart(2, '0')
      console.log('wrong', i, gateName, gates.find(gate => gate.key === gateName))
      const wrongGate = gatesAndWires.find(gate => gate.output === gateName)
      console.log(wrongGate)
      if (!wrongGate) return
      if (wrongGate.input.wire !== 'AND') {
        xorGates.push(wrongGate)
      }
    }
  }
  for (let i = 0; i < xorGates.length; i++) {
    let gate = xorGates[i]

  }
})

// z10