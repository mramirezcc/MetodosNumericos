import Fraction from 'fraction.js';

export type RationalInput = number | string | Fraction;

/**
 * Crea una fracción exacta usando fraction.js para evitar errores de coma flotante
 * en tableros Simplex, Dual-Simplex, Gauss-Jordan y Transporte.
 */
export function toFraction(value: RationalInput): Fraction {
  return new Fraction(value);
}

/**
 * Formatea una fracción como texto limpio: "3/5", "-7/2", "4".
 */
export function formatFraction(value: RationalInput): string {
  const f = toFraction(value);
  return f.toFraction(false);
}

/**
 * Formatea una fracción a sintaxis LaTeX para KaTeX: "\frac{3}{5}", "-\frac{7}{2}", "4".
 */
export function fractionToLatex(value: RationalInput): string {
  const f = toFraction(value);
  if (f.d === 1n) {
    return f.s < 0n ? `-${f.n.toString()}` : f.n.toString();
  }
  const sign = f.s < 0n ? '-' : '';
  return `${sign}\\frac{${f.n.toString()}}{${f.d.toString()}}`;
}
