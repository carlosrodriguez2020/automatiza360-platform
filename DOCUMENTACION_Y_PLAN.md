# Automatiza360 — Documentación y plan de aprendizaje (v2)

## 1. Análisis del documento (`proyecto_final_prompt.txt`)

**Qué es:** un brief para construir una landing page de conversión para "Automatiza360" (automatizaciones e IA para pymes, agencias, consultores e infoproductores).

**Objetivo de negocio:** que el visitante *reserve una llamada estratégica gratuita* (oferta: diagnóstico gratuito de automatización).

**Stack exigido:** React + Vite, componentes por sección, estilos fáciles de editar.

**Secciones obligatorias (14):** Hero (titular, subtítulo, CTA "Reserva una llamada", CTA "Ver cómo funciona", visual tipo dashboard) · Métricas · Problemas · Beneficios · Cómo funciona (3 pasos) · Casos de uso · Testimonios · FAQ · CTA final · Footer.

**Calidad exigida:** estética SaaS premium, responsive real, jerarquía visual, transiciones suaves, copy orientado a resultados, funcionar con `npm run dev`.

**Lo que el brief no cubre:** todo el backend y las pruebas. Lo añadimos como proyecto de práctica (sección 2).

## 2. Qué vamos a construir (alcance ampliado)

La landing es el producto; alrededor construimos un sistema pequeño pero realista para practicar cada tipo de prueba:

| Pieza | Tecnología | Rol |
|---|---|---|
| `frontend` | React + Vite | La landing y el formulario "Reserva una llamada" |
| `backend` | Node + Express | API de leads: `POST/GET /api/leads`, validación |
| `db` | PostgreSQL (SQL) | Guarda leads y su puntuación |
| `scoring-service` | Java + Spring Boot | Microservicio que clasifica un lead (frío/templado/caliente) con reglas simples. El backend Node lo llama por HTTP |
| `mfe-angular` (opcional) | Angular + Module Federation | Un widget (p. ej. FAQ o calendario) cargado dentro de la landing |

**Flujo:** formulario → `POST /api/leads` (Node) → valida → llama a `scoring-service` (Java) → guarda en PostgreSQL → responde 201 con la clasificación.

### Estructura de carpeta única

```
FinalProject/
├── docker-compose.yml            # levanta todo con un comando
├── .env.example
├── frontend/                     # React + Vite
│   └── src/ components/{sections,ui} · data/ · styles/ · api/
├── backend/                      # Node + Express
│   └── src/ routes/ · validators/ · services/ · db/
├── scoring-service/              # Java + Spring Boot (Maven)
├── mfe-angular/                  # (fase final, opcional)
├── db/init.sql                   # esquema y datos de prueba
└── tests/
    ├── karate/                   # API tests automatizados (Java)
    ├── postman/                  # colección + entornos, ejecutada con Newman
    ├── jmeter/                   # planes de carga (.jmx)
    └── sql/                      # consultas de verificación de datos
```

### Docker
- Un `Dockerfile` por servicio y un `docker-compose.yml` en la raíz.
- Comando único: `docker compose up --build`.
- Puertos previstos: frontend 5173, backend 3000, scoring 8080, postgres 5432.
- Para desarrollar el frontend/backend se puede usar `npm run dev` fuera de Docker y dejar solo la BD y Java dentro.

## 3. Mapa de pruebas (qué se prueba con qué)

| Nivel | Herramienta | Qué verifica |
|---|---|---|
| Unitarias front | Vitest + React Testing Library | Componentes, FAQ, validación del formulario |
| Unitarias/integración back | Vitest/Jest + Supertest | Rutas y validador de leads |
| Unitarias Java | JUnit 5 | Reglas de puntuación del scoring |
| API automatizada | **Karate** | Contratos y flujos de `backend` y `scoring-service` |
| API manual → CI | **Postman + Newman** | Colección ejecutada por línea de comandos y en Docker |
| Datos | **SQL** (consultas) | Que el lead quedó guardado y con los valores correctos |
| Rendimiento | **JMeter** | Carga sobre `POST /api/leads`, tiempos y errores |
| E2E (opcional) | Playwright | Rellenar el formulario en el navegador |

