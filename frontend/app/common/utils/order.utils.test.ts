import { describe, expect, it } from 'vitest';
import { formatDate, formatPrice } from './order.utils';

describe('order formatting utilities', () => {
  it('formats integer cents as USD', () => {
    expect(formatPrice(123456)).toBe('$1,234.56');
  });

  it('formats ISO dates with an English month and year', () => {
    expect(formatDate('2024-01-15T12:30:00.000Z')).toContain('January 15, 2024');
  });
});
