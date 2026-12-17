const fs = require('node:fs')
const isTest = false
fs.readFile(isTest ? 'input-test.txt' : 'input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const getDuplicateItems = (circuits: { items: string[] }[]): string[] => {
    const counts: Record<string, number> = {}
    const duplicates: string[] = []

    circuits.forEach(circuit => {
      circuit.items.forEach(item => {
        counts[item] = (counts[item] || 0) + 1
      });
    });

    for (const item in counts) {
      if (counts[item] > 1) {
        duplicates.push(item)
      }
    }

    return duplicates
  }

  const deduplicate = (circuits: { items: string[] }[]): { items: string[] }[] => {
    const multipleItems = getDuplicateItems(circuits)
    if (multipleItems.length > 0) {
      const item = multipleItems[0]
      const circuit = circuits.filter(circuit => circuit.items.includes(item))
      if (!circuit.length) return circuits

      const updatedCircuit = new Set(circuit.flatMap(c => c.items))

      circuits = circuits.filter(circuit => !circuit.items.includes(item))
      circuits.push({ items: [...updatedCircuit] })
    }
    return circuits
  }

  let sum = 0
  const coords = data.split('\n').map(row => row.split(',').map(num => parseInt(num)))

  let distances: {
    distance: number
    first: string
    second : string
  }[] = []
  let circuits: {
    items: string[]
  }[] = []
  let connection: string[] = []

  for (let i = 0; i < coords.length; i++) {
    for (let j = i + 1; j < coords.length; j++) {
      const [x1, y1, z1] = coords[i]
      const [x2, y2, z2] = coords[j]
      const distance = Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2) + Math.pow(z1 - z2, 2))
      distances.push({distance, first: coords[i].join(','), second: coords[j].join(',')})
    }
  }

  distances = [...distances.sort((a, b) => a.distance - b.distance)]

  for (let i = 0; i < distances.length; i++) {
    if (circuits.some(circuit => circuit.items.includes(distances[i].first) && circuit.items.includes(distances[i].second))) {
      continue
    }
    let firstCircuit = circuits.find(circuit => circuit.items.includes(distances[i].first))
    if (firstCircuit) {
      firstCircuit.items = [...firstCircuit.items, distances[i].second]

      connection = [distances[i].first, distances[i].second]
      circuits = deduplicate(circuits)

      continue
    }

    let secondCircuit = circuits.find(circuit => circuit.items.includes(distances[i].second))
    if (secondCircuit) {
      secondCircuit.items = [...secondCircuit.items, distances[i].first]

      connection = [distances[i].first, distances[i].second]
      circuits = deduplicate(circuits)
      continue
    }

    circuits.push({
      items: [distances[i].first, distances[i].second]
    })
  }


  const [a, b] = connection
  console.log(parseInt(a.split(',')[0]), parseInt(b.split(',')[0]))
  sum = parseInt(a.split(',')[0]) * parseInt(b.split(',')[0])

  console.log('The result is: ', sum) // 1543
})
