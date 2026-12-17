// @ts-ignore
const fs: any = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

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
            localPerimeter++
          } else if (!visited[newX][newY] && map[newX][newY] === plantType) {
            stack.push([newX, newY])
          }
        }
        perimeter += localPerimeter
      }

      return { area, perimeter, stack }
    }

    const plantsMap: { plant?: string, price?: number }[] = []

    let totalPrice = 0
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (!visited[i][j]) {
          const plant = plantsMap.find(x => x.plant === map[i][j])

            const plantType = map[i][j]
            const { area, perimeter } = dfs(i, j, plantType)

            const price = area * perimeter
            plantsMap.push({ plant: plantType, price })

        }
      }
    }

    return plantsMap

  }

  const plantsMap = findPlot(plants);
  console.log(plantsMap)
  console.log(plantsMap.reduce((acc, curr) => {
    acc += curr.price ?? 0
    return acc
  }, 0))
})
