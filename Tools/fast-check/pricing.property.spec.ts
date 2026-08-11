import * as fc from 'fast-check';
import { PricingUtil } from '../../src/common/utilities/pricing.util';

console.log('[fast-check] Testing src/common/utilities/pricing.util.ts...');

fc.assert(
  fc.property(fc.integer({ min: 1, max: 100 }), fc.integer({ min: 1, max: 500 }), (qty, price) => {
    const tieredPrice = PricingUtil.calculateTieredPrice(qty, price, 'VIP');
    return tieredPrice >= 0 && tieredPrice <= qty * price;
  })
);

console.log('[fast-check] Property tests passed successfully!');
