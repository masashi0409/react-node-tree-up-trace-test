export function sumArray(numbers: number[]): number {
  return numbers.reduce((sum, current) => sum + current, 0);
}

export function filterEvenNumbers(numbers: number[]): number[] {
  return numbers.filter(n => n % 2 === 0);
}