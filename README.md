# Portafolio · Víctor Fernández

Mi portafolio profesional como desarrollador Full Stack. El frontend está hecho con **React + Vite** y los datos se sirven desde una pequeña arquitectura de **microservicios en Node.js / Express** detrás de un **API Gateway**.

## Arquitectura

```
                 ┌──────────────────────┐
   Navegador ──► │  Frontend (React)    │  :5173 (dev) / :8080 (Docker)
                 └──────────┬───────────┘
                            │  /api/*
                 ┌──────────▼───────────┐
                 │     API Gateway      │  :4000
                 │ helmet · cors · rate │
                 └──┬───────┬────────┬──┘
                    │       │        │
        ┌───────────▼┐ ┌────▼─────┐ ┌▼──────────────┐
        │  profile   │ │ projects │ │   contact     │
        │  :4001     │ │  :4002   │ │   :4003       │
        └────────────┘ └──────────┘ └───────────────┘
```

| Servicio           | Puerto | Responsabilidad                                         |
| ------------------ | ------ | ------------------------------------------------------- |
| `gateway`          | 4000   | Punto de entrada único, seguridad, límites y enrutamiento |
| `profile-service`  | 4001   | Perfil, experiencia, formación, habilidades             |
| `projects-service` | 4002   | Listado y detalle de proyectos                          |
| `contact-service`  | 4003   | Recibe y valida los mensajes del formulario             |

Cada servicio es independiente: tiene su propio `package.json`, su `Dockerfile` y puede desplegarse por separado.

## Endpoints

```
GET  /api/health                 Estado de todos los servicios
GET  /api/profile                Perfil completo
GET  /api/profile/:seccion       about | experience | education | skills | certifications
GET  /api/projects               Lista de proyectos (?tech=react para filtrar)
GET  /api/projects/:id           Detalle de un proyecto
POST /api/contact                Enviar mensaje { name, email, subject?, message }
GET  /api/contact/messages       Ver mensajes (requiere cabecera x-admin-key)
```

## Correr en local

Requisitos: Node.js 20 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:5173

## Correr con Docker

```bash
docker compose up --build
```

Abre http://localhost:8080

## Despliegue en Render

El archivo `render.yaml` define los 5 servicios. En Render: **New → Blueprint**, seleccionar este repositorio y aplicar.

| Servicio                | Tipo         |
| ----------------------- | ------------ |
| `vf-portafolio`         | Static site  |
| `vf-portafolio-gateway` | Web service  |
| `vf-profile-service`    | Web service  |
| `vf-projects-service`   | Web service  |
| `vf-contact-service`    | Web service  |

## Estructura

```
├── frontend/                 React + Vite
│   └── src/
│       ├── components/       Secciones de la página
│       ├── hooks/            useFetch
│       ├── services/         Cliente de la API
│       └── styles/
├── gateway/                  API Gateway (Express + http-proxy-middleware)
├── services/
│   ├── profile-service/
│   ├── projects-service/
│   └── contact-service/
└── docker-compose.yml
```

## Editar el contenido

- Datos personales, experiencia y habilidades: `services/profile-service/src/data/profile.json`
- Proyectos: `services/projects-service/src/data/projects.json`
