# Arquitectura del Proyecto

Este documento explica **cómo está estructurada la página web por dentro**, qué hace cada parte, cómo viajan los datos desde que un estudiante ingresa un problema hasta que ve el resultado paso a paso, y **cómo pueden dividirse el trabajo entre dos personas sin pisarse el código**.

---

## 1. Idea Central: Todo corre en el navegador (Frontend-First)

Para empezar rápido, evitar pagar servidores y poder publicar la web gratis, **toda la lógica matemática y las pantallas correrán en el navegador del usuario** (sin necesidad de programar un backend ni configurar una base de datos en la primera versión).

Sin embargo, el código **no estará mezclado**. Se divide en **4 bloques claros**:

```mermaid
flowchart TB
    subgraph Bloque1["1. Pantallas y Navegación (UI)"]
        Home["Inicio / Catálogo de Cursos"]
        Tema["Vista de Tema (Teoría + Laboratorio)"]
        Form["Formularios (Funciones, Matrices, Simplex)"]
    end

    subgraph Bloque2["2. Contenido de los Cursos (Astro + MDX)"]
        Registro["Registro de Cursos (MN, IO y futuros)"]
        Lecciones["Archivos de Teoría (MDX con fórmulas KaTeX)"]
        Ejemplos["Ejemplos precargados en JSON por tema"]
    end

    subgraph Bloque3["3. Motor Matemático Puro (Solo TypeScript)"]
        Parser["Lector seguro de funciones (mathjs)"]
        Exacto["Fracciones exactas (fraction.js)"]
        AlgosMN["Algoritmos de Métodos Numéricos"]
        AlgosIO["Algoritmos de Investigación de Operaciones"]
    end

    subgraph Bloque4["4. Visualización de Resultados"]
        Tablas["Tablas de iteraciones y tableros Simplex"]
        Graficas["Gráficas 2D/3D (Mafs / Plotly)"]
        Player["Controles Paso a Paso (Anterior / Siguiente)"]
    end

    Home --> Registro
    Tema --> Lecciones
    Tema --> Ejemplos
    Form -->|"1. Envía datos del problema"| Parser
    Parser --> AlgosMN
    Parser --> AlgosIO
    Exacto --> AlgosIO
    AlgosMN -->|"2. Devuelve pasos en JSON"| Tablas
    AlgosMN -->|"2. Devuelve puntos/curvas"| Graficas
    AlgosIO -->|"2. Devuelve tableros y región"| Tablas
    AlgosIO -->|"2. Devuelve vértices/rectas"| Graficas
    Player --> Tablas
    Player --> Graficas
```

### Cómo funciona Astro + Islas de React
- **Astro** se encarga de las páginas, el enrutamiento y la teoría escrita en MDX (carga como HTML rápido sin JavaScript innecesario).
- **React ("Islas")** se activa únicamente dentro de los laboratorios/calculadoras interactivas (`client:load`), permitiendo resolver cualquier ejercicio nuevo paso a paso y graficarlo al instante.
- **El Motor Matemático (`src/engine/`) NO usa nada de React ni Astro.** Son funciones puras de TypeScript que reciben números/ecuaciones y devuelven resultados.
- Eso permite que:
  1. **Uno programe algoritmos matemáticos** y los pruebe con tests automáticos sin esperar a que existan las pantallas.
  2. **El otro diseñe y programe las pantallas, tablas y gráficas** usando datos de prueba con la misma estructura.
  3. Cuando ambos terminan, las piezas encajan directo porque comparten el mismo formato de datos.

---

## 2. Cómo viajan los datos (2 Ejemplos Reales)

Para que quede totalmente claro cómo funciona el flujo interno, veamos qué ocurre cuando un estudiante usa dos laboratorios distintos:

### Ejemplo A: Estudiante resuelve Bisección (Métodos Numéricos)
1. **Entrada (UI):** En la pantalla del laboratorio, el estudiante escribe `x^3 - x - 2`, intervalo `a = 1`, `b = 2`, tolerancia `0.001` y pulsa **"Calcular"**.
2. **Validación y Parseo (`src/engine/core`):** `mathjs` convierte el texto `x^3 - x - 2` en una función evaluable segura (sin usar `eval()`). Verifica que `f(a)` y `f(b)` tengan signos opuestos.
3. **Cálculo (`src/engine/numerical/bisection.ts`):** El algoritmo ejecuta cada iteración y guarda en una lista (`steps`) el estado de cada vuelta:
   ```json
   {
     "status": "converged",
     "output": { "root": 1.52148, "finalError": 0.00064 },
     "steps": [
       { "iteration": 1, "a": 1, "b": 2, "xr": 1.5, "fxr": -0.125, "error": null },
       { "iteration": 2, "a": 1.5, "b": 2, "xr": 1.75, "fxr": 1.609375, "error": 14.28 }
     ],
     "diagnostics": []
   }
   ```
