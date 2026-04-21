import { describe, it, expect } from 'vitest';
import { validateCPF, generateCPF } from '../../utils/cpfUtils';

describe('CPF Utils', () => {
  it('should validate a valid CPF', () => {
    expect(validateCPF('52998224725')).toBe(true);
  });

  it('should invalidate an invalid CPF', () => {
    expect(validateCPF('11111111111')).toBe(false);
    expect(validateCPF('12345678901')).toBe(false);
  });

  it('should generate a valid CPF', () => {
    const cpf = generateCPF();
    expect(cpf).toMatch(/^\d{11}$/);
    expect(validateCPF(cpf)).toBe(true);
  });
});