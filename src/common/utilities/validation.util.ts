export class ValidationUtil {
  public static isValidEmail(email: string): boolean {
    if (!email) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  public static isNonEmptyString(val: string): boolean {
    return typeof val === 'string' && val.trim().length > 0;
  }
}