4. **Visualización (UI):**
   - El componente de tabla pinta todas las filas de `steps`.
   - La gráfica (`Mafs`) dibuja la curva `f(x)` y marca el intervalo `[a, b]` y el punto `xr` de la iteración que el estudiante seleccione.

### Ejemplo B: Estudiante resuelve Método Simplex (Investigación de Operaciones)
1. **Entrada (UI):** El estudiante elige **Maximizar** `Z = 3x1 + 5x2` sujeto a `x1 <= 4`, `2x2 <= 12`, `3x1 + 2x2 <= 18`.
2. **Cálculo Exacto (`src/engine/operations-research/simplex.ts`):**
   - Convierte los coeficientes a fracciones exactas con `fraction.js` (así evita decimales feos como `0.3333333333333333` y puede mostrar `1/3`).
   - Agrega variables de holgura (`s1, s2, s3`).
   - En cada iteración guarda el tablero completo, cuál es la **columna pivote**, cuál es la **fila pivote**, el **elemento pivote** y una frase explicando por qué se eligió esa variable.
3. **Visualización (UI):**
   - Muestra cada tablero Simplex con KaTeX (fracciones limpias), resaltando con color la fila y columna pivote.
   - Si el problema tiene 2 variables (`x1, x2`), además dibuja la región factible y resalta cómo salta la solución de un vértice a otro hasta el óptimo.

---

## 3. Estructura de Carpetas del Proyecto

Esta es la estructura que crearemos al iniciar el código. Cada carpeta tiene una única responsabilidad:

```text
MetodosNumericos/
├── docs/                                # Documentación del proyecto
│   ├── ARQUITECTURA.md                  # Este archivo (cómo funciona el proyecto)
│   └── PREPARACION_Y_REQUERIMIENTOS.md  # Metodología, requisitos y planificación
├── src/
│   ├── layouts/                         # Plantillas base de Astro
│   │   └── BaseLayout.astro             # Barra de navegación, estilos globales y pie de página
│   ├── pages/                           # Rutas/páginas de la web (Astro)
│   │   ├── index.astro                  # Página de inicio (catálogo de cursos)
│   │   └── cursos/
│   │       └── [curso]/
│   │           ├── index.astro          # Lista de unidades y temas de un curso
│   │           └── [tema].astro         # Página de un tema (Teoría MDX + Isla de Laboratorio)
│   │
│   ├── courses/                         # Definición de cursos y presets de ejercicios
│   │   ├── registry.ts                  # Lista central de cursos disponibles
│   │   ├── metodos-numericos.ts         # Unidades, temas y ejemplos JSON de MN
│   │   └── investigacion-operaciones.ts # Unidades, temas y ejemplos JSON de IO
│   │
│   ├── content/                         # Teoría escrita en MDX (Markdown + KaTeX + Islas)
│   │   ├── config.ts                    # Esquema de colecciones de contenido de Astro
│   │   ├── metodos-numericos/
│   │   │   ├── biseccion.mdx
│   │   │   └── newton-raphson.mdx
│   │   └── investigacion-operaciones/
│   │       ├── metodo-grafico.mdx
│   │       └── simplex.mdx
│   │
│   ├── engine/                          # MOTOR MATEMÁTICO PURO (sin React ni Astro)
│   │   ├── core/
│   │   │   ├── types.ts                 # Contrato único SolverResult (el "puente")
│   │   │   ├── expressionParser.ts      # Evaluador seguro con mathjs
│   │   │   └── fractionUtils.ts         # Utilidades de fracciones exactas
│   │   ├── numerical/                   # Algoritmos de Métodos Numéricos
│   │   │   ├── bisection.ts
│   │   │   ├── newtonRaphson.ts
│   │   │   └── ...
│   │   └── operations-research/         # Algoritmos de Investigación de Operaciones
│   │       ├── graphical2d.ts
│   │       ├── simplex.ts
│   │       └── ...
│   │
│   └── components/                      # COMPONENTES VISUALES (Islas React + Tailwind)
│       ├── ui/                          # Botones, tarjetas, pestañas, inputs base
│       ├── math/                        # Fórmulas KaTeX, tablas de matriz y modelos PL
│       ├── visualizers/                 # Gráficas Mafs/Plotly, tabla de pasos, tablero Simplex
│       └── labs/                        # Calculadoras/laboratorios interactivos por tema
│           ├── BisectionLab.tsx
│           ├── NewtonLab.tsx
│           └── SimplexLab.tsx
│
└── tests/
    └── engine/                          # Pruebas automáticas de cada algoritmo (Vitest)
        ├── bisection.test.ts
        └── simplex.test.ts
```

---

## 4. Cómo agregar un curso nuevo sin romper nada

La plataforma soporta cualquier curso futuro (Álgebra Lineal, Cálculo, Matemática Discreta, Estadística, etc.) siguiendo siempre los mismos 4 pasos:

