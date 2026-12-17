// @ts-ignore
type DiskRecord = {
  blockLength: number,
  blankSpaceLength: number,
  id: number,
  moved: boolean,
}
// @ts-ignore
type DiskMap = DiskRecord[]

const findFirstDotAfterIndex = (arr: string[], startIndex: number) => {
  for (let i = startIndex + 1; i < arr.length; i++) {
    if (arr[i] === '.') {
      return i
    }
  }
  return -1
}

const findConsecutiveDots = (arr: string[], n: number, maxIndex: number) => {
  let count = 0

  for (let i = 0; i < maxIndex; i++) {
    if (arr[i] === '.') {
      count++
      if (count === n) {
        return i - n + 1
      }
    } else {
      count = 0
    }
  }

  return -1
}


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

  const newDiscMap = []

  for (const record of discMap) {
    for (let i = 0; i < record.blockLength; i++) {
      newDiscMap.push(record.id.toString())
    }
    for (let i = 0; i < record.blankSpaceLength; i++) {
      newDiscMap.push('.')
    }
  }

  let maxId = id - 1

  for (let i = maxId; i >= 0; i--) {
    const record = discMap.find(rec => rec.id === i)
    if (!record || record.moved) {
      continue
    }

    const index: number = newDiscMap.indexOf(record.id.toString())

    const blankSpaceIndex = findConsecutiveDots(newDiscMap, record.blockLength, index)
    if (blankSpaceIndex === -1) {
      continue
    }
    for (let i = 0; i < record.blockLength; i++) {
      newDiscMap[blankSpaceIndex + i] = record.id.toString()
      newDiscMap[index + i] = '.'
    }

    record.moved = true
  }

  const calculateChecksum = (blocks: string[]): number => {
    let checksum = 0

    for (let i = 0; i < blocks.length; i++) {
      const block = blocks[i]

      if (block !== '.') {
        const fileID = parseInt(block, 10);
        checksum += i * fileID
      }
    }

    return checksum
  }

  console.log('--- checksum ---')
  console.log(calculateChecksum(newDiscMap))

  // 6476642796832
})