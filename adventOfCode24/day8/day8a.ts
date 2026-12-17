interface Point {
  x: number
  y: number
}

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

    if (!checkAntinode && antinode.x >= 0 && antinode.x < input.length && antinode.y >= 0 && antinode.y < input[0].length) {
      antinodes.push(antinode)
    } else {
      //console.log('duplicate point', checkAntinode, checkAntennas)
    }
  }

  const findAntennasInLine = (antenna: Antenna) => {
    const otherAntennas: Antenna[] = antennas.filter((a) => a.char === antenna.char && a.x !== antenna.x && a.y !== antenna.y)

    for (const otherAntenna of otherAntennas) {
      if (otherAntenna.x > antenna.x) {
        const dx = antenna.x - otherAntenna.x;
        const dy = antenna.y - otherAntenna.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        const diffX =otherAntenna.x - antenna.x
        const diffY = otherAntenna.y - antenna.y

        const antinode1 = {
          x: antenna.x - diffX ,
          y: antenna.y - diffY
        }

        const antinode2 = {
          x: otherAntenna.x + diffX,
          y: otherAntenna.y + diffY
        }

        createAntinode(antinode1);
        createAntinode(antinode2);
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
  console.log(antinodes.length)

  const mapWithAntinodes = [...input];
  for (const antinode of antinodes) {
    const row = mapWithAntinodes[antinode.y].split('');
    row[antinode.x] = '#';
    mapWithAntinodes[antinode.y] = row.join('');
  }
  mapWithAntinodes.forEach((row, i) => {
    console.log(row);
  });
})

// 357