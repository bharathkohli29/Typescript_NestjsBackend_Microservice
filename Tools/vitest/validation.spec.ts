import { describe, it, expect } from 'vitest';
import { ValidationUtil } from '../../src/common/utilities/validation.util';

describe('Vitest Suite: ValidationUtil', () => {
  it('should validate valid emails', () => {
    expect(ValidationUtil.isValidEmail('admin@nestjs.io')).toBe(true);
  });

  it('should reject invalid emails', () => {
    expect(ValidationUtil.isValidEmail('invalid')).toBe(false);
  });

  it('should validate non empty strings', () => {
    expect(ValidationUtil.isNonEmptyString('NestJS')).toBe(true);
    expect(ValidationUtil.isNonEmptyString('  ')).toBe(false);
  });
});
