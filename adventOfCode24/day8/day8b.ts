interface Point {
  x: number
  y: number
}

// @ts-ignore
type Antenna = Point & {
  char: string
}

// @ts-ignore
const fs: any = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n')

  const antennas: Antenna[] = []
  const antinodes: Point[] = []

  const createAntinode = (antinode: Point) => {
    const checkAntinode = antinodes.find((a) => a.x === antinode.x && a.y === antinode.y)
    const checkAntennas = antennas.find((a) => a.x === antinode.x && a.y === antinode.y)

    if (!checkAntinode && !checkAntennas && antinode.x >= 0 && antinode.x < input.length && antinode.y >= 0 && antinode.y < input[0].length) {
      antinodes.push(antinode)
    } else {
      //console.log('out of range', checkAntinode, checkAntennas)
    }
  }

  const findAntennasInLine = (antenna: Antenna) => {
    const otherAntennas: Antenna[] = antennas.filter((a) => a.char === antenna.char && a.x !== antenna.x && a.y !== antenna.y)

    for (const otherAntenna of otherAntennas) {
      if (otherAntenna.x > antenna.x) {
        const dx = antenna.x - otherAntenna.x;
        const dy = antenna.y - otherAntenna.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        const diffX = otherAntenna.x - antenna.x
        const diffY = otherAntenna.y - antenna.y

        console.log(antenna, otherAntenna)

        let count = 0

        let newPosX = antenna.x - diffX
        let newPosY = antenna.y - diffY

        while (newPosX >= 0 && newPosY >= 0 && newPosX <= input.length && newPosY <= input[0].length) {
          const antinode = {
            x: newPosX,
            y: newPosY
          }
          //console.log('up', newPosX, newPosY)
          createAntinode(antinode);

          count++

          newPosX = newPosX - diffX
          newPosY = newPosY - diffY
        }

        newPosX = otherAntenna.x + diffX
        newPosY = otherAntenna.y + diffY

        while (newPosX >= 0 && newPosY >= 0 && newPosX <= input.length && newPosY <= input[0].length) {
          const antinode = {
            x: newPosX,
            y: newPosY
          }
          //console.log('down', antinode)
          createAntinode(antinode);

          count++

          newPosX = newPosX + diffX
          newPosY = newPosY + diffY
        }

        console.log(count)
      }
    }
  }

  for (let i = 0; i < input.length; i++) {
    for (let j = 0; j < input[i].length; j++) {
      const char = input[i][j]

      if (char !== '.') {
        antennas.push({
          x: i,
          y: j,
          char
        })
      }
    }
  }

  for (const antenna of antennas) {
    findAntennasInLine(antenna)
  }

  console.log(antinodes.sort((a, b) => (a.x !== b.x) ? a.x - b.x : a.y - b.y))
  console.log(antinodes.length + antennas.length)

  const mapWithAntinodes: string[][] = input.map((row) => row.split(''));
  for (const antinode of antinodes) {
    mapWithAntinodes[antinode.x][antinode.y] = mapWithAntinodes[antinode.x][antinode.y] === '.' ? '#' : mapWithAntinodes[antinode.x][antinode.y];
  }
  const outputMap = mapWithAntinodes.map((row) => row.join(''));
  outputMap.forEach((row, i) => {
    console.log(row);
  });
})



// 357

// # 0 6
// # 0 11
// # 1 3
// # 2 4
// # 2 10
// # 3 2
// # 4 9
// # 5 1
// # 6 3
// # 7 0
// # 7 7
// # 10 10
// # 11 10
