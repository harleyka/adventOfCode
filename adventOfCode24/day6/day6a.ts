export type Point = { x: number, y: number }

// @ts-ignore
const fs: any = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n');

  const arr = input.map(line => line.split(''));

  console.log(arr);

  const start = input.findIndex(line => line.includes('^'));
  const guard: Point = {
    x: start,
    y: input[start].indexOf('^'),
  };

// Directions: up, right, down, left
  const directions: [number, number][] = [
    [-1, 0], // up
    [0, 1],  // right
    [1, 0],  // down
    [0, -1], // left
  ];

  let directionIndex = 0
  let isEnd = false;
  const visited: Set<string> = new Set()

  visited.add(`${guard.x},${guard.y}`);

  while (!isEnd) {
    const [dx, dy] = directions[directionIndex];
    const newX = guard.x + dx;
    const newY = guard.y + dy;

    if (newX < 0 || newX >= arr.length || newY < 0 || newY >= arr[newX].length) {
      isEnd = true;
      break;
    }

    if (arr[newX][newY] === '#') {
      directionIndex = (directionIndex + 1) % 4;
    } else {
      guard.x = newX;
      guard.y = newY;
      visited.add(`${guard.x},${guard.y}`);
    }
  }

  console.log('RESULT', visited.size); // 4826
