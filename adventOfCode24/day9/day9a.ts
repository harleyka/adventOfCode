type DiskRecord = {
  blockLength: number,
  blankSpaceLength: number,
  id: number,
  moved: boolean,
}
type DiskMap = DiskRecord[]

// @ts-ignore
const fs: any = require('node:fs')
fs.readFile('input.txt', 'utf8', (err: any, data: string) => {
  if (err) throw err

  const discMap: DiskMap = []

  let record: DiskRecord = {
    blockLength: 0,
    blankSpaceLength: 0,
    id: 0,
    moved: false,
  }

  let id = 0

  for (let i = 0; i < data.length; i++) {
    const char = data[i]

    if (i % 2 === 0 || i === data.length - 1) {
      record.blockLength = parseInt(char)
      record.id = id
      if (i === data.length - 1) {
        record.blankSpaceLength = 0
        discMap.push(record)
      }
      id++
    } else {
      record.blankSpaceLength = parseInt(char)
      discMap.push(record)
      record = {
        blockLength: 0,
        blankSpaceLength: 0,
        id: 0,
        moved: false,
      }
    }
  }

  let maxId = id - 1

  console.log(discMap)
  console.log(id)

  const newDiscMap: string[] = []

  for (const record of discMap) {
    for (let i = 0; i < record.blockLength; i++) {
      newDiscMap.push(record.id.toString())
    }
    record.moved = true
    record.blockLength = 0

    for (let i = 0; i < record.blankSpaceLength; i++) {
      const blocksToMove = discMap.find(rec => !rec.moved && rec.blockLength > 0 && rec.id === maxId)

      if (blocksToMove) {
        blocksToMove.blockLength = blocksToMove.blockLength - 1
        if (blocksToMove.blockLength === 0) {
          blocksToMove.moved = true
          maxId--
        }
        newDiscMap.push(blocksToMove.id.toString())
      }
    }
  }

  const calculateChecksum = (blocks: string[]): number => {
    let checksum = 0

    for (let i = 0; i < blocks.length; i++) {
      const block = blocks[i]

      if (block !== '.') {
        const fileID = parseInt(block, 10);
        console.log(i, fileID)
        checksum += i * fileID
      }
    }

    return checksum
  }

  console.log('--- newDiscMap ---', newDiscMap)

  console.log('--- checksum ---')
  console.log(calculateChecksum(newDiscMap))

  // 6448989155953

})
