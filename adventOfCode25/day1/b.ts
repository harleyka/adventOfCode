const fs = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const rows = data.split('\n')
  let currentPosition = 50
  let password = 0

  for (const row of rows) {
    if (!row.trim()) continue

    const direction = row.slice(0, 1)
    const distance = parseInt(row.slice(1))
    const sign = (direction === 'R') ? 1 : -1

    if (direction === 'R') {
      const distanceToNextZero = (currentPosition === 0) ? 100 : (100 - currentPosition)

      if (distance >= distanceToNextZero) {
        let passes = 1 + Math.floor((distance - distanceToNextZero) / 100)
        password += passes
      }
    }
    else {
      const distanceToNextZero = (currentPosition === 0) ? 100 : currentPosition

      if (distance >= distanceToNextZero) {
        let passes = 1 + Math.floor((distance - distanceToNextZero) / 100)
        password += passes
      }
    }

    const rawResult = currentPosition + (sign * distance)

    currentPosition = ((rawResult % 100) + 100) % 100
  }

  console.log('The password is: ', password) // 6341 wrong, 6698 wrong
})