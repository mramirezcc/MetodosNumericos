import { describe, expect, it } from 'vitest';
import { parseSingleVariableFunction } from '../../src/engine/core/expressionParser';
import { formatFraction, fractionToLatex, toFraction } from '../../src/engine/core/fractionUtils';
import { validateUniversityEmail } from '../../src/lib/universityAuth';

describe('Motor Matemático Base (Core)', () => {
  it('evalúa funciones y deriva simbólicamente con mathjs', () => {
    const fn = parseSingleVariableFunction('x^3 - x - 2');
    expect(fn.evaluate(2)).toBe(4);
    expect(fn.evaluate(1)).toBe(-2);
    expect(fn.evaluateDerivative(2)).toBe(11); // 3*(2^2) - 1 = 11
  });

  it('rechaza expresiones vacías', () => {
    expect(() => parseSingleVariableFunction('   ')).toThrow();
  });

  it('opera fracciones exactas sin errores de coma flotante', () => {
    const sum = toFraction('1/10').add('2/10');
    expect(formatFraction(sum)).toBe('3/10');
    expect(fractionToLatex(sum)).toBe('\\frac{3}{10}');
    expect(fractionToLatex('-7/2')).toBe('-\\frac{7}{2}');
    expect(fractionToLatex(4)).toBe('4');
  });
});

describe('Validación de Correos Universitarios', () => {
  it('acepta correos de la UNSA y otros dominios .edu.pe / .edu', () => {
    expect(validateUniversityEmail('estudiante@unsa.edu.pe').valid).toBe(true);
    expect(validateUniversityEmail('ALUMNO@pucp.edu.pe').valid).toBe(true);
    expect(validateUniversityEmail('user@mit.edu').valid).toBe(true);
  });

  it('rechaza correos personales no universitarios', () => {
    expect(validateUniversityEmail('persona@gmail.com').valid).toBe(false);
    expect(validateUniversityEmail('persona@hotmail.com').valid).toBe(false);
    expect(validateUniversityEmail('invalido').valid).toBe(false);
  });
});
