const fs = require('node:fs')

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  console.log(1)

  let sum = 0
  const rows = data.split('\n')

  /*
  The manual describes one machine per line.
  Each line contains a single indicator light diagram in [square brackets],
  one or more button wiring schematics in (parentheses),
  and joltage requirements in {curly braces}.
   */

  const memo = new Map<string, number>()

  const pressButton = (button: string, joltage: number[]): number[] => {
    // console.log(`press button ${button} with joltage ${joltage.join(',')}`)
    const nextJoltage = [...joltage]
    const indexes = button.split(',').map(i => parseInt(i))
    for (const index of indexes) {
      nextJoltage[index] += 1
    }
    // console.log('=>', nextJoltage.join(','))
    return nextJoltage
  }


  const voltagesHigher =  (leftVoltage: number[], rightVoltage: number[]): boolean => {
    return leftVoltage.some((value, index) => value > rightVoltage[index])
  }

  function solveRobust(joltage: number[], schematics: string[]): number {
    const numPins = joltage.length;
    const numButtons = schematics.length;

    let matrix: number[][] = Array.from({ length: numPins }, () => new Array(numButtons + 1).fill(0));

    schematics.forEach((schema, btnIdx) => {
      schema.split(',').map(Number).forEach(pinIdx => {
        if (pinIdx < numPins) matrix[pinIdx][btnIdx] = 1;
      });
    });

    for (let i = 0; i < numPins; i++) matrix[i][numButtons] = joltage[i];

    // 1. Převod na Reduced Row Echelon Form (RREF)
    let pivotRow = 0;
    let pivotCols: number[] = []; // Uložíme si, které sloupce mají pivoty
    for (let pivotCol = 0; pivotCol < numButtons && pivotRow < numPins; pivotCol++) {
      let maxRow = pivotRow;
      for (let k = pivotRow + 1; k < numPins; k++) {
        if (Math.abs(matrix[k][pivotCol]) > Math.abs(matrix[maxRow][pivotCol])) maxRow = k;
      }

      if (Math.abs(matrix[maxRow][pivotCol]) < 1e-10) continue;

      [matrix[pivotRow], matrix[maxRow]] = [matrix[maxRow], matrix[pivotRow]];
      pivotCols.push(pivotCol);

      for (let k = 0; k < numPins; k++) {
        if (k !== pivotRow) {
          const c = matrix[k][pivotCol] / matrix[pivotRow][pivotCol];
          for (let j = pivotCol; j <= numButtons; j++) matrix[k][j] -= c * matrix[pivotRow][j];
        }
      }
      const divisor = matrix[pivotRow][pivotCol];
      for (let j = pivotCol; j <= numButtons; j++) matrix[pivotRow][j] /= divisor;
      pivotRow++;
    }

    // 2. Identifikace volných proměnných (tlačítka bez pivotů)
    const freeCols: number[] = [];
    for (let j = 0; j < numButtons; j++) {
      if (!pivotCols.includes(j)) freeCols.push(j);
    }

    // 3. Najít nejlepší kombinaci volných proměnných
    let minTotalPresses = Infinity;

    function findBest(freeIdx: number, freeValues: Map<number, number>) {
      if (freeIdx === freeCols.length) {
        let currentPresses = 0;
        let valid = true;

        // Dopočítáme hodnoty pro pivotní sloupce na základě zvolených volných proměnných
        for (let i = 0; i < pivotRow; i++) {
          let val = matrix[i][numButtons];
          for (const [col, value] of freeValues) {
            val -= matrix[i][col] * value;
          }

          const rounded = Math.round(val);
          // Počet stisknutí nesmí být záporný a musí být celé číslo (v rámci tolerance)
          if (rounded < 0 || Math.abs(val - rounded) > 1e-5) {
            valid = false;
            break;
          }
          currentPresses += rounded;
        }

        if (valid) {
          for (const v of freeValues.values()) currentPresses += v;
          if (currentPresses < minTotalPresses) minTotalPresses = currentPresses;
        }
        return;
      }

      for (let v = 0; v <= 500; v++) {
        freeValues.set(freeCols[freeIdx], v);
        findBest(freeIdx + 1, freeValues);
      }
    }

    findBest(0, new Map());
    return minTotalPresses;
  }

  const BFS = (finalJoltage: number[], schematics: string[]): number => {
    const startJoltage = finalJoltage.map(j => 0)
    const startJoltageString = startJoltage.join(',')
    const maxPresses = finalJoltage.reduce((prev, curr) => {
      curr += prev
      return curr
    }, 0)

    const visited = new Map<string, number>()
    const queue: { state: string, presses: number }[] = []

    queue.push({ state: startJoltageString, presses: 0 })
    visited.set(startJoltageString, 0)

    while (queue.length > 0) {
      let { state: currentJoltage, presses: currentPresses } = queue.shift()!
      const currentJoltageArray = currentJoltage.split(',').map(i => parseInt(i))

      if (currentJoltage === finalJoltage.join(',')) {
        return currentPresses
      }

      if (currentPresses <= maxPresses) {
        for (const button of schematics) {
          const nextJoltage = pressButton(button, currentJoltageArray)
          if (voltagesHigher(nextJoltage, finalJoltage)) {
            continue
          }
          const nextPresses = currentPresses + 1
          const nextJoltageString = nextJoltage.join(',')

          if (!visited.has(nextJoltageString) || nextPresses < visited.get(nextJoltageString)!) {
            visited.set(nextJoltageString, nextPresses)
            queue.push({state: nextJoltageString, presses: nextPresses})
          }
        }
      }
    }

    return Infinity
  }

  for (const row of rows) {
    const matches = row.match(/\[[.#]*]/)
    const diagram = (matches?.[0] ?? '').replace(/\[/g, '').replace(/]/g, '')

    const matches2 = row.match(/\{(.*?)}/)
    const joltage = (matches2?.[0] ?? '').replace(/\{/g, '').replace(/}/g, '').split(',').map(i => parseInt(i))

    const schematics = row.match(/\((.*?)\)/g)?.map(s => s.replace(/\(/g, '').replace(/\)/g, '')) ?? []


    console.log(joltage)
    console.log(schematics)

    const number = solveRobust(joltage, schematics)

    console.log(number)

    if (number === Infinity) {
      console.error(`Chyba: Cíl ${joltage.join(',')} je nedosažitelný.`);
      continue;
    }
    sum += number
  }

  console.log('The result is: ', sum) // 21092 too low  20714
})
