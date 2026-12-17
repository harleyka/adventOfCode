import fs from 'node:fs'

type Diff = {
  price: number
  diff: number
}

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n');

  const mixAndPrune = (number: number, secret: number) => {
    const mix = number ^ secret
    return (mix + 10000 * 16777216) % 16777216
  }

  let sum = 0
  const maxCount = 2000
  const allDiffs: Diff[][] = []

  for (const line of input) {
    let number = parseInt(line)

    const lastDigit = number.toString().slice(-1)
    let lastDigits: number[] = [parseInt(lastDigit)]

    for (let j = 0; j < maxCount; j++) {
      for (let i = 0; i < 3; i++) {
        let secret: number = 0

        switch (i % 3) {
          case 0:
            secret = number * 64
            break
          case 1:
            secret = Math.floor(number / 32)
            break
          case 2:
            secret = number * 2048
            break
        }
        number = mixAndPrune(number, secret)
      }
      const lastDigit = number.toString().slice(-1)
      lastDigits.push(parseInt(lastDigit))
    }

    sum += number

    const diffs: Diff[] = []
    for (let i = 0; i < lastDigits.length; i++) {
      if (i > 0) {
        diffs.push({
          price: lastDigits[i],
          diff: lastDigits[i] - lastDigits[i-1]
        })
      }
    }
    allDiffs.push(diffs)
  }

  //console.log(allDiffs.map(diff => diff.slice(1900)))
  const sequences: { [key: string]: number } = {}

  for (const diff of allDiffs) {
    const visited = new Set<string>()
    for (let i = 0; i < 2000-4; i++) {
      const sequence = [diff[i].diff, diff[i+1].diff, diff[i+2].diff, diff[i+3].diff].join(',')
      const price = diff[i+3].price
      if (!visited.has(sequence)) {
        visited.add(sequence)
        sequences[sequence] = (sequences[sequence] ?? 0) + price
      }
    }
  }

  const maxKey = Object.entries(sequences).reduce((max, [key, value]) => {
    return value > max.value ? { key, value } : max
  }, { key: '', value: -Infinity }).key

  //console.log(sequences)

  console.log(maxKey)
  console.log(sequences[maxKey])

  console.log('Sum: ', sum)
})
