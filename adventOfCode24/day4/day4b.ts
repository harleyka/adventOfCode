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

// i 0 M.S 0 1 2
// i 1 .A. 0 1 2
// i 2 M.S 0 1 2

// XMAS
  for (let i = 0; i < arr.length; i++) {
    //console.log(arr[i]);
    for (let j = 0; j < arr[i].length; j++) {
      if (arr[i]?.[j] === 'A') {
        if (i > 0 && i < arr.length - 1 && j > 0 && j < arr[i].length - 1) {
          //console.log(i, j)
          //console.log(arr[i][j], arr[i - 1]?.[j - 1], arr[i - 1]?.[j + 1],  arr[i + 1]?.[j - 1], arr[i + 1]?.[j + 1]);

          const letters = [
            arr[i - 1]?.[j - 1],
            arr[i - 1]?.[j + 1],
            arr[i + 1]?.[j - 1],
            arr[i + 1]?.[j + 1]
          ]
          //console.log(letters);
          if (letters.filter(letter => letter === 'M').length === 2 &&
            letters.filter(letter => letter === 'S').length === 2) {

            if ([arr[i - 1]?.[j - 1], arr[i][j], arr[i + 1]?.[j + 1]].join('') !== 'MAS' &&
              [arr[i - 1]?.[j - 1], arr[i][j], arr[i + 1]?.[j + 1]].join('') !== 'SAM') {
              console.log(arr[i - 1]?.[j - 1], arr[i][j], arr[i + 1]?.[j + 1])
              continue;
            }
            if ([arr[i - 1]?.[j + 1], arr[i][j], arr[i + 1]?.[j - 1]].join('') !== 'MAS' &&
              [arr[i - 1]?.[j + 1], arr[i][j], arr[i + 1]?.[j - 1]].join('') !== 'SAM') {
              console.log(arr[i - 1]?.[j + 1], arr[i][j], arr[i + 1]?.[j - 1])
              continue;
            }
            console.log('found', count);
            count++;
          }
        }
      }
    }
  }

  console.log(count);

})