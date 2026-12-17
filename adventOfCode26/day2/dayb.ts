import fs from 'node:fs'

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const waypoints = 'roygbv'
  const input = data;

  const program = input
  let distance = 0
  let lastPos = 0

  let rearranged: string[] = []

  const addLeters = (program: string, letter: string, array: string[])=> {
    const count = program.split('').filter(v => v === letter).length
    for (let i = 0; i < count; i++) {
        array.push(letter)
    }
    return array
  }

  rearranged = addLeters(program, 'r', rearranged)
  rearranged = addLeters(program, 'v', rearranged)
  rearranged = addLeters(program, 'b', rearranged)
  rearranged = addLeters(program, 'g', rearranged)
  rearranged = addLeters(program, 'y', rearranged)
  rearranged = addLeters(program, 'o', rearranged)

  console.log(rearranged.join(''))

  for (const index in rearranged) {
    const color = rearranged[index]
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
