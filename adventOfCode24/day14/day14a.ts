// @ts-ignore
import fs from 'node:fs'

const isTest = false

fs.readFile(isTest ? 'input-test.txt' : 'input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  type Point = {
    x: number,
    y: number
  }
  type Robot = {
    id: number,
    position: Point,
    velocity: Point
  }

  const input = data.split('\n');

  let robots: Robot[] = input.map(row => row.split(' ')).map(((row, index) => {
    const position = row[0].replace('p=', '').split(',')
    const velocity = row[1].replace('v=', '').split(',')
    return {
      id: index,
      position: {
        x: parseInt(position[0]),
        y: parseInt(position[1])
      },
      velocity: {
        x: parseInt(velocity[0]),
        y: parseInt(velocity[1])
      }
    }
  }))
  // Prostory, ve kterých se roboti nacházejí, jsou 101 dlaždic široké a 103 dlaždice vysoké,
  // ale v tomto příkladu je prostor pouze 11 dlaždic široký a 7 dlaždic vysoký.

  console.log(robots)

  const areaWidth = isTest ? 11 : 101
  const areaHeight = isTest ? 7 : 103

  let allOutput = ''

  for (let m = 0; m < 10000; m++) {
    let newRobots: Robot[] = []
    for (let i = 0; i < areaWidth; i++) {
      for (let j = 0; j < areaHeight; j++) {
        const robotsOnPosition = robots.filter(robot => robot.position.x === i && robot.position.y === j)
        robotsOnPosition.forEach(robot => {
          let newPositionX = robot.position.x + robot.velocity.x
          let newPositionY = robot.position.y + robot.velocity.y

          if (newPositionX >= areaWidth) {
            newPositionX = robot.position.x - (areaWidth - robot.velocity.x)
          } else if (newPositionX < 0) {
            newPositionX = areaWidth + (robot.position.x + robot.velocity.x)
          }

          if (newPositionY >= areaHeight) {
            newPositionY = robot.position.y - (areaHeight - robot.velocity.y)
          } else if (newPositionY < 0) {
            newPositionY = areaHeight + (robot.position.y + robot.velocity.y)
          }
          newRobots.push({
            position: {
              x: newPositionX,
              y: newPositionY
            },
            id: robot.id,
            velocity: robot.velocity
          })
        })
      }
    }
    robots = [...newRobots]

    let area = ''
    for (let i = 0; i < areaHeight; i++) {
      for (let j = 0; j < areaWidth; j++) {
        const robot = robots.filter(robot => robot.position.y === i && robot.position.x === j)
        if (robot.length > 0) {
          area += robot.length
        } else {
          area += '.'
        }
      }
      area += '\n'
    }

    allOutput += `Iteration: ${m}\n${area}\n`;

    console.log(m)
  }

  fs.writeFile('output.txt', allOutput, { flag: 'a+' }, (err) => {
    if (err) throw err
    console.log('done')
  })

  console.log(0, Math.floor(areaHeight / 2))
  console.log(Math.floor(areaHeight / 2) + 1, areaHeight - 1)

  const firstQuadrant = robots.filter(robot =>
    robot.position.x >= 0 &&
    robot.position.x < Math.floor(areaWidth / 2) &&
    robot.position.y >= 0 &&
    robot.position.y < Math.floor( areaHeight / 2))

  const secondQuadrant = robots.filter(robot =>
    robot.position.x > Math.floor(areaWidth / 2) &&
    robot.position.x < areaWidth &&
    robot.position.y >= 0 &&
    robot.position.y < Math.floor( areaHeight / 2))

  const thirdQuadrant = robots.filter(robot =>
      robot.position.x >= 0 &&
      robot.position.x < Math.floor(areaWidth / 2) &&
      robot.position.y > Math.floor( areaHeight / 2)  &&
      robot.position.y < areaHeight)

  const forthQuadrant = robots.filter(robot =>
    robot.position.x > Math.floor(areaWidth / 2) &&
    robot.position.x < areaWidth &&
    robot.position.y > Math.floor( areaHeight / 2)  &&
    robot.position.y < areaHeight)

  const result = firstQuadrant.length * secondQuadrant.length * thirdQuadrant.length * forthQuadrant.length
  console.log(result)

})
