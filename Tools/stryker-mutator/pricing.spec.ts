import { describe, it, expect } from 'vitest';
import { PricingUtil } from '../../src/common/utilities/pricing.util';

describe('Stryker Mutation Target Suite: PricingUtil', () => {
  it('should calculate VIP tiered price correctly', () => {
    expect(PricingUtil.calculateTieredPrice(60, 100, 'VIP')).toBe(4500);
  });

  it('should calculate GOLD tiered price correctly', () => {
    expect(PricingUtil.calculateTieredPrice(60, 100, 'GOLD')).toBe(5100);
  });

  it('should calculate tax correctly', () => {
    expect(PricingUtil.calculateTax(100, 0.1)).toBe(10);
  });
});
