import fs from 'node:fs'

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n');

  const connections = input.map(line => line.split('-'))

  const sets: string[][] = []
  const sameSets: string[] = []

  for (let connection of connections) {
    const [a, b] = connection
    const aConnections = connections.filter(connection => connection[0] === a || connection[1] === a).map(connection => connection[0] === a ? connection[1] : connection[0])
    const bConnections = connections.filter(connection => connection[0] === b || connection[1] === b).map(connection => connection[0] === b ? connection[1] : connection[0])
    const intersection = aConnections.filter(connection => bConnections.includes(connection))
    //console.log(intersection)
    if (intersection.length > 0) {
      const set = [a, b, ...intersection].sort()
      if (sets.some(s => s.length === set.length && set.every((value, index) => s[index] === value))) {
        if (!sameSets.includes(set.join(','))) {
          const everyToEvery = set.every((value, index) => {
            for (const s of set.filter(c => c !== value)) {
              if (!connections.some(connection => connection[0] === s && connection[1] === value || connection[0] === value && connection[1] === s)) {
                return false
              }
            }
            return true
          })
          console.log(set, everyToEvery)

          if (everyToEvery) {
            sameSets.push(set.join(','))
          }
        }

      } else {
        sets.push(set)
      }
    }
  }

  sameSets.sort((a, b) => b.length - a.length)

  console.log(sameSets)
  console.log(sameSets[0])

  // NO
  // df,kg,la,mp,pb,qh,sk,th,vn,ww,xp,yp,zk


  //console.log(sets.filter(set => set.some(connection => connection.startsWith('t'))).length)
})
