import fs from 'node:fs'

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n');
  let count = 0;

  const findOtherSquares = (x: number, y: number) => {
    let count = 0
    for (let i = 0; i < x; i++) {
      for (let j = 0; j < y; j++) {
        if (input[i][j] !== '#') {
          continue
        }

        // possible line
        const dx = i - x;
        const dy = j - y;

        const option1 = [
          [x - dy, y + dx],
          [i - dy, j + dx],
        ];

        const hasHash = ([x, y]: number[]) => input[x]?.[y] === '#'
        const notNegative = ([x, y]: number[]) => x >= 0 && y >= 0

        if ((option1.every(hasHash) && option1.every(notNegative))) {
          count++
        }
      }
    }
    return count
  }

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
      if (input[i][j] === '#') {
        count = count + findOtherSquares(i, j)
      }
    }
  }

  console.log(count)


})
