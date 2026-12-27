import fs from 'node:fs'

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n');

  // const seed = 'abcde'
  // const passwordStart = 60 + 100_000_000_000_000
  // const passwordLength = 8

  const seed = 'rbpvndfg'
  const passwordStart = 1626 + 100_000_000_000_000
  const passwordLength = 16


  const getCharAt = (seed: string, targetIdx: number): string => {
    const L0 = BigInt(seed.length)
    let idx = BigInt(targetIdx)

    while (idx >= L0) {
      const k = idx - L0
      let n = BigInt(Math.floor((Math.sqrt(1 + 8 * Number(k)) - 1) / 2) + 1)

      while (n > 1n && L0 + (n * (n - 1n)) / 2n > idx) n--
      while (L0 + (n * (n + 1n)) / 2n <= idx) n++

      const blockStart = L0 + (n * (n - 1n)) / 2n
      const start = n - 1n
      const end = start + n < blockStart ? start + n : blockStart

      const offset = idx - blockStart
      idx = (end - 1n) - offset
    }

    return seed[Number(idx)]
  }

  let password = ''
  for (let i = 0; i < passwordLength; i++) {
    password += getCharAt(seed, passwordStart - 1 + i)
  }

  console.log(password)

})
