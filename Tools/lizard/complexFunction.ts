export function complexBranch(a: number, b: number): number {
  if (a > 10) {
    if (b > 10) return a + b;
    return a;
  }
  return b;
}
