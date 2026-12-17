const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err, data) => {
  if (err) throw err

  const input = `MMMSXXMASM
MSAMXMSMSA
AMXSXMAAMM
MSAMASMSMX
XMASAMXAMM
XXAMMXXAMA
SMSMSASXSS
SAXAMASAAA
MAMMMXMMMM
MXMXAXMASX`

  const arr = data.split('\n');

  let count = 0;

// XMAS
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr[i].length; j++) {
      if (arr[i][j] === 'X') {

        // down
        if (i <= arr.length - 4 && arr[i + 1]?.[j] === 'M' && arr[i + 2]?.[j] === 'A' && arr[i + 3]?.[j] === 'S') {
          count++;
        }
        // up
        if (i >= 3 && arr[i - 1]?.[j] === 'M' && arr[i - 2]?.[j] === 'A' && arr[i - 3]?.[j] === 'S') {
          count++;
        }
        // right
        if (j <= arr[i].length - 4 && arr[i][j + 1] === 'M' && arr[i][j + 2] === 'A' && arr[i][j + 3] === 'S') {
          count++;
        }
        // left
        if (j >= 3 && arr[i][j - 1] === 'M' && arr[i][j - 2] === 'A' && arr[i][j - 3] === 'S') {
          count++;
        }
        // down right
        if (
          i <= arr.length - 4 &&
          j <= arr[i].length - 4 &&
          arr[i + 1]?.[j + 1] === 'M' &&
          arr[i + 2]?.[j + 2] === 'A' &&
          arr[i + 3]?.[j + 3] === 'S'
        ) {
          count++;
        }
        // down left
        if (
          i <= arr.length - 4 &&
          j >= 3 &&
          arr[i + 1]?.[j - 1] === 'M' &&
          arr[i + 2]?.[j - 2] === 'A' &&
          arr[i + 3]?.[j - 3] === 'S'
        ) {
          count++;
        }
        // up right
        if (
          i >= 3 &&
          j <= arr[i].length - 4 &&
          arr[i - 1]?.[j + 1] === 'M' &&
          arr[i - 2]?.[j + 2] === 'A' &&
          arr[i - 3]?.[j + 3] === 'S'
        ) {
          count++;
        }
        // up left
        if (
          i >= 3 &&
          j >= 3 &&
          arr[i - 1]?.[j - 1] === 'M' &&
          arr[i - 2]?.[j - 2] === 'A' &&
          arr[i - 3]?.[j - 3] === 'S'
        ) {
          count++;
        }
      }
    }
  }

  console.log(count);

})