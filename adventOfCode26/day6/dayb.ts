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

  const sortedLights = lights.sort((a, b) => a.key.localeCompare(b.key))

  console.log(sortedLights)

  const buildGrid = (data: InputItem[]): {
    grid: string[][],
    gridWithCoords: Map<string, number[]>
  } => {
    const graph = new Map<string, Set<string>>(
        data.map(item => [item.key, new Set(item.lights)])
    )

    const used = new Set<string>()
    const grid: string[][] = []
    const gridWithCoords = new Map()

    const corner = data.find(item => item.lights.length === 2)?.key
    if (!corner) throw new Error('Missing corner')

    const [right, down] = Array.from(graph.get(corner)!)
    const firstRow: string[] = [corner, right]
    used.add(corner)
    used.add(right)
    gridWithCoords.set(corner, [0, 0])
    gridWithCoords.set(right, [0, 1])

    while (graph.get(firstRow[firstRow.length - 1])!.size !== 2) {
      const prev = firstRow[firstRow.length - 1]
      const next = Array.from(graph.get(prev)!).find(
          n => !used.has(n) && graph.get(n)!.size <= 3
      )
      if (!next) throw new Error('Cant finish first row')
      firstRow.push(next)
      gridWithCoords.set(next, [0, firstRow.length - 1])
      used.add(next)
    }

    grid.push(firstRow)
    const cols = firstRow.length

    const secondRow: string[] = [down]
    gridWithCoords.set(down, [1, 0])
    used.add(down)

    for (let col = 1; col < cols; col++) {
      const up = grid[0][col]
      const left = secondRow[col - 1]
      const next = Array.from(graph.get(up)!).find(
          n => !used.has(n) && graph.get(left)!.has(n)
      )
      if (!next) throw new Error(`Missing field [1][${col}].`)
      secondRow.push(next)
      gridWithCoords.set(next, [1, col])
      used.add(next)
    }
    grid.push(secondRow)

    while (used.size < data.length) {
      const prevRow = grid[grid.length - 1]
      const newRow: string[] = []

      const firstInRow = Array.from(graph.get(prevRow[0])!).find(n => !used.has(n))
      if (!firstInRow) break
      newRow.push(firstInRow)
      gridWithCoords.set(firstInRow, [grid.length, 0])
      used.add(firstInRow)

      for (let col = 1; col < cols; col++) {
        const up = prevRow[col]
        const left = newRow[col - 1]
        const next = Array.from(graph.get(up)!).find(
            n => !used.has(n) && graph.get(left)!.has(n)
        )
        if (!next) throw new Error(`Missing field [${grid.length}][${col}].`)
        newRow.push(next)
        gridWithCoords.set(next, [grid.length, col])
        used.add(next)
      }

      grid.push(newRow)
    }

    return { grid, gridWithCoords }
  }

  const { grid, gridWithCoords } = buildGrid(lights)
  console.log(grid.join('\n'))

  console.log('---')
  console.log(gridWithCoords)

  const [y1, x1] = gridWithCoords.get('1')!
  const [y2, x2] = gridWithCoords.get('2')!
  const [y3, x3] = gridWithCoords.get('3')!

  const tx1 = 47, ty1 = 30
  const tx2 = 29, ty2 = 59
  const tx3 = 56, ty3 = 35

  const dx1 = x2 - x1, dy1 = y2 - y1
  const dx2 = x3 - x1, dy2 = y3 - y1

  const dtx1 = tx2 - tx1, dty1 = ty2 - ty1
  const dtx2 = tx3 - tx1, dty2 = ty3 - ty1

  const det = dx1 * dy2 - dx2 * dy1

  const toTarget = (x: number, y: number): [number, number] => {
    const dx = x - x1
    const dy = y - y1

    const a = (dx * dy2 - dy * dx2) / det
    const b = (dx1 * dy - dy1 * dx) / det

    const newX = tx1 + a * dtx1 + b * dtx2
    const newY = ty1 + a * dty1 + b * dty2

    return [Math.round(newX), Math.round(newY)]
  }

  console.log('1:', toTarget(x1, y1).join(',')) // 47,30
  console.log('2:', toTarget(x2, y2).join(',')) // 29,59
  console.log('3:', toTarget(x3, y3).join(',')) // 56,35

  const [y2026, x2026] = gridWithCoords.get('2026')!
  console.log('2026:', toTarget(x2026, y2026).join(','))

})
