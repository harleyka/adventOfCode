type Point = { x: number, y: number }

// @ts-ignore
const fs: any = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  interface Point {
    x: number;
    y: number;
  }

  const input = data.split('\n');

  const arr = input.map(line => line.split(''));

  const start = input.findIndex(line => line.includes('^'));
  const guard: Point = {
    x: start,
    y: input[start].indexOf('^'),
  };

  const directions: [number, number][] = [
    [-1, 0], // up
    [0, 1],  // right
    [1, 0],  // down
    [0, -1], // left
  ];

  const simulateGuard = (map: string[][], startX: number, startY: number): boolean => {
    const visited: Set<string> = new Set();
    let currentGuard = { x: startX, y: startY };
    let directionIndex = 0;

    while (true) {
      const [dx, dy] = directions[directionIndex];
      const newX = currentGuard.x + dx;
      const newY = currentGuard.y + dy;

      if (newX < 0 || newX >= map.length || newY < 0 || newY >= map[newX].length) {
        break;
      }

      if (map[newX][newY] === '#') {
        directionIndex = (directionIndex + 1) % 4; // Turn right
      } else {
        currentGuard = { x: newX, y: newY };
        const posKey = `${currentGuard.x},${currentGuard.y},${directionIndex}`;
        if (visited.has(posKey)) {
          return true;  // Loop detected
        }
        visited.add(posKey);
      }
    }

    return false;  // No loop detected
  };

  const potentialObstructions: Point[] = [];

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr[i].length; j++) {
      if ((i === guard.x && j === guard.y) || arr[i][j] === '#') {
        continue;
      }

      const newMap = arr.map(row => row.slice());
      newMap[i][j] = '#';

      if (simulateGuard(newMap, guard.x, guard.y)) {
        potentialObstructions.push({ x: i, y: j });
      }
    }
  }

  console.log('Potential obstruction positions that create a loop:');
  console.log(potentialObstructions);
  console.log('Number of possible positions:', potentialObstructions.length);
  // 1721
})