## 4. Plan por fases

Cada fase: **concepto → lo construimos juntos → ejercicio tuyo → test**. No se avanza sin entender la anterior.

### Fase 0 — Entorno (1 sesión)
Node LTS, Git, VS Code, Docker Desktop, JDK 17+, Maven. Comprobar versiones. Crear la estructura de carpetas y un `docker-compose.yml` mínimo con PostgreSQL.

### Fase 1 — Frontend base (2–3 sesiones)
JSX, componentes, props, `.map()`. `Button`, `Container`, `SectionTitle`, Hero. CSS con variables. *Ejercicio:* cambiar la paleta solo desde `variables.css`.

### Fase 2 — Resto de la landing y responsive (3–4 sesiones)
Todas las secciones, FAQ con `useState`, Flexbox/Grid, mobile-first. *Ejercicio:* añadir un caso de uso solo editando `data/`.

### Fase 3 — Tests de frontend (2 sesiones)
Vitest + Testing Library. Hero, FAQ, formulario con errores.

### Fase 4 — Backend Node + SQL (3 sesiones)
Express, rutas, códigos HTTP, validación. PostgreSQL en Docker, `init.sql`, consultas SQL (`INSERT`, `SELECT`, `WHERE`, `JOIN`, índices). Probar con Postman.

### Fase 5 — Tests de backend (2 sesiones)
Supertest: 201 con lead válido, 400 con email inválido o campos vacíos. Verificar en la BD con consultas SQL.

### Fase 6 — Conectar front y back (1–2 sesiones)
`fetch`, estados de carga/éxito/error, mocks en tests. Todo levantado con `docker compose up`.

### Fase 7 — Postman + Newman (2 sesiones)
Colección con variables de entorno, tests en JavaScript dentro de Postman (`pm.test`), ejecución con `newman run` y reporte HTML. Newman dentro de Docker.

### Fase 8 — Microservicio Java (3 sesiones)
Spring Boot, endpoint `POST /score`, reglas (p. ej. tamaño de empresa, mensaje, urgencia), JUnit 5. Dockerfile. El backend Node lo consume.

### Fase 9 — Karate (3 sesiones)
Sintaxis Gherkin de Karate, `match`, JSON, escenarios de `backend` y `scoring-service`, datos parametrizados, reportes. Casos negativos y de contrato.

### Fase 10 — JMeter (2 sesiones)
Thread group, HTTP sampler, CSV de datos, assertions, listeners, ejecución en modo no-GUI (`jmeter -n`), lectura de percentiles y throughput. Prueba de carga, y de estrés si da tiempo.

### Fase 11 — Pulido (1 sesión)
`.env`, `.gitignore`, README con comandos, script que ejecute toda la batería (Karate + Newman + JMeter) con Docker.

### Fase 12 — Microfrontend Angular (opcional, 3–4 sesiones)
Un widget Angular expuesto con Module Federation y cargado en el shell React. *Aviso honesto:* es la pieza más compleja (versiones, configuración de federación, estilos compartidos). Lo dejamos para el final y lo hacemos solo si todo lo anterior está sólido. Alternativa más simple: servir el widget Angular como Web Component.

## 5. Orden recomendado y esfuerzo
Fases 0–3 (frontend) → 4–6 (backend + SQL) → 7 (Newman) → 8–9 (Java + Karate) → 10 (JMeter) → 11 → 12.
Estimación: unas 30–35 sesiones. Es mucho, así que cada fase deja algo funcionando y probado.

## 6. Cómo trabajaremos
- Yo escribo y explico el código de cada fase; tú haces el ejercicio antes de avanzar.
- Al cerrar cada fase se ejecutan sus tests y se confirma que todo sigue verde.
- Si algo no queda claro, lo repetimos con otro ejemplo.

## 7. Decisiones tomadas / pendientes
- Tomadas: monorepo único, Docker Compose, Node para el backend, PostgreSQL, Java + Karate, Postman + Newman, JMeter, Angular como último paso opcional.
- Pendientes (opciones por defecto): JavaScript sobre TypeScript · CSS plano sobre Tailwind · Maven sobre Gradle.
