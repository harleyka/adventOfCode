const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const datasets = data.split('\n\n')
  let sum = 0

  const freshIngredientsData = datasets[0].split('\n').map(row => {
    const [from, to] = row.split('-')
    return [parseInt(from), parseInt(to)]
  })

  const availableIngredientsData = datasets[1].split('\n').map(row => parseInt(row))

  for (const ingredient of availableIngredientsData) {
    for (const freshIngredients of freshIngredientsData) {
      const [from, to] = freshIngredients
      if (from <= ingredient && to >= ingredient) {
        sum++
        break
      }
    }
  }

  console.log('The result is: ', sum) // 1543
})
