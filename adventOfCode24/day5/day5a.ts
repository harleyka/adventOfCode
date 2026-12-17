const fs: any = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n')
  const rules = input.filter(x => x.includes('|')).map(x => x.split('|'))
  const updates = input.filter(x => x.includes(',')).map(x => x.split(','))

  console.log(rules)
  console.log(updates)

  let result = 0

  const middleChar = (update: string[]): number => {
    return parseInt(update[Math.floor(update.length / 2)])
  }

  const isCorrectUpdate = (update: string[]): boolean => {
    for (const rule of rules) {
      const firstIndex = update.indexOf(rule[0])
      const secondIndex = update.indexOf(rule[1])

      if (firstIndex !== -1 && secondIndex !== -1 && firstIndex > secondIndex) {
        return false
      }
    }
    return true
  }

  for (const update of updates) {
    if (isCorrectUpdate(update)) {
      console.log('correct', update, middleChar(update))
      result += middleChar(update)
    }
  }

  console.log(result)

  // 4135

})