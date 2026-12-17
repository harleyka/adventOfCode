// @ts-ignore
const fs: any = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  type Side = {
    coords: number[],
    direction?: string
  }

  const input = data.split('\n');
  const plants = input.map((line: string) => line.split(''));

  const findPlot = (map: string[][]) => {
    const rows = map.length
    const cols = map[0].length
    const visited = Array.from({ length: rows }, () => Array(cols).fill(false))

    function dfs(r: number, c: number, plantType: string) {
      let area = 0
      let perimeter = 0
      const stack = [[r, c]]
      const sides: Side[] = []
      const directions = [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1]
      ]

      while (stack.length > 0) {
        const firstStack = stack.pop()
        if (firstStack === undefined) continue
        const [x, y] = firstStack

        if (visited[x][y]) continue
        visited[x][y] = true
        area++

        let localPerimeter = 0
        for (const [dx, dy] of directions) {
          const newX = x + dx
          const newY = y + dy
          if (newX < 0 || newX >= rows || newY < 0 || newY >= cols || map[newX][newY] !== plantType) {
            const side = sides.find(p => p.coords[0] === x && p.coords[1] === y)
            if (!side) {
              sides.push({
                coords: [x, y],
              })
            }
            localPerimeter++
          } else if (!visited[newX][newY] && map[newX][newY] === plantType) {
            stack.push([newX, newY])
          }
        }
        perimeter += localPerimeter
      }

      const sideCoords = []
      for (const side of sides) {
        const [x, y] = side.coords
        if (x === 0 || map[x-1]?.[y] !== map[x][y]) {
          sideCoords.push({
            ...side,
            direction: 'U'
          })
        }
        if (x === map.length || map[x+1]?.[y] !== map[x][y]) {
          sideCoords.push({
            ...side,
            direction: 'D'
          })
        }
        if (y === 0 || map[x]?.[y-1] !== map[x][y]) {
          sideCoords.push({
            ...side,
            direction: 'L'
          })
        }
        if (y === map[0].length || map[x]?.[y+1] !== map[x][y]) {
          sideCoords.push({
            ...side,
            direction: 'R'
          })
        }
      }

      return { area, perimeter, sideCoords }
    }

    const plantsMap: { plant?: string, price?: number, area?: number, sides?: number }[] = []

    let totalPrice = 0
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (!visited[i][j]) {
          const plant = plantsMap.find(x => x.plant === map[i][j])

          const plantType = map[i][j]
          const { area, sideCoords } = dfs(i, j, plantType)

          // console.log(plantType)
          let sides = 0

          sides = computeSides(sideCoords)
          //console.log(plantType, sides, i, j, sideCoords)

          const price = area * sides
          plantsMap.push({ plant: plantType, price, area, sides })

        }
      }
    }

    return plantsMap
  }

  const computeSides = (sides: Side[]) => {
    const sidesNumber = (array: Side[], isHorizontal: boolean) => {
      let count = 0
      const visited = new Set()
      for (const side of array) {
        const [x, y] = side.coords

        visited.add(`${x}${y}`)

        if (isHorizontal) {
          //console.log('hor', side, x + 1, y)
          if (!array.find(item => item.coords[1] === y &&
            (item.coords[0] === x + 1 || item.coords[0] === x - 1) )) {
            //console.log('+1')
            count++
          } else if (!visited.has(`${x - 1}${y}`) &&
            !visited.has(`${x + 1}${y}`)) {
            // console.log('+1 and visited')
            count++
          }
        } else {
          // console.log('!hor', side, x + 1, y)
          if (!array.find(item => item.coords[0] === x &&
            (item.coords[1] === y + 1 || item.coords[1] === y - 1) )) {
            // console.log('+1')
            count++
          } else if (!visited.has(`${x}${y - 1}`) &&
            !visited.has(`${x}${y + 1}`)) {
            // console.log('+1 and visited')
            count++
          }
        }
      }
      // console.log('sidesNumber', count)
      return count
    }

    // (a.x !== b.x) ? a.x - b.x : a.y - b.y))
    const up = sides.filter(x => x.direction === 'U').sort((a, b) => a.coords[1] !== b.coords[1] ? a.coords[1] - b.coords[1] :  a.coords[0] - b.coords[0])
    const down = sides.filter(x => x.direction === 'D').sort((a, b) => a.coords[1] !== b.coords[1] ? a.coords[1] - b.coords[1] :  a.coords[0] - b.coords[0])
    const left = sides.filter(x => x.direction === 'L').sort((a, b) => a.coords[0] !== b.coords[0] ? a.coords[0] - b.coords[0] :  a.coords[1] - b.coords[1])
    const right = sides.filter(x => x.direction === 'R').sort((a, b) => a.coords[0] !== b.coords[0] ? a.coords[0] - b.coords[0] :  a.coords[1] - b.coords[1])

    const count = sidesNumber(up, false) +
      sidesNumber(down, false) +
      sidesNumber(left, true) +
      sidesNumber(right, true)

    if (count % 2 === 1) {
      console.log('!!!', up, down, left, right)
    }

    //  { plant: 'D', price: 8083, area: 137, sides: 59 },

    return count
  }

  const plantsMap = findPlot(plants);
  console.log(plantsMap)
  console.log(plantsMap.reduce((acc, curr) => {
    acc += curr.price ?? 0
    return acc
  }, 0))

  // 855082
})
