const { weekFn } = require('../functions')

describe('weekFn()', () => {

 test('повертає правильні назви днів тижня', () => {
    expect(weekFn(1)).toBe('Понеділок')
    expect(weekFn(2)).toBe('Вівторок')
    expect(weekFn(3)).toBe('Середа')
    expect(weekFn(4)).toBe('Четвер')
    expect(weekFn(5)).toBe('П\'ятниця')
    expect(weekFn(6)).toBe('Субота')
    expect(weekFn(7)).toBe('Неділя')
})

test('повертає null для неправильних значень', () => {
    expect(weekFn(9)).toBeNull()
    expect(weekFn(1.5)).toBeNull()
    expect(weekFn('2')).toBeNull()
    expect(weekFn(0)).toBeNull()
    expect(weekFn(-3)).toBeNull()
})

})
