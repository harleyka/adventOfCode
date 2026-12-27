import fs from 'node:fs'

type Light = { key: string, lights: string[] }
type InputItem = { key: string; lights: string[] }

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n');
  const lights: Light[] = []

  const addLight = (light1: string, light2: string)=> {
    if (lights.some(l => l.key === light1)) {
      let light = lights.find(l => l.key === light1)
      light?.lights.push(light2)
    } else {
      lights.push({ key: light1, lights: [light2] })
    }
  }

  for (let i = 0; i < input.length; i++) {
    const [left, right] = input[i].split('-')
    const rightLights = right.split(',')

    for (let j = 0; j < rightLights.length; j++) {
      addLight(left, rightLights[j])
      addLight(rightLights[j], left)
    }
  }

  const sortedLights = lights.sort((a, b) => a.lights.length - b.lights.length)
  console.log(sortedLights)

  const findCenter = (data: InputItem[]): string => {
    const graph = new Map(data.map(item => [item.key, item.lights]))

    let bestKey = ''
    let minMaxDist = Infinity

    for (const start of graph.keys()) {
      const dist = new Map<string, number>([[start, 0]])
      const queue = [start]
      let maxDist = 0

      for (let i = 0; i < queue.length; i++) {
        const curr = queue[i]
        const d = dist.get(curr)!
        if (d > maxDist) maxDist = d

        for (const next of graph.get(curr) ?? []) {
          if (!dist.has(next)) {
            dist.set(next, d + 1)
            queue.push(next)
          }
        }
      }

      if (maxDist < minMaxDist) {
        minMaxDist = maxDist
        bestKey = start
      }
    }

    return bestKey
  }

  console.log(findCenter(lights))

})
