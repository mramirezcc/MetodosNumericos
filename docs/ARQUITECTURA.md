# Arquitectura del Proyecto

Este documento explica **cómo está estructurada la página web por dentro**, qué hace cada parte, cómo viajan los datos desde que un estudiante ingresa un problema hasta que ve el resultado paso a paso, y **cómo pueden dividirse el trabajo entre dos personas sin pisarse el código**.

---

## 1. Idea Central: Cómputo en el navegador + Supabase para Cuentas y Cursos

Para lograr velocidad instantánea en las gráficas/calculadoras, costo `$0` al iniciar y soporte real de **cuentas universitarias + panel de administrador**, el sistema combina:

1. **Cómputo matemático en el navegador:** los algoritmos y gráficas corren en el cliente (sin latencia y sin sobrecargar servidores).
2. **Supabase (Auth + PostgreSQL + RLS):** gestiona el login/registro exclusivo de estudiantes universitarios (correo + contraseña al inicio, y luego Google OAuth), los roles (`student` vs `admin`) y los cursos/temas creados desde el panel `/admin`.

El código se divide en **5 bloques claros**:

```mermaid
flowchart TB
    subgraph Bloque1["1. Pantallas de Estudiantes (Astro + React)"]
        AuthUI["Login y Registro Universitario"]
        Home["Inicio / Catálogo de Cursos"]
        Tema["Vista de Tema (Teoría + Laboratorio)"]
    end

    subgraph BloqueAdmin["2. Panel Oculto de Admin (/admin - solo por enlace)"]
        AdminGuard["Middleware de Servidor (verifica role = admin)"]
        AdminUI["Gestión de Cursos, Unidades, Temas y Dominios"]
    end

    subgraph BloqueDatos["3. Backend de Datos y Auth (Supabase)"]
        SupaAuth["Supabase Auth (Email/Pass + futuro Google OAuth)"]
        PG["PostgreSQL con RLS (profiles, courses, topics, presets)"]
    end

    subgraph Bloque3["4. Motor Matemático Puro (Solo TypeScript)"]
        Parser["Lector seguro de funciones (mathjs)"]
        Exacto["Fracciones exactas (fraction.js)"]
        AlgosMN["Algoritmos de Métodos Numéricos"]
        AlgosIO["Algoritmos de Investigación de Operaciones"]
    end

    subgraph Bloque4["5. Visualización de Resultados (Islas React)"]
        Tablas["Tablas de iteraciones y tableros Simplex"]
        Graficas["Gráficas 2D/3D (Mafs / Plotly)"]
        Player["Controles Paso a Paso (Anterior / Siguiente)"]
    end

    AuthUI --> SupaAuth
    AdminGuard --> SupaAuth
    AdminGuard --> AdminUI
    AdminUI -->|"Crea/edita cursos y temas"| PG
    Home -->|"Lee cursos publicados"| PG
    Tema -->|"Lee teoría y ejemplos"| PG
    Tema -->|"Envía datos del ejercicio"| Parser
    Parser --> AlgosMN
    Parser --> AlgosIO
    Exacto --> AlgosIO
    AlgosMN -->|"Pasos en JSON"| Tablas
    AlgosMN -->|"Puntos y curvas"| Graficas
    AlgosIO -->|"Tableros y región"| Tablas
    AlgosIO -->|"Vértices y rectas"| Graficas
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
│   │   ├── index.astro                  # Página de inicio (catálogo de cursos para estudiantes)
│   │   ├── login.astro                  # Inicio de sesión universitario (email/pass + futuro Google)
│   │   ├── register.astro               # Registro validando dominio universitario
│   │   ├── cursos/
│   │   │   └── [curso]/
│   │   │       ├── index.astro          # Lista de unidades y temas de un curso
│   │   │       └── [tema].astro         # Página de un tema (Teoría + Isla de Laboratorio)
│   │   └── admin/                       # Panel oculto (solo por enlace directo, protegido)
│   │       ├── index.astro              # Dashboard de cursos
│   │       └── cursos/                  # Crear/editar cursos, unidades, temas y ejemplos
│   ├── middleware.ts                    # Protección de sesión y verificación estricta de role = admin
│   ├── lib/
│   │   ├── supabase.ts                  # Cliente de Supabase (navegador y servidor)
│   │   └── universityAuth.ts            # Validación de dominios universitarios permitidos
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

## 4. Cómo agregar un curso nuevo (desde `/admin` y sin romper nada)

Gracias a la combinación de **Supabase** + **Islas de React**, existen dos casos:

1. **Curso nuevo con teoría y ejercicios (0 código):**
   - El administrador entra por enlace directo a `/admin` (invisible en la interfaz de estudiantes).
   - Crea el curso, sus unidades y sus temas escribiendo la teoría en Markdown + LaTeX (KaTeX) y los ejemplos precargados. Al publicarlo, aparece al instante en el catálogo de estudiantes.
2. **Tema con calculadora/laboratorio interactivo nuevo:**
   - Se programa el algoritmo puro en `src/engine/<modulo>/` devolviendo `SolverResult`.
   - Se crea su componente visual en `src/components/labs/` y se registra con un identificador (ej. `biseccion`, `simplex`, `hungaro`).
   - En `/admin`, al crear o editar cualquier tema, el administrador simplemente elige ese identificador en el selector **"Laboratorio asociado"**.

### Modelo Inicial de Base de Datos (PostgreSQL en Supabase)

| Tabla | Qué guarda | Acceso (RLS) |
| :--- | :--- | :--- |
| `profiles` | `id`, `email`, `full_name`, `university_domain`, `role` (`student` o `admin`) | Cada usuario lee su perfil; solo `admin` cambia roles |
| `allowed_domains` | Dominios universitarios permitidos (ej. `unsa.edu.pe`, `*.edu.pe`, `*.edu`) | Lectura en validación; escritura solo `admin` |
| `courses` | `id`, `slug`, `title`, `code`, `semester`, `description`, `published` | Lectura estudiantes (si `published`); escritura solo `admin` |
| `units` | `id`, `course_id`, `order_index`, `title` | Lectura estudiantes; escritura solo `admin` |
| `topics` | `id`, `unit_id`, `slug`, `title`, `theory_markdown`, `lab_key`, `order_index` | Lectura estudiantes; escritura solo `admin` |
| `topic_presets` | Ejemplos precargados en JSON (`label`, `difficulty`, `input_json`) por tema | Lectura estudiantes; escritura solo `admin` |
| `user_progress` | Progreso de temas completados por estudiante (`user_id`, `topic_id`) | Cada estudiante lee/escribe solo el suyo |

### Seguridad de `/admin` y correos universitarios
- **Enlace oculto + bloqueo real:** `/admin` no aparece en ningún botón ni menú de la interfaz de estudiantes, **pero además** `src/middleware.ts` verifica en servidor que el usuario esté autenticado y tenga `role === 'admin'`, y PostgreSQL (**Row Level Security**) rechaza cualquier intento de escritura desde una cuenta `student`.
- **Solo estudiantes universitarios:** el registro valida el dominio del correo en servidor (no solo en el navegador) y exige confirmación por correo para evitar correos falsos. Cuando se active **Google OAuth**, se aplicará exactamente la misma validación de dominio.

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

Para no complicar el proyecto desde el inicio, estas piezas están previstas pero se dejan para fases posteriores al MVP:

- **Login con Google (OAuth):** se activará en Fase 2 directamente desde la configuración de Supabase Auth (sin rehacer las pantallas ni la tabla de perfiles), manteniendo el filtro de dominio universitario.
- **Backend en Python (FastAPI / SymPy):** solo se añadirá si en el futuro aparece algún cálculo simbólico muy pesado que TypeScript no pueda resolver cómodamente en el navegador.
- **Web Workers:** solo se activarán para los algoritmos que realmente puedan tardar (por ejemplo, matrices muy grandes o integrales 2D pesadas).
