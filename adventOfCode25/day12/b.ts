const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const rows = data.split('\n')
  let sum = 0

  for (const row of rows) {

  }

  console.log('The result is: ', sum) // 172119830406258
})
