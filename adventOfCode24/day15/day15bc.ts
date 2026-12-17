type Direction = '<' | 'v' | '^' | '>';

// Třída pro simulaci skladu
class Warehouse {
  grid: string[][];
  robotPosition: [number, number];
  boxPositions: Set<string>;

  constructor(map: string[]) {
    // Transformujeme mapu na větší rozměr
    this.grid = this.transformMap(map);
    this.robotPosition = this.findRobotPosition();
    this.boxPositions = this.findBoxes();
  }

  // Funkce pro transformaci mapy na větší verzi
  private transformMap(map: string[]): string[][] {
    return map.map(row => {
      let newRow = '';
      for (let c of row) {
        if (c === '#') newRow += '##';
        else if (c === 'O') newRow += '[]';
        else if (c === '.') newRow += '..';
        else if (c === '@') newRow += '@.';
      }
      return newRow.split('');
    });
  }

  // Najdeme pozici robota na mapě
  private findRobotPosition(): [number, number] {
    for (let y = 0; y < this.grid.length; y++) {
      for (let x = 0; x < this.grid[y].length; x++) {
        if (this.grid[y][x] === '@') return [y, x];
      }
    }
    throw new Error('Robot not found');
  }

  // Najdeme všechny pozice krabic
  private findBoxes(): Set<string> {
    const boxes = new Set<string>();
    for (let y = 0; y < this.grid.length; y++) {
      for (let x = 0; x < this.grid[y].length; x++) {
        if (this.grid[y][x] === '[') {
          boxes.add(`${y},${x}`);
        }
      }
    }
    return boxes;
  }

  // Funkce pro pohyb robota
  public moveRobot(direction: Direction): void {
    const [robotY, robotX] = this.robotPosition;
    let newY = robotY;
    let newX = robotX;

    if (direction === '<') newX -= 1;
    else if (direction === 'v') newY += 1;
    else if (direction === '^') newY -= 1;
    else if (direction === '>') newX += 1;

    // Kontrola, jestli může robot pokračovat v pohybu (na volné místo nebo na robota)
    if (this.grid[newY]?.[newX] === '.' || this.grid[newY]?.[newX] === '@') {
      this.grid[robotY][robotX] = '.';
      this.grid[newY][newX] = '@';
      this.robotPosition = [newY, newX];
    }

    // Kontrola, jestli robot tlačí krabici
    if (this.grid[newY]?.[newX] === '[') {
      // Pokusíme se posunout krabici
      const boxNewPosition = this.tryPushBox(newY, newX, direction);
      if (boxNewPosition) {
        // Odstraníme starou pozici krabice a přidáme novou
        this.boxPositions.delete(`${newY},${newX}`);
        this.boxPositions.add(`${boxNewPosition[0]},${boxNewPosition[1]}`);
      }
    }
  }

  // Funkce pro tlačení krabice
  private tryPushBox(y: number, x: number, direction: Direction): [number, number] | null {
    let newY = y;
    let newX = x;

    if (direction === '<') newX -= 2;
    else if (direction === 'v') newY += 2;
    else if (direction === '^') newY -= 2;
    else if (direction === '>') newX += 2;

    // Pokud je nová pozice volná, můžeme přesunout krabici
    if (this.grid[newY]?.[newX] === '.') {
      this.grid[newY][newX] = '[';
      return [newY, newX];
    }
    return null;
  }

  // Výpočet GPS souřadnic pro všechny krabice
  public calculateGPS(): number {
    let totalGPS = 0;
    for (let pos of this.boxPositions) {
      const [y, x] = pos.split(',').map(Number);
      totalGPS += 100 * y + x;
    }
    return totalGPS;
  }
}

// Funkce pro simulaci pohybu robota
function simulateWarehouse(map: string[], movements: Direction[]): number {
  const warehouse = new Warehouse(map);

  // Aplikujeme všechny pohyby robota
  for (const move of movements) {
    warehouse.moveRobot(move);
  }

  // Vypočítáme součet GPS souřadnic
  return warehouse.calculateGPS();
}

// Příklad vstupní mapy
const initialMap = [
  "####################",
  "##....[]....[]..[]##",
  "##............[]..##",
  "##..[][]....[]..[]##",
  "##....[]@.....[]..##",
  "##[]##....[]......##",
  "##[]....[]....[]..##",
  "##..[][]..[]..[][]##",
  "##........[]......##",
  "####################"
];

const movements: Direction[] = ['<', 'v', 'v', '<', '<', '^', '^', '<', '<', '^', '^', '<', '<', '^', '^'];

// Vypočítáme výsledek
const result = simulateWarehouse(initialMap, movements);
console.log(result);  // Výstup: součet GPS souřadnic všech krabic
