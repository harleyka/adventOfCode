import fs from 'node:fs'

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n');

  const connections = input.map(line => line.split('-'))

  const sets: string[][] = []

  for (let connection of connections) {
    const [a, b] = connection
    const aConnections = connections.filter(connection => connection[0] === a || connection[1] === a).map(connection => connection[0] === a ? connection[1] : connection[0])
    const bConnections = connections.filter(connection => connection[0] === b || connection[1] === b).map(connection => connection[0] === b ? connection[1] : connection[0])
    //console.log(a, aConnections, b, bConnections)
    const intersection = aConnections.filter(connection => bConnections.includes(connection))
    //console.log(intersection)
    if (intersection.length > 0) {
      for (const c of intersection) {
        if (!sets.find(set => set.includes(a) && set.includes(b) && set.includes(c))) {
          sets.push([a, b, c])
        }
      }
    }
  }

  console.log(sets.length)

  console.log(sets.filter(set => set.some(connection => connection.startsWith('t'))).length)
})
