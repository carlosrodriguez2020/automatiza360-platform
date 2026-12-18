# Automatiza360 Platform

Landing page + API + microservicios (Node, Java) con tests automatizados (Vitest, Karate, Newman, JMeter) y CI con GitHub Actions. Todo con Docker.

Proyecto de práctica para aprender a desarrollar y testear backend y frontend. Automatiza360 es una empresa ficticia de automatización e IA para pymes; el objetivo de la landing es conseguir que el visitante reserve una llamada estratégica gratuita.

## Estado actual

| Pieza | Estado |
|---|---|
| Landing (React + Vite) | Hecha (14 secciones) |
| Base de datos (PostgreSQL en Docker) | Hecha (tabla `leads`) |
| Tests de frontend (Vitest) | Pendiente |
| Backend API (Node + Express) | Pendiente |
| Microservicio de scoring (Java) | Pendiente |
| Tests de API (Karate, Postman/Newman), carga (JMeter) | Pendiente |
| CI (GitHub Actions) | Pendiente |

Plan completo por fases: [DOCUMENTACION_Y_PLAN.md](DOCUMENTACION_Y_PLAN.md) · Reglas del proyecto: [REGLAS_DEL_PROYECTO.md](REGLAS_DEL_PROYECTO.md)

## Requisitos

- [Node.js](https://nodejs.org) 22 o superior
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (debe estar abierto y en estado "Engine running")
- Git
- Más adelante: JDK 17 y Maven (microservicio Java)

## Cómo levantar el proyecto

```bash
# 1. Variables de entorno (el .env no se sube a Git)
cp .env.example .env          # en Windows PowerShell: Copy-Item .env.example .env
# edita .env y pon tus propios valores

# 2. Base de datos
docker compose up -d db

# 3. Frontend
cd frontend
npm install
npm run dev                   # http://localhost:5173
```

> El formulario de "Reserva una llamada" valida los datos, pero mostrará un error al enviar hasta que exista el backend (Fase 4).

### Comandos útiles

```bash
docker compose down           # apaga la base de datos (conserva los datos)
docker compose down -v        # apaga y BORRA los datos
docker compose exec db psql -U <DB_USER> -d <DB_NAME> -c "\d leads"   # ver la tabla

cd frontend
npm run build                 # build de producción
npm run lint                  # linter
```

## Estructura

```
.
├── docker-compose.yml        # servicios (hoy: solo PostgreSQL)
├── .env.example              # plantilla de variables de entorno
├── db/init.sql               # esquema inicial de la base de datos
├── frontend/                 # landing en React + Vite
├── backend/                  # API Node + Express (pendiente)
├── scoring-service/          # microservicio Java (pendiente)
└── tests/                    # karate · postman · jmeter · sql (pendiente)
```

## Contenido de ejemplo

Las métricas y los testimonios de la landing son **textos de ejemplo**, no datos reales. Están en `frontend/src/data/content.js`.
