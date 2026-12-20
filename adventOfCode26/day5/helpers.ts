const oct = (value: number): number => parseInt(value.toString(8))

const bksp = (value: number): number => {
    const str = value.toString().slice(0, -1)
    return str === '' ? 0 : parseInt(str)
}

const replace = (value: number, button: string): number => {
    const str = value.toString()
    const [left, right] = button.split('->')
    const regex = new RegExp(left, 'g')
    return parseInt(str.replace(regex, right))
}

const divide = (value: number, button: string): number => {
    const multiple = parseInt(button.replace('/', ''))
    return Math.floor(value / multiple)
}

const multiply = (value: number, button: string): number => {
    const multiple = parseInt(button.replace('*', ''))
    return value * multiple
}

const append = (value: number, button: string): number => {
    const str = value.toString()
    return parseInt(str + button)
}

export const processButton = (button: string, value: number): number => {
    if (button === 'oct') {
        return oct(value)
    }

    if (button === 'bksp') {
        return bksp(value)
    }

    if (button.includes('->')) {
        return replace(value, button)
    }

    if (button.includes('/')) {
        return divide(value, button)
    }

    if (button.includes('*')) {
        return multiply(value, button)
    }

    return append(value, button)
}

export let numbers = new Set()

export const checkNumbers = (num: number) => {
    if (!numbers.has(num)) {
        numbers.add(num)
    }
}