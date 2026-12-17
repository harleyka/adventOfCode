const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  let sum = 0
  const rows = data.split('\n')

  const args = rows.slice(0, -1).map(row => row.split(''))

  const operations = rows[rows.length - 1].split(' ').map(arg => arg.trim()).filter(arg => arg !== '').reverse()

  for (let i = 0; i < operations.length; i++) {
    const operation = operations[i]
    let tempNumber = undefined
    let isEmpty = false

    while (!isEmpty) {
      const max = Math.max(...args.map(a => a.length)) - 1
      isEmpty = args.map(a => a[max]).filter(a => a && a.trim() !== '').length === 0

      const n1 = args.map(a => a[max]).join('').trim()
      if (!isEmpty) {
        const number = parseInt(n1)
        tempNumber = operation === '+' ? number + (tempNumber ?? 0) : number * (tempNumber ?? 1)

        for (let j = 0; j < args.length; j++) {
          if (args[j][max]) {
            args[j] = args[j].slice(0, -1)
          }
        }
      } else {
        for (let j = 0; j < args.length; j++) {
            args[j] = args[j].slice(0, -1)
        }
      }
    }
    sum += tempNumber ?? 0
    tempNumber = undefined

  }

  console.log('The result is: ', sum)  // 11386445308378
})
