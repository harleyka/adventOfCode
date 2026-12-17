const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  let sum = 0

  const points = data
    .split('\n')
    .map(row => row.split(',').map(num => Number(num.trim())))


  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const [x1, y1] = points[i]
      const [x2, y2] = points[j]

      const width = Math.abs(x1 - x2) + 1
      const height = Math.abs(y1 - y2) + 1

      const area = width * height

      if (area > sum) {
        sum = area
      }
    }
  }

  console.log('The result is: ', sum) // 4755064176
})
