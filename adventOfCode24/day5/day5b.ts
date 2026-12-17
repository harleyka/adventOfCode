// @ts-ignore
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

  const reorderRow = (updates: string[], rules: string[][]): string[] => {
    const rowArray = updates.map(Number);

    const ruleGraph = new Map<number, Set<number>>();
    for (const rule of rules) {
      const [first, second] = rule.map(Number);
      if (!ruleGraph.has(first)) ruleGraph.set(first, new Set());
      ruleGraph.get(first)!.add(second);
    }

    const visited = new Set<number>();
    const sorted: number[] = [];

    function visit(node: number): void {
      if (visited.has(node)) return;
      visited.add(node);

      const dependencies = ruleGraph.get(node) || new Set();
      for (const dependency of dependencies) {
        if (rowArray.includes(dependency)) visit(dependency);
      }

      sorted.push(node);
    }

    for (const page of rowArray) {
      if (!visited.has(page)) visit(page);
    }

    return sorted.map(x => x.toString());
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
    if (!isCorrectUpdate(update)) {
      const correctUpdate = reorderRow(update, rules)
      console.log('incorrect', update, 'correct', correctUpdate, middleChar(correctUpdate))
      result += middleChar(correctUpdate)
    }
  }

  console.log(result)

  // 4135

})