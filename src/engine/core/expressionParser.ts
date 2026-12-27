import { compile, derivative, parse } from 'mathjs';

export interface ParsedFunction {
  source: string;
  evaluate: (x: number) => number;
  derivativeSource: string;
  evaluateDerivative: (x: number) => number;
}

/**
 * Parsea y compila de forma segura una expresión matemática f(x) usando el AST de mathjs.
 * Nunca utiliza eval() ni new Function().
 */
export function parseSingleVariableFunction(expression: string, variable = 'x'): ParsedFunction {
  const trimmed = expression.trim();
  if (!trimmed) {
    throw new Error('La función no puede estar vacía.');
  }

  const node = parse(trimmed);
  const compiled = compile(trimmed);
  const derivNode = derivative(node, variable);
  const derivativeSource = derivNode.toString();
  const compiledDeriv = derivNode.compile();

  const evaluate = (x: number): number => {
    const val = Number(compiled.evaluate({ [variable]: x }));
    if (!Number.isFinite(val)) {
      throw new Error(`La evaluación de f(${x}) no produce un número finito.`);
    }
    return val;
  };

  const evaluateDerivative = (x: number): number => {
    const val = Number(compiledDeriv.evaluate({ [variable]: x }));
    if (!Number.isFinite(val)) {
      throw new Error(`La evaluación de f'(${x}) no produce un número finito.`);
    }
    return val;
  };

  return {
    source: trimmed,
    evaluate,
    derivativeSource,
    evaluateDerivative,
  };
}
