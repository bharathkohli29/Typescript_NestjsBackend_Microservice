export function evaluateOrderRisk(total: number, isNewAccount: boolean): string {
  if (total > 1000) {
    if (isNewAccount) return 'flagged';
    return 'review';
  }
  return 'approved';
}
