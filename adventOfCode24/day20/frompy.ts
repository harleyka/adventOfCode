import * as fs from 'fs'

const grid: string[][] = fs.readFileSync("./input.txt", "utf-8")
  .split("\n")
  .map(line => line.split(''))

const N = grid.length

const inGrid = (i: number, j: number): boolean => 0 <= i && i < N && 0 <= j && j < N

let si: number, sj: number, ei: number, ej: number
for (let i = 0; i < N; i++) {
  for (let j = 0; j < N; j++) {
    if (grid[i][j] === "S") {
      si = i
      sj = j
    } else if (grid[i][j] === "E") {
      ei = i
      ej = j
    }
  }
}

const dd: number[][] = [[1, 0], [0, 1], [-1, 0], [0, -1]]

// @ts-ignore
let path: [number, number][] = [[si, sj]]
// @ts-ignore
while (path[path.length - 1][0] !== ei || path[path.length - 1][1] !== ej) {
  const [i, j] = path[path.length - 1]
  for (const [di, dj] of dd) {
    const ii = i + di
    const jj = j + dj
    if (!inGrid(ii, jj)) continue
    if (path.length > 1 && (ii === path[path.length - 2][0] && jj === path[path.length - 2][1])) continue
    if (grid[ii][jj] === "#") continue

    path.push([ii, jj])
    break
  }
}

const og = path.length - 1

const times: Record<string, number> = {}
for (let t = 0; t < path.length; t++) {
  times[`${path[t][0]},${path[t][1]}`] = og - t
}

const counts: Record<number, number> = {}
const saved: Record<string, number> = {}

for (let t = 0; t < path.length; t++) {
  const [i, j] = path[t]
  for (const [di1, dj1] of dd) {
    for (const [di2, dj2] of dd) {
      const ii = i + di1 + di2
      const jj = j + dj1 + dj2
      const timeUsed = Math.abs(ii - i) + Math.abs(jj - j)
      if (!inGrid(ii, jj) || timeUsed > 20 || grid[ii][jj] === "#") continue

      const remT = times[`${ii},${jj}`]
      saved[`${i},${j},${ii},${jj}`] = og - (t + remT + 20)
    }
  }
}

let ans = 0
for (const v of Object.values(saved)) {
  if (v >= 0) counts[v] = (counts[v] || 0) + 1
  if (v >= 100) ans++
}

console.log(ans)
// 1378


