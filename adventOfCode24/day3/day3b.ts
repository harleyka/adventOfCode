const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err, data) => {
  if (err) throw err

  const regex = /do\(\)(.*?)don't\(\)|.*?$/;
  const mulRegex = /mul\((\d+),(\d+)\)/g;

  let result = 0;
  const blocks = data.split('do()')

  for (const block of blocks) {
    let slicedBlock = block
    if (block.indexOf('don\'t()') > -1) {
      slicedBlock = block.slice(0, block.indexOf('don\'t()'))
    }
    const mulMatches = slicedBlock.match(mulRegex)

    for (const mulMatch of mulMatches) {
      const digits = mulMatch.match(/(\d+),(\d+)/)
      const firstDigit = parseInt(digits[1])
      const secondDigit = parseInt(digits[2])
      console.log(firstDigit, secondDigit);
      result += firstDigit * secondDigit;
    }
  }

  console.log(result) // 98729041
})
