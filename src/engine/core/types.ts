/**
 * Contrato único del Motor Matemático (src/engine/).
 *
 * TODOS los algoritmos (Métodos Numéricos, Investigación de Operaciones y cursos futuros)
 * deben retornar un SolverResult<TStep, TOutput> para que la interfaz y las gráficas
 * puedan renderizar cualquier método de forma uniforme.
 */

export type SolverStatus =
  | 'converged'       // Métodos numéricos: convergió dentro de la tolerancia
  | 'optimal'         // IO: encontró solución óptima
  | 'unbounded'       // IO: solución no acotada
  | 'infeasible'      // IO: problema sin región factible
  | 'multiple_optima' // IO: infinitas soluciones óptimas
  | 'degenerate'      // IO: solución degenerada
  | 'diverged'        // MN: el método diverge o encuentra división por cero / derivada nula
  | 'max_iterations'  // Alcanzó el máximo de iteraciones sin cumplir la tolerancia
  | 'invalid_input';  // Error en los datos de entrada del estudiante

export interface DiagnosticMessage {
  level: 'info' | 'warning' | 'error';
  code: string;
  title: string;
  explanation: string;
}

export interface SolverMetadata {
  iterations: number;
  executionTimeMs: number;
  arithmeticMode: 'exact-fraction' | 'float64';
}

export interface SolverResult<TStep, TOutput> {
  methodId: string;
  status: SolverStatus;
  steps: TStep[];
  output: TOutput | null;
  diagnostics: DiagnosticMessage[];
  metadata: SolverMetadata;
}
