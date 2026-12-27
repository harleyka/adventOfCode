import fs from 'node:fs'

fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const input = data.split('\n');
  let instructionCount = 0

  const compareTexts = (originalText: string, patternedText: string[])=> {
    for (let i = 0; i < originalText.length; i++) {
      if (originalText[i] !== patternedText[i] && originalText[i] !== '?') {
        return false
      }
    }
    return true
  }

  for (const i in input) {
    const letters = input[i].split('')
    if (letters.every(l => l === '?')) {
      instructionCount++
    } else {
      const length = letters.length
      for (let j = 1; j <= length; j++) {
        const tempText = letters.slice(0, j)
        let repeatedText = tempText.join('').repeat(Math.round(length/j)+1).slice(0, length).split('')

        if (tempText.some(l => l === '?')) {
          for (let l = 0; l < repeatedText.length; l++) {
            if (repeatedText[l] === '?') {
              if (letters[l] !== '?') {
                tempText[l % tempText.length] = letters[l]
              }
            }
          }
        }

        repeatedText = tempText.join('').repeat(Math.round(length/j)+1).slice(0, length).split('')
        if (compareTexts(input[i], repeatedText)) {
          instructionCount = instructionCount + j
          break
        }
      }
    }
  }

  console.log(instructionCount)
})
