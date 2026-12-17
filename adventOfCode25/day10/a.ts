const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  let sum = 0
  const rows = data.split('\n')

  /*
  The manual describes one machine per line.
  Each line contains a single indicator light diagram in [square brackets],
  one or more button wiring schematics in (parentheses),
  and joltage requirements in {curly braces}.
   */

  const memo = new Map<string, number>()

  const pressButton = (button: string, diagram: string): string => {
    const indexes = button.split(',').map(i => parseInt(i))
    for (const index of indexes) {
      if (diagram[index] === '.') {
        diagram = diagram.substring(0, index) + '#' + diagram.substring(index + 1)
      } else {
        diagram = diagram.substring(0, index) + '.' + diagram.substring(index + 1)
      }
    }
    return diagram
  }

  const BFS = (finalDiagram: string, schematics: string[]): number => {
    const startDiagram = finalDiagram.replace(/#/g, '.')

    const visited = new Map<string, number>()
    const queue: { state: string, presses: number }[] = []

    queue.push({ state: startDiagram, presses: 0 })
    visited.set(startDiagram, 0)

    while (queue.length > 0) {
      const { state: currentDiagram, presses: currentPresses } = queue.shift()!

      console.log(currentDiagram, 'vs ', finalDiagram, 'curr press: ', currentPresses)
      if (currentDiagram === finalDiagram) {
        return currentPresses
      }

      for (const button of schematics) {
        const nextDiagram = pressButton(button, currentDiagram)
        const nextPresses = currentPresses + 1

        if (!visited.has(nextDiagram) || nextPresses < visited.get(nextDiagram)!) {
          visited.set(nextDiagram, nextPresses)
          queue.push({ state: nextDiagram, presses: nextPresses })
        }
      }
    }

    return Infinity
  }

  for (const row of rows) {
    const matches = row.match(/\[[.#]*]/)
    const diagram = (matches?.[0] ?? '').replace(/\[/g, '').replace(/]/g, '')

    const schematics = row.match(/\((.*?)\)/g)?.map(s => s.replace(/\(/g, '').replace(/\)/g, '')) ?? []

    console.log(diagram)
    console.log(schematics)

    const number = BFS(diagram, schematics)
    sum += number
  }

  console.log('The result is: ', sum) // 547
})
