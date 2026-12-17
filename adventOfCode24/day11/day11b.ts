import * as fs from 'node:fs'

fs.readFile('input.txt', 'utf8', (err, data) => {
  if (err) throw err

  let stones = data.split(' ').map(a => Number(a))
  let stoneCount: { [key: number]: number } = {}

  stones.forEach(stone => {
    stoneCount[stone] = (stoneCount[stone] || 0) + 1
  })

  for (let i = 0; i < 75; i++) {
    let newStoneCount: { [key: number]: number } = {}

    for (let value in stoneCount) {
      const count = stoneCount[Number(value)]
      const stoneValue = Number(value)

      if (stoneValue === 0) {
        newStoneCount[1] = (newStoneCount[1] || 0) + count
      } else if (stoneValue.toString().length % 2 === 0) {
        const str = stoneValue.toString()
        const left = parseInt(str.slice(0, str.length / 2))
        const right = parseInt(str.slice(str.length / 2))

        newStoneCount[left] = (newStoneCount[left] || 0) + count
        newStoneCount[right] = (newStoneCount[right] || 0) + count
      } else {
        const newValue = stoneValue * 2024
        newStoneCount[newValue] = (newStoneCount[newValue] || 0) + count
      }
    }

    stoneCount = newStoneCount
  }

  const totalStones = Object.values(stoneCount).reduce((sum, count) => sum + count, 0)
  console.log(totalStones)
})
