import fs from 'node:fs'
import { checkNumbers, processButton, numbers } from './helpers'

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split(' ').map(i => i.slice(1).slice(0, -1))

  const getCombinations = (numbers: string[]): number[] => {
    const results: Set<number> = new Set()

    const dfs = (actualNumber: number) => {
      for (let i = 0; i < numbers.length; i++) {

        const newNumber = processButton(numbers[i], actualNumber)

        if (
            Number.isNaN(newNumber) ||
            newNumber < 0 ||
            newNumber.toString().length > 4 ||
            newNumber > 9999 ||
            results.has(newNumber)
        ) {
          continue
        }

        results.add(newNumber)
        
        dfs(newNumber)
      }
    }

    dfs(0)
    return Array.from(results)
  }

  const result: number[] = (getCombinations(input))

  console.log(result.reduce((prev, curr) => prev + curr, 0))
})
