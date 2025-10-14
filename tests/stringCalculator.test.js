const { add } = require('../src/stringCalculator');

describe('String Calculator', () => {
  test('returns 0 for empty string', () => {
    expect(add("")).toBe(0);
  });

  test('returns the number itself for single number', () => {
    expect(add("1")).toBe(1);
    expect(add("5")).toBe(5);
  });

  test('returns sum of two comma-separated numbers', () => {
    expect(add("1,5")).toBe(6);
    expect(add("2,3")).toBe(5);
  });

  test('handles any amount of numbers', () => {
    expect(add("1,2,3,4")).toBe(10);
    expect(add("1,2,3,4,5,6")).toBe(21);
    expect(add("10,20,30,40,50")).toBe(150);
  });

  test('handles newlines between numbers', () => {
     expect(add("1\n2,3")).toBe(6);
      expect(add("1\n2\n3")).toBe(6);
  });

  test('supports custom delimiters', () => {
    expect(add("//;\n1;2")).toBe(3);
    expect(add("//|\n1|2|3")).toBe(6);
  });
});

