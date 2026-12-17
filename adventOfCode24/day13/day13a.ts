import fs from 'fs'

fs.readFile('input.txt', 'utf8', (err, data) => {
  if (err) throw err

  type Machine = {
    A: number,
    B: number,
    C: number,
    D: number,
    X: number,
    Y: number
  }

  const machines: Machine[] = data.trim().split('\n\n').map((block: string) => {
    const lines = block.split('\n')
    const [A, B] = lines[0].match(/X([+-]\d+), Y([+-]\d+)/)!.slice(1, 3).map(Number)
    const [C, D] = lines[1].match(/X([+-]\d+), Y([+-]\d+)/)!.slice(1, 3).map(Number)
    const [X, Y] = lines[2].match(/X=(\d+), Y=(\d+)/)!.slice(1, 3).map(Number)
    return { A, B, C, D, X, Y }
  })

  const minTokensForMachine = (machine: Machine) => {
    const { A, B, C, D, X, Y } = machine
    let minTokens = Infinity

    for (let a = 0; a <= 100; a++) {
      for (let b = 0; b <= 100; b++) {
        const xMove = A * a + C * b
        const yMove = B * a + D * b

        if (a === 80 && b === 40) {
          console.log(A, A * a, B, B * b)
          console.log(xMove, yMove)
        }

        if (xMove === X && yMove === Y) {
          console.log(`A: ${A}, B: ${B}, C: ${C}, D: ${D}, X: ${X}, Y: ${Y}`)

          const tokens = 3 * a + b // Cena je 3 žetony za A a 1 žeton za B
          console.log(`Tokeny: ${tokens}`)
          minTokens = Math.min(minTokens, tokens)
          console.log(`Min tokens: ${minTokens}`)
        }
      }
    }

    return minTokens === Infinity ? -1 : minTokens // -1 pokud neexistuje řešení
  }



  let totalTokens = 0
  let totalPrizes = 0

  machines.forEach(machine => {
    console.log(machine)
    const minTokens = minTokensForMachine(machine)
    if (minTokens !== -1) {
      totalPrizes++
      totalTokens += minTokens
    } else {
      console.log('Není možné vyhrát')
    }
  })

  console.log(`Nejmenší počet žetonů pro vyhrání všech cen: ${totalTokens}`)
  console.log(`Počet vyhraných cen: ${totalPrizes}`)
})
