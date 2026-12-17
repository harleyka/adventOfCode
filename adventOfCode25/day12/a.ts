const fs = require('node:fs')
fs.readFile('input-test.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const records = data.split('\n\n')
  let sum = 0
  const shapes: string[][] = []
  let shapeDetected = false
  let shapeIndex = null
  let loadRegions = false
  let shapeCount = 0
  let shapesToFit = []
  let shapesFits = 0

  const cleanRegion = (region: string[][], width: number, length: number) => {
    for (let i = 0; i < width; i++) {
      region[i] = Array.from(Array(length).keys()).map(k => '.')
    }
    return region
  }

  const tryIfFits = (shape: string[], region: string[][]) => {
    for (let i = 0; i < shape.length; i++) {
      const row = shape[i]
      for (let j = 0; j < row.length; j++) {
        const char = row[j]
        if (char === '#' ) {
          if (region[i][j] === '.') {
            region[i][j] = 'T'
          } else {
            console.log('shape does not fit ')
            return false
          }
        }
      }
    }
    return true
  }

  const rotateShape = (shape: string[], rotation: number) => {
    return shape
  }

  const fitShape = (shape: string[], region: string[][], width: number, length: number) => {
    // dokud vyzkousim vsechny pozice
    const rotations = [1, 2, 3, 4, -1, -2, -3, -4]
    for (let i = 0; i < rotations.length; i++) {
      if (tryIfFits(shape, region)) {
        for (let i = 0; i < width; i++) {
          for (let j = 0; j < length; j++) {
            if (region[i][j] === 'T') {
              region[i][j] = '#'
            }
          }
        }
      } else {
        // clear
        for (let i = 0; i < width; i++) {
          for (let j = 0; j < length; j++) {
            if (region[i][j] === 'T') {
              region[i][j] = '.'
            }
          }
        }
        const rotatedShape = rotateShape(shape, rotations[i])
        tryIfFits(rotatedShape, region)
      }
    }
  }

  const checkIfFits = (shapesToFit: string[][], width: number, length: number): boolean => {
    let region: string[][] = []

    for (const shape of shapesToFit) {
      fitShape(shape, region, width, length)
    }
    console.log('region: ', region)
    return true
  }

  for (const record of records) {
    const rows = record.split('\n')
    for (const row of rows) {
      if (row.match(/^\d+:$/)) {
        loadRegions = false
        shapeIndex = parseInt(row)
        shapeDetected = true
        shapes[shapeIndex] = []
        shapeCount = 0
      }
      else if (shapeIndex !== null && shapeDetected) {
        shapeCount++
        shapes[shapeIndex].push(row)
        if (shapeCount === 3) {
          shapeDetected = false
        }
      } else {
        loadRegions = true
      }
      if (loadRegions) {
        shapesToFit = []
        const [dimensions, counts] = row.split(': ')
        const [width, length] = dimensions.split('x').map(n => parseInt(n))
        const objectCounts = counts.split(' ').map(n => parseInt(n))

        for (let i = 0; i < objectCounts.length; i++) {
          const count = objectCounts[i]
          if (count > 0) {
            for (let j = 1; j <= count; j++) {
              shapesToFit.push(shapes[i])
            }
          }
        }

        console.log('load regions: ', row)
        console.log('shapesToFit: ', shapesToFit)
        if (checkIfFits(shapesToFit, width, length)) {
          shapesFits++
        }
      }
    }
  }

  console.log('shapes: ', shapes)

  console.log('The result is: ', shapesFits) //
})
