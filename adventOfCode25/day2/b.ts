const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const isInvalid = (number: number) => {
    const str = number.toString()
    const maxSequencesCount = str.length
    for (let i = 2; i <= maxSequencesCount; i++) {
      const digitsCount = str.length / i
      const sequence = str.slice(0, digitsCount)
      if (i * sequence.length > str.length) return false
      const sequences = str.split(sequence)
      if (sequences.length > 0 && sequences.filter(seq => seq !== '').length === 0) return true
    }
    return false
  }

  const rows = data.split(',')
  let sum = 0

  for (const row of rows) {
    const [first, last] = row.split('-')

    for (let i = parseInt(first); i <= parseInt(last); i++) {
      if (isInvalid(i)) {
        console.log('invalid', i)
        sum += i
      }
    }

  }

  console.log('The result is: ', sum) // 70187097315
})