1. Crear su definición de unidades y temas en `src/courses/<nuevo-curso>.ts` y agregarlo a `src/courses/registry.ts`.
2. Escribir sus lecciones en `src/content/<nuevo-curso>/*.mdx`.
3. Si el curso tiene calculadoras/simuladores, crear sus algoritmos puros en `src/engine/<nuevo-curso>/` devolviendo el mismo contrato `SolverResult`.
4. Crear los componentes visuales en `src/components/labs/` y conectarlos al tema.

No hay que tocar las rutas de `src/pages/` ni los demás cursos: la ruta dinámica `/cursos/[curso]/[tema]` genera todas las páginas automáticamente a partir de `registry.ts`.

---

## 5. El "Contrato" que conecta el trabajo de ambos compañeros

El archivo más importante para trabajar en equipo es `src/engine/core/types.ts`. Define exactamente qué formato devuelve **cualquier** algoritmo:

```ts
export type SolverStatus =
  | 'converged'       // Métodos numéricos: encontró raíz/solución dentro de la tolerancia
  | 'optimal'         // IO: encontró solución óptima
  | 'unbounded'       // IO: solución no acotada
  | 'infeasible'      // IO: problema sin solución factible
  | 'multiple_optima' // IO: infinitas soluciones óptimas
  | 'diverged'        // MN: el método diverge o falla (ej. derivada = 0)
  | 'max_iterations'  // Alcanzó el límite de iteraciones sin converger
  | 'invalid_input';  // Error en los datos ingresados por el estudiante

export interface DiagnosticMessage {
  level: 'info' | 'warning' | 'error';
  code: string;
  title: string;
  explanation: string; // Explicación clara para el estudiante
}

export interface SolverResult<TStep, TOutput> {
  methodId: string;
  status: SolverStatus;
  steps: TStep[];                  // Lista ordenada de iteraciones o tableros
  output: TOutput | null;          // Respuesta final
  diagnostics: DiagnosticMessage[]; // Avisos y explicación de casos especiales
}
```

Mientras ambos respeten este formato, el motor matemático y las pantallas se conectan sin fricción.

---

## 6. Cómo dividirse el trabajo entre 2 personas

Existen **dos formas recomendadas** de repartirse el trabajo. Pueden elegir la que mejor se ajuste a sus fortalezas (e incluso cambiar en cada sprint):

### Opción A — División por Especialidad (Recomendada para el Sprint 1)
Ideal para avanzar rápido sin tocar los mismos archivos:

| Persona | Carpetas que controla | Qué hace en el Sprint |
| :--- | :--- | :--- |
| **Compañero 1: Motor Matemático y Pruebas** | `src/engine/` y `tests/engine/` | Implementa los algoritmos en TypeScript puro (Bisección, Newton, Simplex, etc.), maneja los casos borde (división por cero, no acotado, infactible) y escribe tests verificando contra ejercicios de los libros (Chapra y Taha). |
| **Compañero 2: Interfaz, Diseño y Gráficas** | `src/pages/`, `src/layouts/`, `src/components/` y `src/courses/` | Construye el diseño de la web en Astro, el catálogo de cursos, los formularios de entrada, las tablas paso a paso y las gráficas interactivas en React (Mafs/Plotly). |
| **Ambos (compartido)** | `src/content/` | Escriben la teoría de los temas en MDX y revisan el Pull Request del otro. |

### Opción B — División por Curso (Ideal a partir del Sprint 2–3)
Una vez que la base visual y el primer laboratorio ya existen como plantilla, cada persona puede tomar un curso completo de punta a punta:

| Persona | Curso asignado | Responsabilidad |
| :--- | :--- | :--- |
| **Compañero 1** | **Métodos Numéricos** | Algoritmos (`src/engine/numerical/`), teoría (`src/content/metodos-numericos/`) y laboratorios de MN. |
| **Compañero 2** | **Investigación de Operaciones** | Algoritmos (`src/engine/operations-research/`), teoría (`src/content/investigacion-operaciones/`) y laboratorios de IO. |

### Regla práctica para evitar conflictos en Git
1. Nunca trabajen ambos sobre la rama `main` directamente.
2. Cada tarea se hace en una rama propia (ejemplo: `feat/motor-biseccion` o `feat/ui-catalogo`).
3. Cuando una tarea está lista, se abre un **Pull Request** en GitHub para que el compañero lo revise antes de unirlo.

---

## 7. Evolución Futura (Qué NO vamos a construir todavía)

Para no complicar el proyecto desde el inicio, estas piezas están previstas en la arquitectura pero **NO se implementan en el MVP**:

- **Base de datos y cuentas de usuario (Supabase / PostgreSQL):** En la V1 el progreso del estudiante se guarda gratis en `localStorage` del navegador. Solo agregaremos login/base de datos si más adelante quieren guardar perfiles en la nube.
- **Backend en Python (FastAPI / SymPy):** Solo se añadirá si en el futuro aparece algún cálculo simbólico muy pesado que TypeScript no pueda resolver cómodamente en el navegador.
- **Web Workers:** Solo se activarán para los algoritmos que realmente puedan tardar (por ejemplo, matrices muy grandes o integrales 2D pesadas).
