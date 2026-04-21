import { describe, it, expect } from 'vitest';
import { validateCNPJ, generateCNPJ } from '../../utils/cnpjUtils';

describe('CNPJ Utils', () => {
  it('should validate a valid CNPJ', () => {
    expect(validateCNPJ('11222333000181')).toBe(true);
  });

  it('should invalidate an invalid CNPJ', () => {
    expect(validateCNPJ('11111111111111')).toBe(false);
    expect(validateCNPJ('12345678901234')).toBe(false);
  });

  it('should generate a valid CNPJ', () => {
    const cnpj = generateCNPJ();
    expect(cnpj).toMatch(/^\d{14}$/);
    expect(validateCNPJ(cnpj)).toBe(true);
  });
});