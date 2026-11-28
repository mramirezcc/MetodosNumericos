# Fase 0: Metodología de Trabajo, Preparación e Ingeniería de Requerimientos

Este documento guía la **Fase de Preparación (Fase 0 / Inception)** antes de escribir la primera línea de código de la aplicación. Su objetivo es alinear al equipo en **qué construir, en qué orden, bajo qué estándares matemáticos y técnicos, y cómo dividirse el trabajo** para lograr un proyecto sólido, escalable y terminable.

---

## 1. Metodología Seleccionada: Inception + Scrumban + Vertical Slices

Para un equipo universitario pequeño (2 a 5 personas) que compite con horarios de clases y exámenes, una metodología en cascada pura es demasiado rígida y programar sin planificar lleva a deuda técnica y alcance incontrolable. Por ello combinamos:

1. **Fase 0 — Inception / Discovery (1 semana):** Se cierra el alcance del MVP, los requerimientos priorizados con **MoSCoW**, los wireframes base, el contrato del motor matemático y la configuración del repositorio.
2. **Ejecución Iterativa — Scrumban (Sprints de 2 semanas):**
   - **Tablero Kanban en GitHub Projects** con columnas: `Backlog` → `Sprint Ready` → `In Progress` → `Review (Código + Validación Matemática)` → `Done`.
   - **Límite WIP (*Work In Progress*):** máximo 2 tareas activas por persona para evitar dejar módulos a medias.
   - **Sincronización ligera:** 2 reuniones breves por semana (15 min) + demo/retrospectiva al cierre de cada sprint.
3. **Entrega por Rebanadas Verticales (*Vertical Slices*):**
   - En lugar de programar "todos los algoritmos de los 2 cursos" antes de tener interfaz (o toda la interfaz sin lógica real), cada historia entrega un flujo completo: **Teoría mínima + Solver probado + Visualización + Caso de prueba real**.

```mermaid
flowchart LR
    F0["Fase 0: Inception (Visión, RF/RNF, UX, ADRs)"] --> S1["Sprints 1-2: MVP (Core + 2 Labs Piloto)"]
    S1 --> V1["Revisión y Demo con estudiantes"]
    V1 --> S2["Sprints 3-6: Cursos Base (MN + IO completos)"]
    S2 --> V2["Validación contra sílabos y exámenes"]
    V2 --> S3["Sprints 7+: Extras (Ejercicios, Export, Nuevos Cursos)"]
```

---

## 2. Definición de Perfiles de Usuario (Personas)

| Perfil | Objetivo Principal | Dolor Actual |
| :--- | :--- | :--- |
| **Estudiante en estudio previo a examen** | Entender el *porqué* de cada paso (pivoteo, convergencia, sensibilidad) y practicar con ejercicios. | Las calculadoras online solo muestran la respuesta final o usan decimales imprecisos en Simplex. |
| **Estudiante en práctica de laboratorio** | Verificar cálculos largos (Gauss-Seidel, Runge-Kutta, Vogel/MODI) y exportar tablas ordenadas. | Pierde mucho tiempo detectando en qué iteración cometió un error aritmético. |
| **Docente / Auxiliar de cátedra** | Proyectar visualizaciones en clase manipulando parámetros en vivo (ej. cambiar tolerancia o una restricción). | Las diapositivas estáticas no permiten explorar escenarios *"¿qué pasa si...?"*. |

---

## 3. Catálogo de Requerimientos Funcionales (RF) — Priorización MoSCoW

