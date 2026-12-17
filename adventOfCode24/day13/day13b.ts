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
    return { A, B, C, D, X: X + 10000000000000, Y: Y + 10000000000000 }
    //return { A, B, C, D, X, Y }
  })

  const minTokensForMachine = (machine: Machine) => {
    const { A, B, C, D, X, Y } = machine
    console.log(X, Y)
    const denominator = A * D - B * C

    if (denominator === 0) {
      return -1
    }

    const a = (D * X - C * Y) / denominator
    const b = (A * Y - B * X) / denominator

    if (a < 0 || b < 0 || a !== Math.floor(a) || b !== Math.floor(b)) {
      return -1 // No solution if a or b is negative or not an integer
    }

    if (A * a + C * b === X && B * a + D * b === Y) {
      return 3 * a + b
    }
    //console.log(A, B, C, D, `a = ${a}, b = ${b}`)
    return -1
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
      //console.log('Není možné vyhrát')
    }
  })

  console.log(`Nejmenší počet žetonů pro vyhrání všech cen: ${totalTokens}`)
  console.log(`Počet vyhraných cen: ${totalPrizes}`)

  // 181 - too low
})
