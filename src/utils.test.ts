// src/utils.test.ts
import { sumArray, filterEvenNumbers } from './utils';

describe('sumArray', () => {
  test('should return the sum of all numbers in an array', () => {
    const numbers = [1, 2, 3, 4, 5];
    expect(sumArray(numbers)).toBe(15);
  });

  test('should return 0 for an empty array', () => {
    const numbers: number[] = [];
    expect(sumArray(numbers)).toBe(0);
  });

  test('should handle negative numbers correctly', () => {
    const numbers = [1, -2, 3, -4];
    expect(sumArray(numbers)).toBe(-2);
  });
});

describe('filterEvenNumbers', () => {
  test('should return an array with only even numbers', () => {
    const numbers = [1, 2, 3, 4, 5, 6];
    expect(filterEvenNumbers(numbers)).toEqual([2, 4, 6]);
  });

  test('should return an empty array if no even numbers are present', () => {
    const numbers = [1, 3, 5, 7];
    expect(filterEvenNumbers(numbers)).toEqual([]);
  });

  test('should handle an empty input array', () => {
    const numbers: number[] = [];
    expect(filterEvenNumbers(numbers)).toEqual([]);
  });
});