# SysMath — Plataforma Web Interactiva para Ingeniería de Sistemas

> **Aprende viendo cada paso, no solo el resultado final.**  
> Plataforma web educativa orientada a cursos cuantitativos de la carrera de **Ingeniería de Sistemas** (UNSA), comenzando con **Métodos Numéricos** e **Investigación de Operaciones** y preparada para sumar más asignaturas.

[![Estado](https://img.shields.io/badge/Estado-Fase%200%20%7C%20Preparaci%C3%B3n-blue?style=flat-square)](./docs/PREPARACION_Y_REQUERIMIENTOS.md)
[![Stack](https://img.shields.io/badge/Stack-Astro%20%7C%20React%20%7C%20TypeScript%20%7C%20Supabase-0f172a?style=flat-square)](#tecnologías-del-proyecto)
[![Arquitectura](https://img.shields.io/badge/Docs-Arquitectura-7c3aed?style=flat-square)](./docs/ARQUITECTURA.md)

---

## Tabla de Contenidos

- [Propósito del Proyecto](#propósito-del-proyecto)
- [Cursos y Contenidos](#cursos-y-contenidos)
- [Especificaciones Principales](#especificaciones-principales)
- [Resumen de Arquitectura](#resumen-de-arquitectura)
- [Tecnologías del Proyecto](#tecnologías-del-proyecto)
- [Documentación del Proyecto](#documentación-del-proyecto)
- [Roadmap por Fases](#roadmap-por-fases)
- [Instalación y Desarrollo Local](#instalación-y-desarrollo-local)
- [Flujo de Trabajo en Equipo](#flujo-de-trabajo-en-equipo)
- [Bibliografía Base](#bibliografía-base)

---

## Propósito del Proyecto

En cursos como **Métodos Numéricos** e **Investigación de Operaciones**, el estudiante suele quedarse con dos opciones incompletas: apuntes estáticos donde no se ve cómo evoluciona un método, o calculadoras online que solo escupen una respuesta final sin mostrar el procedimiento ni explicar por qué falla un caso.

Esta plataforma busca resolver eso combinando tres cosas en un mismo lugar:

1. **Teoría clara e interactiva:** explicaciones organizadas según el sílabo, con fórmulas bien renderizadas y ejemplos manipulables.
2. **Laboratorios paso a paso:** resolución detallada de cada iteración (tablas de error, tableros Simplex con fracciones exactas, tablas de transporte) junto con gráficas interactivas.
3. **Práctica y diagnóstico de casos especiales:** detección automática de divergencia, soluciones infactibles, no acotadas, degeneradas o múltiples, explicando qué significa cada caso.

Aunque el repositorio nace con los sílabos de **Métodos Numéricos** e **Investigación de Operaciones**, el sistema está estructurado por módulos para agregar luego otros cursos de la carrera (Álgebra Lineal, Cálculo en Varias Variables, Matemática Discreta, Estadística, Algoritmos, etc.).

---

## Cursos y Contenidos

### 1. Métodos Numéricos (`1703244` — VI Semestre)

| Unidad | Capítulo | Temas y Algoritmos | Estado |
| :---: | :--- | :--- | :---: |
| **I** | Teoría de Errores | Aproximación, exactitud y precisión, error absoluto/relativo, redondeo, Serie de Taylor y truncamiento | Planeado |
| **II** | Ecuaciones No Lineales | Método gráfico, separación de raíces, **Bisección**, **Falsa Posición**, **Punto Fijo**, **Newton-Raphson**, **Secante**, raíces de polinomios | Planeado |
| **II** | Ecuaciones Algebraicas | **Eliminación de Gauss**, **Gauss-Jordan**, **Descomposición LU**, inversión de matrices y **Gauss-Seidel** | Planeado |
| **III** | Ajuste de Curvas e Interpolación | Regresión por **Mínimos Cuadrados**, diferencias finitas y divididas (Newton), **Lagrange**, **Splines** y **Fourier** | Planeado |
| **IV** | Integración y Derivación Numérica | **Regla Trapezoidal**, **Simpson 1/3 y 3/8**, integración 2D, derivación de polinomios y derivadas de orden superior | Planeado |
| **V** | Ecuaciones Diferenciales (EDO) | Aplicaciones en ingeniería, **Euler**, **Euler Modificado (Heun)** y **Runge-Kutta (RK2 / RK4)** | Planeado |

### 2. Investigación de Operaciones (`1703138` — V Semestre)

| Unidad | Área | Temas y Algoritmos | Estado |
| :---: | :--- | :--- | :---: |
| **I** | IO y Programación Lineal | Modelación matemática, formas canónica, estándar y mixta, **Método Gráfico 2D** y casos especiales | Planeado |
| **II** | Método Simplex | Método algebraico, **Simplex** paso a paso, minimización, variables artificiales, **Método de las Dos Fases** y casos especiales (infactible, no acotada, múltiple, degenerada) | Planeado |
| **III** | Dualidad y Sensibilidad | Formulación **Primal ↔ Dual**, interpretación económica (precios sombra), **Dual-Simplex** y análisis de sensibilidad (FO, RHS, holguras, costos reducidos) | Planeado |
| **IV** | Transporte y Asignación | Solución inicial (**Esquina Noroeste**, **Costo Mínimo**, **Vogel**, **Russell**), optimización (**MODI / Stepping-Stone**), casos desbalanceados/rutas prohibidas/transbordo y **Método Húngaro** | Planeado |

### 3. Cursos Futuros
Álgebra Lineal, Cálculo en Varias Variables, Matemática Discreta, Probabilidad y Estadística, Estructuras de Datos y Algoritmos.

---

## Especificaciones Principales

- **Acceso exclusivo para estudiantes universitarios:** login y registro inicial con correo y contraseña validando dominio institucional universitario (con inicio de sesión con Google planeado para la siguiente fase).
- **Dos roles (`Estudiante` y `Administrador`):** la interfaz principal está dedicada 100% a estudiantes; el panel `/admin` (accesible solo por enlace directo y protegido en servidor/BD) permite añadir y gestionar nuevos cursos, unidades, temas y ejemplos precargados.
- **Lecciones + Laboratorios integrados:** cada tema combina explicación teórica, ejemplos precargados y un laboratorio/calculadora interactivo paso a paso.
- **Resolución paso a paso verificable:** tablas completas de iteraciones, tableros Simplex con opción de **fracciones exactas** (evitando errores de decimales en JS) y gráficas sincronizadas.
- **Detección de casos especiales:** mensajes claros cuando un método no converge, tiene derivada cero, matriz singular, región infactible o solución no acotada.
- **Evaluación segura y pruebas automáticas:** las fórmulas se procesan con un parser matemático seguro (nunca `eval()`) y cada algoritmo se valida con pruebas unitarias frente a ejercicios resueltos de los libros base.

> Ver el listado completo de Requisitos Funcionales, No Funcionales e Historias de Usuario en [`docs/PREPARACION_Y_REQUERIMIENTOS.md`](./docs/PREPARACION_Y_REQUERIMIENTOS.md).

---

## Resumen de Arquitectura

El proyecto usa una arquitectura **Frontend-First modular** que separa por completo el **motor matemático** de la **interfaz visual**:

```mermaid
flowchart LR
    Supa["Supabase (Auth Universitaria + PostgreSQL + Panel /admin)"] --> UI["Pantallas y Laboratorios (Astro + Islas React)"]
    UI --> Engine["Motor Matemático Puro (TypeScript + mathjs + fraction.js)"]
    Engine -->|"Pasos estructurados (JSON)"| Viz["Tablas paso a paso y Gráficas (KaTeX + Mafs + Plotly)"]
```

- **Por qué así:** permite desplegar la web gratis, responder al instante en el navegador y **dividir el trabajo en paralelo** entre compañeros (uno puede construir algoritmos y tests mientras el otro construye pantallas y gráficas).
- **Detalle completo (diagrama por capas, flujo de datos, estructura de carpetas y guía de división de trabajo):** consultar [`docs/ARQUITECTURA.md`](./docs/ARQUITECTURA.md).

---

## Tecnologías del Proyecto

### Núcleo indispensable (MVP)

| Tecnología | Para qué se usa | Dónde se usa |
| :--- | :--- | :--- |
| **Astro + Islas de React** | Astro genera páginas de teoría ultraligeras y rutas dinámicas (`/cursos/[curso]/[tema]`); React corre solo dentro de las calculadoras/laboratorios interactivos. | Estructura (`src/pages/`), teoría (`src/content/`) y laboratorios (`src/components/`). |
| **TypeScript** | JavaScript con tipos estrictos para evitar errores de datos entre el motor matemático y las pantallas. | Todo el proyecto. |
| **Tailwind CSS** | Estilos rápidos y diseño adaptable a celular y computadora. | Componentes visuales (`src/components/`). |
| **MDX + KaTeX** | Escribir la teoría de los cursos en texto sencillo y mostrar fórmulas matemáticas limpias tipo LaTeX. | Lecciones (`src/content/`) y resultados matemáticos. |
| **`mathjs`** | Leer y evaluar de forma segura las funciones que escribe el estudiante (ej. `x^3 - cos(x)`). | Motor de Métodos Numéricos (`src/engine/`). |
| **`fraction.js`** | Hacer cálculos con **fracciones exactas** (`3/5`, `7/2`) sin errores de decimales. | Motor de Simplex, Dual-Simplex y Gauss-Jordan (`src/engine/`). |
| **Mafs** | Dibujar gráficas 2D interactivas en React (curvas, intervalos de Bisección, región factible de PL). | Visualizadores 2D (`src/components/visualizers/`). |
| **Vitest** | Ejecutar pruebas automáticas para verificar que los algoritmos den el resultado exacto de los libros. | Pruebas del motor (`tests/engine/`). |
| **Supabase (Auth + PostgreSQL)** | Login/registro universitario (correo+contraseña y luego Google OAuth), roles (`student`/`admin`), cursos dinámicos y progreso. | Autenticación (`src/lib/`, `src/middleware.ts`) y panel `/admin`. |
| **Vercel** | Publicar la página web en internet gratis y actualizarla automáticamente con cada push. | Despliegue en producción. |

### Herramientas complementarias (se agregan según necesidad)

| Tecnología | Para qué se usa | Cuándo entra |
| :--- | :--- | :--- |
| **MathLive** | Teclado/editor visual para que el usuario escriba fórmulas sin memorizar sintaxis rara. | Al pulir los formularios de Métodos Numéricos. |
| **Plotly.js** | Gráficas científicas más avanzadas (convergencia del error, superficies 3D). | Al llegar a temas de interpolación, integración 2D o 3D. |
| **shadcn/ui** | Componentes visuales listos (tabs, botones, modales, tablas) sobre Tailwind. | Para acelerar el diseño de pantallas. |

---

## Documentación del Proyecto

- [`docs/ARQUITECTURA.md`](./docs/ARQUITECTURA.md) — Explicación completa de cómo está armado el sistema, estructura de carpetas, contrato de datos y cómo dividirse el trabajo en equipo.
- [`docs/PREPARACION_Y_REQUERIMIENTOS.md`](./docs/PREPARACION_Y_REQUERIMIENTOS.md) — Metodología de desarrollo (Fase 0 + Scrumban), Requisitos Funcionales (RF), No Funcionales (RNF), Historias de Usuario y checklist previo a programar.

---

## Roadmap por Fases

- [ ] **Fase 0 — Preparación (Actual):** Cerrar stack, requisitos del MVP, bocetos de pantallas y división de tareas.
- [ ] **Fase 1 — MVP Funcional (Sprints 1–2):** Base del proyecto + catálogo de cursos + **4 laboratorios piloto completos**:
  - *Métodos Numéricos:* Bisección y Newton-Raphson.
  - *Investigación de Operaciones:* Método Gráfico 2D y Método Simplex paso a paso.
- [ ] **Fase 2 — Cursos Base Completos (Sprints 3–6):** Completar las unidades restantes de Métodos Numéricos e Investigación de Operaciones.
- [ ] **Fase 3 — Mejoras de Estudio:** Ejercicios con autocalificación, exportación de tablas (LaTeX/CSV/PDF) y buscador global.
- [ ] **Fase 4 — Nuevos Cursos:** Agregar nuevas materias de Ingeniería de Sistemas sobre la misma base.

---

## Instalación y Desarrollo Local

> El repositorio está actualmente en **Fase 0 (Preparación)**. Estos comandos quedarán activos al inicializar el proyecto en el Sprint 1.

```bash
# 1. Clonar el repositorio
git clone https://github.com/mramirezcc/MetodosNumericos.git
cd MetodosNumericos

# 2. Instalar dependencias
npm install

# 3. Ejecutar en modo desarrollo
npm run dev

# 4. Correr pruebas del motor matemático
npm test
```

---

## Flujo de Trabajo en Equipo

- **Ramas:** `main` (versión estable) y ramas de trabajo por funcionalidad (`feat/biseccion`, `feat/simplex-ui`, `docs/arquitectura`).
- **Commits claros:** `feat(simplex): agregar cálculo de pivote con fracciones exactas`, `fix(biseccion): validar signo en extremos`.
- **Revisión:** cada algoritmo nuevo debe incluir pruebas unitarias antes de unirse a `main`.

---

## Bibliografía Base

- Chapra, S. C., & Canale, R. P. (2015). *Métodos Numéricos para Ingenieros*. McGraw-Hill.
- Burden, R. L., & Faires, J. D. (2011). *Análisis Numérico*. Cengage Learning.
- Taha, H. A. (2012). *Investigación de Operaciones* (9.ª ed.). Prentice Hall.
- Hillier, F., & Lieberman, G. (2010). *Introducción a la Investigación de Operaciones*. McGraw-Hill.
- Winston, W. L. (2012). *Investigación de Operaciones: Aplicaciones y Algoritmos*. International Thomson.
