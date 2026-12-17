const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const datasets = data.split('\n\n')
  let sum = 0
  let freshIngredientsData = datasets[0].split('\n')
    .map(row => {
      const parts = row.split('-')
      return [parseInt(parts[0]), parseInt(parts[1])]
    })
    .filter(item => item !== null)
    .sort((a, b) => a[0] - b[0])

  const mergedIntervals: [number, number][] = []

  let currentStart = freshIngredientsData[0][0]
  let currentEnd = freshIngredientsData[0][1]

  for (let i = 1; i < freshIngredientsData.length; i++) {
    const nextStart = freshIngredientsData[i][0]
    const nextEnd = freshIngredientsData[i][1]

    if (nextStart <= currentEnd + 1) {
      currentEnd = Math.max(currentEnd, nextEnd)
    } else {
      mergedIntervals.push([currentStart, currentEnd])
      currentStart = nextStart
      currentEnd = nextEnd
    }
  }

  mergedIntervals.push([currentStart, currentEnd])

  for (const [from, to] of mergedIntervals) {
    sum += to - from + 1
  }

  console.log('The result is: ', sum) // 334714395325710
})