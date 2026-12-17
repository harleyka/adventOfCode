import fs from 'node:fs'

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const waypoints = 'roygbv'
  const input = data;

  const program = input
  let distance = 0
  let lastPos = 0

  for (const index in program.split('')) {
    const color = program[index]
    let testLetter = waypoints[lastPos]

    if (testLetter === color) {
      distance = distance + 6
    } else {
      while (testLetter !== color) {
        distance++
        lastPos = lastPos + 1
        lastPos = lastPos > 5 ? 0 : lastPos // rotation
        testLetter = waypoints[lastPos]
      }
    }
  }

  console.log(distance)


})
