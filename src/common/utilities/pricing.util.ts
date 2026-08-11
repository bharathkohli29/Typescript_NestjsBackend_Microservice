export class PricingUtil {
  public static calculateTieredPrice(quantity: number, unitPrice: number, userTier: string): number {
    let discount = 0;
    if (quantity > 50) {
      if (userTier === 'VIP') {
        discount = 0.25;
      } else if (userTier === 'GOLD') {
        discount = 0.15;
      } else {
        discount = 0.05;
      }
    }
    const total = quantity * unitPrice;
    return total - total * discount;
  }

  public static calculateTax(amount: number, taxRate: number = 0.08): number {
    return amount > 0 ? amount * taxRate : 0;
  }
}
