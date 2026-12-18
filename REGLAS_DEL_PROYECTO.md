# Automatiza360 — Reglas y contexto del proyecto (para recordar)

> Documento de referencia. Si hay dudas sobre el rumbo del proyecto, se consulta primero este archivo.
> Detalle del plan por fases: [DOCUMENTACION_Y_PLAN.md](DOCUMENTACION_Y_PLAN.md). Brief original: [proyecto_final_prompt.txt](proyecto_final_prompt.txt).

## Objetivo
Que el usuario **aprenda a programar y testear backend y frontend**, construyendo paso a paso una aplicación real. Se explica cada concepto antes de usarlo y el usuario hace ejercicios.

## Reglas obligatorias

1. **Se usa Docker.** Todo el proyecto debe poder levantarse con Docker (`docker compose up --build`). Una sola carpeta (monorepo) con todos los servicios.
2. **Primero se genera la aplicación que indica el documento TXT** (landing page de Automatiza360, React + Vite, 14 secciones, objetivo: conseguir que reserven una llamada estratégica gratuita).
3. **La arquitectura debe permitir tecnologías diferentes.** Cada servicio es independiente (su propia carpeta, su propio Dockerfile, comunicación por HTTP/API), de modo que se pueda agregar uno en cualquier lenguaje sin tocar los demás.
4. **Una vez desarrollada la aplicación**, se agregan **microservicios en distintos lenguajes: Node/JS y Java**. Claude ayuda a construirlos.
5. **Después se agregan servicios adicionales** a la arquitectura, elegidos por Claude (con justificación de por qué aportan aprendizaje).

## Orden de trabajo

```
Etapa 1  Aplicación base (según el TXT)      -> frontend React + backend Node + BD, todo en Docker
Etapa 2  Microservicios en Node/JS y Java    -> uno o más de cada lenguaje
Etapa 3  Servicios adicionales (decide Claude)
Etapa 4  Pruebas y calidad en todo el camino
```

No se pasa a la etapa siguiente sin que la anterior funcione y tenga tests.

## Herramientas ya acordadas

- Backend: Node + Express · Base de datos: PostgreSQL (SQL)
- Microservicio Java: Spring Boot + JUnit
- Tests: Vitest / React Testing Library / Supertest · **Karate** (APIs) · **Postman + Newman** · **JMeter** (carga) · SQL para verificar datos · Playwright (opcional)
- Microfrontend con **Angular**: opcional, solo "si no es muy complicado" y al final.

## Propuesta de servicios adicionales (Etapa 3, decide Claude; se puede ajustar)

| Servicio | Tecnología sugerida | Por qué aporta |
|---|---|---|
| API Gateway / reverse proxy | Nginx | Un solo punto de entrada, enrutado entre servicios |
| Cache | Redis | Cache y limitación de peticiones (rate limiting) |
| Cola de mensajes | RabbitMQ | Comunicación asíncrona: avisar de un lead nuevo sin bloquear la respuesta |
| Servicio de notificaciones | Node (consumidor de la cola) | Envía emails de confirmación (simulados, p. ej. con MailHog) |
| Servicio de scoring de leads | Java Spring Boot | Clasifica leads (ya previsto en Etapa 2) |
| Observabilidad | Prometheus + Grafana | Métricas y dashboards, útil junto a las pruebas de JMeter |
| CI | GitHub Actions | Ejecutar todos los tests automáticamente |
| Microfrontend | Angular | Opcional, al final |

## Cómo se trabaja

- Claude explica, escribe el código y lo comenta; el usuario hace un ejercicio por fase.
- Cada fase termina con tests en verde.
- Antes de cada cambio grande, Claude lista qué archivos va a crear o modificar.
- Al terminar cada etapa se indica cómo levantarla y probarla en local.

## Decisiones pendientes (con valor por defecto)
- JavaScript (no TypeScript por ahora) · CSS plano (no Tailwind) · Maven (no Gradle).