Leyenda de prioridad **MoSCoW**:
- **M (*Must Have*):** Indispensable para el MVP (sin esto no hay lanzamiento).
- **S (*Should Have*):** Importante para la V1 completa de los dos cursos base.
- **C (*Could Have*):** Deseable si el cronograma lo permite (V1.5 / V2).
- **W (*Won't Have now*):** Fuera del alcance inicial; reservado para fases futuras.

| ID | Módulo | Descripción del Requerimiento Funcional | Prioridad |
| :--- | :--- | :--- | :---: |
| **RF-01** | Plataforma | Mostrar un catálogo de cursos con progreso por unidad y navegación hacia cada tema del sílabo. | **M** |
| **RF-02** | Contenido | Renderizar lecciones teóricas en MDX con fórmulas matemáticas en KaTeX y ejemplos interactivos incrustados. | **M** |
| **RF-03** | Entrada Matemática | Proveer un editor de expresiones matemáticas natural (MathLive) con vista previa y validación de sintaxis antes de calcular. | **M** |
| **RF-04** | Motor MN (Piloto) | Resolver y trazar paso a paso **Bisección** y **Newton-Raphson**, mostrando tabla de iteraciones ($x_i$, $f(x_i)$, error absoluto/relativo) y gráfica 2D de la función y convergencia. | **M** |
| **RF-05** | Motor IO (Piloto) | Resolver y trazar paso a paso **Programación Lineal (Método Gráfico 2D)** (región factible, vértices, recta objetivo) y **Método Simplex** con tablero iterativo, pivote resaltado y modo de **fracciones exactas**. | **M** |
| **RF-06** | Reproductor de Pasos | Permitir avanzar, retroceder, saltar a cualquier iteración y leer la explicación textual de la operación realizada en cada paso. | **M** |
| **RF-07** | Casos Especiales | Detectar y explicar automáticamente casos borde (sin cambio de signo, derivada cero, divergencia, solución infactible, no acotada, degenerada, óptimos múltiples). | **M** |
| **RF-08** | Presets | Incluir al menos 3 ejemplos precargados por algoritmo (básico, intermedio y caso especial) tomados de problemas tipo del curso. | **M** |
| **RF-09** | Motor MN (Completo) | Implementar el resto del sílabo de Métodos Numéricos: Errores/Taylor, Falsa Posición, Punto Fijo, Secante, Raíces de polinomios, Gauss/Gauss-Jordan/LU/Inversa, Gauss-Seidel, Mínimos Cuadrados, Newton/Lagrange/Splines/Fourier, Trapezoidal/Simpson/Derivación numérica y Euler/Heun/Runge-Kutta. | **S** |
| **RF-10** | Motor IO (Completo) | Implementar el resto del sílabo de IO: Conversión de formas (canónica/estándar), Dos Fases / Gran M, Primal ↔ Dual, Dual-Simplex, Análisis de Sensibilidad (rangos FO/RHS, precios sombra), Transporte (N-O, Costo Mínimo, Vogel, Russell, MODI) y Asignación (Método Húngaro). | **S** |
| **RF-11** | Persistencia Local | Guardar en `localStorage` los temas completados y el historial reciente de problemas resueltos sin requerir cuenta. | **S** |
| **RF-12** | Buscador | Buscador global instantáneo (`Ctrl+K`) para encontrar cualquier método, teorema o tema entre todos los cursos. | **S** |
| **RF-13** | Práctica Guiada | Módulo de ejercicios propuestos por tema con verificación automática de respuesta y pistas progresivas. | **C** |
| **RF-14** | Exportación | Exportar tablas de iteraciones, tableros Simplex y gráficas en formato **LaTeX**, **CSV** o vista imprimible (PDF). | **C** |
| **RF-15** | Cuentas en Nube | Autenticación de usuarios para sincronizar progreso entre dispositivos y guardar colecciones de ejercicios propios. | **W** |
| **RF-16** | Multi-Curso / IA | Incorporar nuevos cursos (Álgebra Lineal, Cálculo, Discreta) y un asistente explicativo contextual o ejecución de Python (Pyodide). | **W** |

---

## 4. Requerimientos No Funcionales (RNF)

| ID | Categoría | Especificación Verificable |
| :--- | :--- | :--- |
| **RNF-01** | Precisión Numérica | Los algoritmos numéricos deben coincidir con soluciones de referencia (Chapra/Burden) con error `<= 1e-9` en condiciones bien condicionadas; Simplex y Gauss-Jordan deben soportar aritmética racional exacta sin error de redondeo. |
| **RNF-02** | Rendimiento | El cálculo de una ejecución estándar (hasta 100 iteraciones o matrices `10x10`) debe completarse en `< 300 ms` y ejecutarse en Web Workers cuando supere umbrales pesados para no bloquear la UI. |
| **RNF-03** | Seguridad | Prohibido evaluar texto ingresado por el usuario con `eval()` o `new Function()`. Todo parseo matemático debe realizarse mediante un AST restringido (`mathjs`) y con límite de iteraciones/timeout contra bucles infinitos. |
| **RNF-04** | Usabilidad / Responsive | Todas las lecciones, tablas y gráficas deben ser utilizables en pantallas desde `360px` (móvil) hasta monitores de escritorio, con soporte de tema claro y oscuro. |
| **RNF-05** | Mantenibilidad | Separación estricta entre `src/engine/` (sin dependencias de UI) y `src/components/`. Tipado TypeScript en modo `strict: true`. |
| **RNF-06** | Calidad y Testing | Cobertura mínima del **90%** en pruebas unitarias dentro de `src/engine/`. Cada algoritmo debe validar casos nominales y casos borde antes de aprobar su PR. |
| **RNF-07** | Extensibilidad | Agregar un curso nuevo no debe requerir modificar el enrutamiento ni el código de cursos existentes; bastará con registrarlo en `src/courses/registry.ts`. |
| **RNF-08** | Costo y Despliegue | La versión MVP y V1 deben poder desplegarse con costo `$0/mes` en infraestructura estática/serverless (Vercel o Cloudflare Pages). |

---

## 5. Historias de Usuario Iniciales del MVP (Sprint 1–2)

### HU-01: Resolver una raíz con Bisección o Newton-Raphson
- **Como** estudiante de Métodos Numéricos,
- **Quiero** ingresar una función $f(x)$, parámetros iniciales y tolerancia, y ver la tabla de iteraciones junto a la gráfica,
- **Para** comprobar mis cálculos manuales y entender visualmente cómo converge (o diverge) el método.
- **Criterios de Aceptación:**
  - *Dado* que ingreso $f(x) = x^3 - x - 2$ en el intervalo $[1, 2]$ con tolerancia $10^{-4}$, *cuando* ejecuto Bisección, *entonces* el sistema muestra cada iteración $(a, b, x_r, f(x_r), \varepsilon_a)$, la raíz aproximada $\approx 1.52138$ y grafica los intervalos sucesivos.
  - *Dado* que ingreso un intervalo donde $f(a) \cdot f(b) > 0$, *cuando* intento ejecutar Bisección, *entonces* el sistema bloquea la iteración y explica visualmente por qué no se cumple el Teorema de Bolzano.

### HU-02: Resolver un Modelo de Programación Lineal con Simplex Paso a Paso
- **Como** estudiante de Investigación de Operaciones,
- **Quiero** definir una función objetivo (Max/Min) y restricciones lineales, y recorrer cada tablero Simplex con fracciones exactas,
- **Para** practicar la selección de variable entrante, saliente y operaciones de fila sin errores de redondeo.
- **Criterios de Aceptación:**
  - *Dado* un modelo estándar de maximización con 2 variables y restricciones $\le$, *cuando* ejecuto Simplex, *entonces* el sistema muestra la forma estándar con variables de holgura, resalta la columna pivote, fila pivote y elemento pivote en cada tablero, y presenta la solución óptima en fracciones exactas y decimales.
  - *Dado* que el modelo es de 2 variables, *cuando* resuelvo el problema, *entonces* puedo ver de forma sincronizada el recorrido de vértices en la gráfica de la región factible.

---

## 6. Contrato Técnico del Motor Matemático (Propuesta Base)

Para que dos o más desarrolladores trabajen en paralelo (uno en algoritmos y otro en interfaz/visualización) sin bloquearse, se acuerda un contrato único para todos los solvers en `src/engine/core/types.ts`:

```ts
export type SolverStatus =
  | 'converged'
  | 'optimal'
  | 'unbounded'
  | 'infeasible'
  | 'multiple_optima'
  | 'degenerate'
  | 'diverged'
  | 'max_iterations'
  | 'invalid_input';

export interface DiagnosticMessage {
  level: 'info' | 'warning' | 'error';
  code: string;
  title: string;
  explanation: string; // Explicación pedagógica orientada al estudiante
}

export interface SolverResult<TStep, TOutput> {
  methodId: string;
  status: SolverStatus;
  steps: TStep[];
  output: TOutput | null;
  diagnostics: DiagnosticMessage[];
  metadata: {
    iterations: number;
    executionTimeMs: number;
    arithmeticMode: 'exact-fraction' | 'float64';
  };
}
```

---

## 7. Matriz de Riesgos y Mitigaciones

| Riesgo | Probabilidad | Impacto | Estrategia de Mitigación |
| :--- | :---: | :---: | :--- |
| **Alcance desmedido (*Scope Creep*)** por intentar abarcar muchos cursos desde el inicio | Alta | Alta | Congelar el MVP a 2 cursos y 4 algoritmos piloto; nuevos cursos solo tras cerrar V1. |
| **Errores de punto flotante en JS** arruinan tableros Simplex o pivoteo de Gauss | Alta | Alta | Usar `fraction.js` por defecto en álgebra exacta/Simplex y tolerancias explícitas ($\epsilon$) en comparaciones. |
| **Ciclado infinito en Simplex degenerado** o bucle infinito en Punto Fijo | Media | Alta | Implementar **Regla de Bland** en Simplex y tope estricto de iteraciones (`maxIterations`) en todos los solvers. |
| **Fórmulas inválidas o maliciosas** rompen la app | Media | Media | Parsing exclusivamente mediante AST de `mathjs` dentro de `try/catch` y Web Worker con timeout. |
| **Conflictos en Git o trabajo desigual** entre compañeros | Media | Media | Contrato `SolverResult` acordado en Fase 0, issues pequeños en GitHub Projects y PRs revisados. |

---

## 8. Organización Sugerida para Equipo de 2 Personas

Para evitar pisarse los mismos archivos durante los Sprints:

- **Rol A — Lead de Motor Matemático & Validación:**
  - Arquitectura de `src/engine/`, parsers seguros, algoritmos de Métodos Numéricos / IO, casos borde y suite de pruebas en `tests/engine/` validada contra Chapra y Taha.
- **Rol B — Lead de Frontend, UX & Visualización:**
  - Shell de la app Next.js, diseño del sistema de lecciones MDX/KaTeX, editor MathLive, visualizadores (Mafs/Plotly), reproductor paso a paso y experiencia responsiva.
- **Trabajo Compartido:**
  - Redacción de lecciones teóricas (cada uno documenta las unidades que domina mejor), Code Reviews cruzados y definición de ejercicios de prueba.

*(Los roles pueden rotarse en cada sprint si ambos desean aprender tanto algoritmos como frontend).*

---

## 9. Checklist para Cerrar la Fase 0 (Decisiones Pendientes)

Antes de ejecutar `create-next-app` e iniciar el Sprint 1, el equipo debe definir y registrar estos puntos:

- [ ] **Nombre oficial y branding:** ¿Se quedará como *SysMath* o elegirán otro nombre para la plataforma? ¿Mantendrán el nombre del repo `MetodosNumericos` o lo renombrarán después?
- [ ] **Stack final confirmado:** Confirmar si ambos se sienten cómodos con **Next.js + TypeScript + Tailwind** (o si prefieren otra combinación como Vite + React, o incluir un backend en Python desde antes).
- [ ] **Público objetivo inmediato:** ¿Uso principal para estudiantes de la UNSA (adaptado al orden exacto de sus sílabos) o con lenguaje neutral abierto a cualquier universidad?
- [ ] **Prioridad de cursos en Fase 1:** Confirmar los laboratorios piloto del MVP (propuesta: *Bisección + Newton-Raphson* y *Método Gráfico + Simplex*).
- [ ] **Wireframes de baja fidelidad:** Bocetar en papel/Excalidraw/Figma las 3 pantallas clave: *(1) Home/Catálogo, (2) Vista de Curso/Unidades, (3) Vista Lección + Laboratorio paso a paso*.
- [ ] **Configuración de GitHub:** Activar GitHub Projects (tablero Kanban), proteger rama `main` y crear los primeros issues del Sprint 1.
- [ ] **Revisión de arquitectura:** Confirmar la estructura de carpetas y división de roles descrita en [`docs/ARQUITECTURA.md`](./ARQUITECTURA.md).
