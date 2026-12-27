import type { CourseDefinition } from './types';

export const investigacionOperacionesCourse: CourseDefinition = {
  slug: 'investigacion-operaciones',
  code: '1703138',
  semester: 'V Semestre',
  title: 'Investigación de Operaciones',
  description:
    'Modelamiento en Programación Lineal, Método Gráfico, Método Simplex, Dualidad, Análisis de Sensibilidad, Transporte y Asignación.',
  units: [
    {
      number: 1,
      title: 'Investigación Operativa y Programación Lineal',
      topics: [
        {
          slug: 'metodo-grafico',
          title: 'Método Gráfico 2D y Casos Especiales',
          summary: 'Construcción de región factible, vértices, recta objetivo y casos borde.',
          labKey: 'grafico-2d',
          status: 'disponible',
        },
      ],
    },
    {
      number: 2,
      title: 'Método Simplex',
      topics: [
        {
          slug: 'simplex',
          title: 'Algoritmo Simplex Paso a Paso',
          summary: 'Forma estándar, variables de holgura, pivoteo y tableros con fracciones exactas.',
          labKey: 'simplex',
          status: 'disponible',
        },
        {
          slug: 'dos-fases',
          title: 'Minimización y Método de las Dos Fases',
          summary: 'Variables artificiales, restricciones de igualdad y casos especiales.',
          labKey: null,
          status: 'proximamente',
        },
      ],
    },
    {
      number: 3,
      title: 'Problema Dual y Análisis de Sensibilidad',
      topics: [
        {
          slug: 'dualidad-y-sensibilidad',
          title: 'Primal ↔ Dual, Dual-Simplex y Sensibilidad',
          summary: 'Precios sombra, rangos de optimalidad y factibilidad de recursos.',
          labKey: null,
          status: 'proximamente',
        },
      ],
    },
    {
      number: 4,
      title: 'Transporte y Asignación',
      topics: [
        {
          slug: 'transporte',
          title: 'Esquina Noroeste, Costo Mínimo, Vogel, Russell y MODI',
          summary: 'Solución básica inicial, optimización de rutas y casos desbalanceados.',
          labKey: null,
          status: 'proximamente',
        },
        {
          slug: 'metodo-hungaro',
          title: 'Problema de Asignación (Método Húngaro)',
          summary: 'Asignación óptima de recursos, maximización y asignaciones prohibidas.',
          labKey: null,
          status: 'proximamente',
        },
      ],
    },
  ],
};
