import fs from 'node:fs'

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n');

  let occurs: [ key: string, count: number ][] = [];
  for (let i = 0; i < input.length; i++) {
    const key: string = input[i]
    const found = occurs.find(o => o[0] === key)
    if (!found) {
      occurs.push([key, 1])
    } else {
      found[1] = found[1] + 1
    }
  }

  occurs.sort((a, b)=> b[1] - a[1]);

  console.log(occurs.slice(0, 3).reduce((prev, curr) => prev * parseInt(curr[0]), 1))
})
