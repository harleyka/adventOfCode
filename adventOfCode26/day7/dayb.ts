import fs from 'node:fs'

type Equation = {
  coeffs: Map<string, number>
  rhs: number
}

const solveAxis = (equations: Equation[], target: string): number | undefined => {
  const varSet = new Set<string>()
  for (const eq of equations) {
    for (const v of eq.coeffs.keys()) varSet.add(v)
  }
  const vars = Array.from(varSet)
  const varIndex = new Map(vars.map((v, i) => [v, i]))
  const n = vars.length

  const matrix: number[][] = equations.map(eq => {
    const row = new Array(n + 1).fill(0)
    for (const [v, c] of eq.coeffs.entries()) {
      row[varIndex.get(v)!] += c
    }
    row[n] = eq.rhs
    return row
  })

  const EPS = 1e-9
  let pivotRow = 0

  for (let col = 0; col < n && pivotRow < matrix.length; col++) {
    let best = pivotRow
    for (let r = pivotRow + 1; r < matrix.length; r++) {
      if (Math.abs(matrix[r][col]) > Math.abs(matrix[best][col])) {
        best = r
      }
    }

    if (Math.abs(matrix[best][col]) < EPS) continue

        ;[matrix[pivotRow], matrix[best]] = [matrix[best], matrix[pivotRow]]

    const pivotVal = matrix[pivotRow][col]
    for (let c = col; c <= n; c++) {
      matrix[pivotRow][c] /= pivotVal
    }

    for (let r = 0; r < matrix.length; r++) {
      if (r === pivotRow) continue
      const factor = matrix[r][col]
      if (Math.abs(factor) < EPS) continue
      for (let c = col; c <= n; c++) {
        matrix[r][c] -= factor * matrix[pivotRow][c]
      }
    }

    pivotRow++
  }

  const targetCol = varIndex.get(target)
  if (targetCol === undefined) return undefined

  for (const row of matrix) {
    if (Math.abs(row[targetCol] - 1) > EPS) continue

    let otherNonZero = false
    for (let c = 0; c < n; c++) {
      if (c !== targetCol && Math.abs(row[c]) > EPS) {
        otherNonZero = true
        break
      }
    }

    if (!otherNonZero) {
      return Math.round(row[n])
    }
  }

  return undefined
}

fs.readFile('input.txt', 'utf8', (err, data) => {
  if (err) throw err

  const lines = data.split(/\r?\n/).map(line => line.trim()).filter(Boolean)
  const eqsX: Equation[] = []
  const eqsY: Equation[] = []

  const addCoeff = (map: Map<string, number>, name: string, value: number) => {
    map.set(name, (map.get(name) ?? 0) + value)
  }

  for (const line of lines) {
    if (line.includes(' is at ')) {
      const [name, coords] = line.split(' is at ')
      const [x, y] = coords.split(',').map(Number)
      eqsX.push({ coeffs: new Map([[name, 1]]), rhs: x })
      eqsY.push({ coeffs: new Map([[name, 1]]), rhs: y })
    } else if (line.includes(' from ')) {
      const [left, rest] = line.split(' is ')
      const [coords, right] = rest.split(' from ')
      const [dx, dy] = coords.split(',').map(Number)

      const coeffsX = new Map<string, number>()
      addCoeff(coeffsX, left, 1)
      addCoeff(coeffsX, right, -1)
      eqsX.push({ coeffs: coeffsX, rhs: dx })

      const coeffsY = new Map<string, number>()
      addCoeff(coeffsY, left, 1)
      addCoeff(coeffsY, right, -1)
      eqsY.push({ coeffs: coeffsY, rhs: dy })
    } else if (line.includes(' is between ')) {
      const [center, rest] = line.split(' is between ')
      const [a, b] = rest.split(' and ')

      const coeffs = new Map<string, number>()
      addCoeff(coeffs, center, 2)
      addCoeff(coeffs, a, -1)
      addCoeff(coeffs, b, -1)
      eqsX.push({ coeffs: new Map(coeffs), rhs: 0 })
      eqsY.push({ coeffs: new Map(coeffs), rhs: 0 })
    }
  }

  const shovelX = solveAxis(eqsX, 'SHOVEL')
  const shovelY = solveAxis(eqsY, 'SHOVEL')
  console.log('SHOVEL:', `${shovelX},${shovelY}`)

  const targetX = solveAxis(eqsX, 'X')
  const targetY = solveAxis(eqsY, 'X')
  console.log('X:', `${targetX},${targetY}`)
})