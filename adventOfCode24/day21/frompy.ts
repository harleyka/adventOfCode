import * as fs from 'fs';

// Typy pro klávesnici a směry
type Point = [number, number];
type DirectionMap = { [key: string]: Point };

// Klávesnice pro numerické a směrové hodnoty
const numericKeypad: DirectionMap = {
  "7": [0, 0],
  "8": [0, 1],
  "9": [0, 2],
  "4": [1, 0],
  "5": [1, 1],
  "6": [1, 2],
  "1": [2, 0],
  "2": [2, 1],
  "3": [2, 2],
  "0": [3, 1],
  "A": [3, 2]
};

const directionKeypad: DirectionMap = {
  "^": [0, 1],
  "A": [0, 2],
  "<": [1, 0],
  "v": [1, 1],
  ">": [1, 2]
};

// Směrové mapování pro pohyby
const dd: { [key: string]: Point } = {
  ">": [0, 1],
  "v": [1, 0],
  "<": [0, -1],
  "^": [-1, 0]
};

// Funkce pro generování kombinací
function* getCombos(ca: string, a: number, cb: string, b: number): Generator<string> {
  const indices = combinations(a + b, a);
  for (const idxs of indices) {
    const res = Array(a + b).fill(cb);
    for (const i of idxs) {
      res[i] = ca;
    }
    yield res.join('');
  }
}

// Memoizační cache pro generování způsobů
const waysCache: Map<string, string[]> = new Map();

// Funkce pro generování všech možných způsobů
function generateWays(a: string, b: string, keypad: boolean): string[] {
  const map = keypad ? directionKeypad : numericKeypad;
  const key = `${a}-${b}-${keypad}`;

  // Pokud již existují výsledky v cache, vrátíme je
  if (waysCache.has(key)) {
    return waysCache.get(key)!;
  }

  const curLoc = map[a];
  const nextLoc = map[b];
  const di = nextLoc[0] - curLoc[0];
  const dj = nextLoc[1] - curLoc[1];

  let moves: string[] = [];
  if (di > 0) {
    moves.push("v", di.toString());
  } else {
    moves.push("^", (-di).toString());
  }
  if (dj > 0) {
    moves.push(">", dj.toString());
  } else {
    moves.push("<", (-dj).toString());
  }

  // Převedení generátoru na pole a následně přidání "A" na konec
  // @ts-ignore
  const rawCombos = Array.from(getCombos(...moves)).map((combo: string) => combo + "A");

  // Vytvoření Set pro odstranění duplicit
  const uniqueCombos = Array.from(new Set(rawCombos));

  const combos: string[] = [];
  for (const combo of uniqueCombos) {
    let [ci, cj] = curLoc;
    let good = true;
    for (let i = 0; i < combo.length - 1; i++) {
      const [di, dj] = dd[combo[i]];
      ci += di;
      cj += dj;
      if (!Object.values(map).some(value => value[0] === ci && value[1] === cj)) {
        good = false;
        break;
      }
    }
    if (good) {
      combos.push(combo);
    }
  }

  // Uložení výsledků do cache
  waysCache.set(key, combos);
  return combos;
}

// Funkce pro výpočet nákladů
function getCost(a: string, b: string, keypad: boolean, depth: number): number {
  if (depth === 0) {
    return Math.min(...generateWays(a, b, true).map(way => way.length));
  }

  const ways = generateWays(a, b, keypad);
  let bestCost = Number.MAX_SAFE_INTEGER;
  for (const seq of ways) {
    const newSeq = "A" + seq;
    let cost = 0;
    for (let i = 0; i < newSeq.length - 1; i++) {
      cost += getCost(newSeq[i], newSeq[i + 1], true, depth - 1);
    }
    bestCost = Math.min(bestCost, cost);
  }
  return bestCost;
}

// Funkce pro výpočet nákladů na kód
function getCodeCost(code: string, depth: number): number {
  const newCode = "A" + code;
  let cost = 0;
  for (let i = 0; i < newCode.length - 1; i++) {
    cost += getCost(newCode[i], newCode[i + 1], false, depth);
  }
  return cost;
}

// Načtení dat ze souboru
const lines = fs.readFileSync("./input.txt", "utf-8").trim().split("\n");

// Výpočet odpovědi
let ans = 0;
for (const line of lines) {
  ans += getCodeCost(line, 25) * parseInt(line.slice(0, -1), 10);
}

console.log(ans);

// Funkce pro generování kombinací (kombinace z itertools)
function combinations(n: number, r: number): number[][] {
  const result: number[][] = [];
  const combo: number[] = Array(r).fill(0);
  let i = 0;
  while (i >= 0) {
    combo[i]++;
    if (combo[i] >= n) {
      i--;
    } else if (i === r - 1) {
      result.push(combo.slice());
    } else {
      i++;
      combo[i] = combo[i - 1];
    }
  }
  return result;
}
