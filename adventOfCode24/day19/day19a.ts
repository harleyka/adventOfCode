import fs from 'node:fs'

fs.readFile('input-test.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n\n')

  const availableTowels = input[0].split('\n').flatMap((line: string) => line.split(', '))
  const patterns = input[1].split('\n')

  const canConstructPattern = (pattern: string, towelPatterns: string[]): boolean => {
    const dp = Array(pattern.length + 1).fill(false)
    dp[0] = true

    for (let i = 1; i <= pattern.length; i++) {
      for (let towel of towelPatterns) {
        if (i >= towel.length && pattern.slice(i - towel.length, i) === towel) {
          console.log(pattern, pattern.length, i, i - towel.length, towel, pattern.slice(i - towel.length, i), dp[i], dp[i - towel.length])
          dp[i] = dp[i] || dp[i - towel.length]
        }
      }
    }

    console.log(dp)
    return dp[pattern.length]
  }

  const countWaysToConstructPattern = (pattern: string, towelPatterns: string[]): number => {
    const dp = Array(pattern.length + 1).fill(0)
    dp[0] = 1

    for (let i = 1; i <= pattern.length; i++) {
      for (let towel of towelPatterns) {
        if (i >= towel.length && pattern.slice(i - towel.length, i) === towel) {
          dp[i] += dp[i - towel.length]
        }
      }
    }

    return dp[pattern.length]
  }

  let possiblePatternsCount = 0

  for (let pattern of patterns) {
    if (canConstructPattern(pattern, availableTowels)) {
      possiblePatternsCount++
    }
  }

  console.log(`Počet vzorů, které lze sestavit: ${possiblePatternsCount}`)

  let totalWays = 0

  for (let pattern of patterns) {
    totalWays += countWaysToConstructPattern(pattern, availableTowels)
  }

  console.log(totalWays)
})
