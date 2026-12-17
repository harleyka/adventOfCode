// @ts-ignore
const fs: any = require('node:fs')
fs.readFile('input-test.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  let stones = data.split(' ').map(a => Number(a))

  let stonesCount = stones.length

  // 0 * 25 ==> 19778 kamenů

  for (let i = 0; i < 25; i++) {
    const rearraangedStones: number[] = []
    for (let j = 0; j < stones.length; j++) {
      if (stones[j] === 0) {
        rearraangedStones.push(1)

      } else if (stones[j].toString().length % 2 === 0) {
        const str = stones[j].toString()
        rearraangedStones.push(Number(str.slice(0, str.length / 2)))
        rearraangedStones.push(Number(str.slice(str.length / 2)))
        stonesCount++
      } else {
        const num = stones[j] * 2024
        rearraangedStones.push(stones[j] * 2024)
      }
    }
    stones = rearraangedStones
    console.log(stones.length)
  }

  console.log(stonesCount)
  // 25 - 228668
})
