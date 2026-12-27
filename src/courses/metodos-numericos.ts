import type { CourseDefinition } from './types';

export const metodosNumericosCourse: CourseDefinition = {
  slug: 'metodos-numericos',
  code: '1703244',
  semester: 'VI Semestre',
  title: 'Métodos Numéricos',
  description:
    'Aproximación numérica, resolución de ecuaciones no lineales y sistemas lineales, interpolación, integración numérica y ecuaciones diferenciales ordinarias.',
  units: [
    {
      number: 1,
      title: 'Teoría de Errores',
      topics: [
        {
          slug: 'teoria-de-errores',
          title: 'Exactitud, precisión y errores de redondeo',
          summary: 'Error absoluto, error relativo, cifras significativas y representación IEEE 754.',
          labKey: null,
          status: 'proximamente',
        },
        {
          slug: 'serie-de-taylor',
          title: 'Serie de Taylor y error de truncamiento',
          summary: 'Aproximación polinómica local y análisis del orden de aproximación.',
          labKey: null,
          status: 'proximamente',
        },
      ],
    },
    {
      number: 2,
      title: 'Ecuaciones No Lineales y Algebraicas',
      topics: [
        {
          slug: 'biseccion',
          title: 'Método de Bisección',
          summary: 'Método cerrado basado en el Teorema de Bolzano con tabla de iteraciones y gráfica.',
          labKey: 'biseccion',
          status: 'disponible',
        },
        {
          slug: 'newton-raphson',
          title: 'Método de Newton-Raphson',
          summary: 'Método abierto con convergencia cuadrática usando tangentes sucesivas.',
          labKey: 'newton-raphson',
          status: 'disponible',
        },
        {
          slug: 'falsa-posicion-y-secante',
          title: 'Falsa Posición, Punto Fijo y Secante',
          summary: 'Alternativas cerradas y abiertas para separación y cálculo de raíces.',
          labKey: null,
          status: 'proximamente',
        },
        {
          slug: 'sistemas-lineales',
          title: 'Gauss, Gauss-Jordan, LU y Gauss-Seidel',
          summary: 'Métodos directos e iterativos para sistemas de ecuaciones lineales.',
          labKey: null,
          status: 'proximamente',
        },
      ],
    },
    {
      number: 3,
      title: 'Ajuste de Curvas e Interpolación',
      topics: [
        {
          slug: 'minimos-cuadrados',
          title: 'Regresión por Mínimos Cuadrados',
          summary: 'Ajuste lineal y polinomial de datos experimentales.',
          labKey: null,
          status: 'proximamente',
        },
        {
          slug: 'interpolacion-lagrange-splines',
          title: 'Newton, Lagrange, Splines y Fourier',
          summary: 'Interpolación polinómica, trazadores y aproximación armónica.',
          labKey: null,
          status: 'proximamente',
        },
      ],
    },
    {
      number: 4,
      title: 'Integración y Derivación Numérica',
      topics: [
        {
          slug: 'trapezoidal-y-simpson',
          title: 'Regla Trapezoidal y Simpson (1/3 y 3/8)',
          summary: 'Integración numérica compuesta y en dominio bidimensional.',
          labKey: null,
          status: 'proximamente',
        },
        {
          slug: 'derivacion-numerica',
          title: 'Derivación numérica y diferencias finitas',
          summary: 'Aproximación de derivadas de primer y mayor orden.',
          labKey: null,
          status: 'proximamente',
        },
      ],
    },
    {
      number: 5,
      title: 'Ecuaciones Diferenciales Ordinarias',
      topics: [
        {
          slug: 'euler-y-runge-kutta',
          title: 'Euler, Euler Modificado y Runge-Kutta',
          summary: 'Resolución numérica paso a paso de problemas de valor inicial.',
          labKey: null,
          status: 'proximamente',
        },
      ],
    },
  ],
};
