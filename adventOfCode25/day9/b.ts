const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  let sum = 0

  const points = data
    .split('\n')
    .map(row => row.split(',').map(num => Number(num.trim())))
    .sort((a, b) => {
      if (a[1] !== b[1]) {
        return a[1] - b[1]
      }
      return a[0] - b[0]
    })

  function sortPolygonPoints(points: number[][]): number[][] {
      if (points.length <= 1) return points;

      const remaining = [...points];
      const ordered: number[][] = [];

      // Začneme bodem, který je nejvíce vlevo nahoře (stabilní start)
      remaining.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      let current = remaining.splice(0, 1)[0];
      ordered.push(current);

      while (remaining.length > 0) {
        // Hledáme bod, který sdílí přesně JEDNU souřadnici (X nebo Y)
        // a je v daném směru nejbližší.
        let bestIdx = -1;
        let minDist = Infinity;

        for (let i = 0; i < remaining.length; i++) {
          const [cx, cy] = current;
          const [rx, ry] = remaining[i];

          // Musí být na stejné přímce (vertikální nebo horizontální)
          if (cx === rx || cy === ry) {
            const dist = Math.abs(cx - rx) + Math.abs(cy - ry);
            if (dist < minDist) {
              minDist = dist;
              bestIdx = i;
            }
          }
        }

        if (bestIdx === -1) {
          // Pokud nemáme nikoho na stejné ose, vezmeme prostě nejbližší bod (fallback)
          remaining.sort((a, b) =>
            Math.hypot(a[0] - current[0], a[1] - current[1]) -
            Math.hypot(b[0] - current[0], b[1] - current[1])
          );
          bestIdx = 0;
        }

        current = remaining.splice(bestIdx, 1)[0];
        ordered.push(current);
      }
      return ordered;
    }

  const sortedPoints = sortPolygonPoints(points)

  console.log(sortedPoints)

  function isInside(point: [number, number]): boolean {
    const [x, y] = point;
    let inside = false;

    for (let i = 0, j = sortedPoints.length - 1; i < sortedPoints.length; j = i++) {
      const [xi, yi] = sortedPoints[i];
      const [xj, yj] = sortedPoints[j];

      if ((xi === x && yi === y) || (xj === x && yj === y)) return true;

      if (yi === yj && yi === y && x >= Math.min(xi, xj) && x <= Math.max(xi, xj)) return true;

      const intersect = ((yi > y) !== (yj > y)) &&
        (x < (xj - xi) * (y - yi) / (yj - yi) + xi);

      if (intersect) inside = !inside;
    }
    return inside;
  }

  const visited = new Set<string>()

  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const [x1, y1] = points[i]
      const [x2, y2] = points[j]

      if (visited.has(`${x1},${y1}-${x2},${y2}`) || visited.has(`${x2},${y2}-${x1},${y1}`)) continue
      visited.add(`${x1},${y1}-${x2},${y2}`)

      if (isInside([x1, y2]) && isInside([x2, y1])) {
        let allInside = true;
        for (let x = Math.min(x1, x2); x <= Math.max(x1, x2) && allInside; x++) {
          for (let y = Math.min(y1, y2); y <= Math.max(y1, y2) && allInside; y++) {
            if (!isInside([x, y])) {
              allInside = false;
              break
            }
          }
        }

        if (allInside) {
          const width = Math.abs(x1 - x2) + 1
          const height = Math.abs(y1 - y2) + 1

          const area = width * height

          console.log(x1, y1, x2, y2, area, sum)

          if (area > sum) {
            sum = area
          }
        }
      }
    }
  }

  console.log('The result is: ', sum) // 4629432496 high
                                      // 1007194 low
  // 1295448366 no
})
