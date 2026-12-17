import fs from 'node:fs'

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n');
  let count = 0;

  for (let i = 0; i < input.length; i++) {
    for (let j = 0; j < input[i].length; j++) {
      for (let k = 1; k < Math.max(input.length, input[i].length); k++) {
        if (input[i][j] !== '#') {
          continue
        }
        if (input[i+k] && input[i+k][j] && input[i][j+k] && input[i+k][j+k]
            && input[i+k][j] === '#' && input[i][j+k] === '#' && input[i+k][j+k] === '#') {
          count++
        }
      }
    }
  }

  console.log(count)


})
