import fs from 'node:fs'

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n');

  // const seed = 'abcde'
  // const passwordStart = 60
  // const passwordLength = 8

  const seed = 'rbpvndfg'
  const passwordStart = 1626
  const passwordLength = 16

  let extendedSeed = seed

  let n = 1
  while (extendedSeed.length < passwordStart + passwordLength) {
    const letters = extendedSeed.slice(n-1, n-1+n).split('').reverse().join('')
    extendedSeed = extendedSeed + letters
    n++
  }

  console.log(extendedSeed.slice(passwordStart - 1, passwordStart - 1 + passwordLength))

})
