# 🎬 PLATAFORMA DE CLIPPING CON GEMINI AI
## Análisis Inteligente de Videos para Encontrar Clips Virales

```
┌─────────────────────────────────────────────────────────────────┐
│                     FLUJO DE LA APLICACIÓN                       │
└─────────────────────────────────────────────────────────────────┘

1️⃣  CREAR CAMPAÑA
    └─> Usuario define nombre y requisitos
        └─> Se guarda en MongoDB

2️⃣  SUBIR VIDEO MP4
    └─> Video se guarda en carpeta "uploads/"
        └─> Se extrae metadata (duración, tamaño)
            └─> Estado: "uploaded"

3️⃣  ANALIZAR CON GEMINI AI
    └─> Video se envía a Gemini (base64)
        └─> Gemini identifica clips virales
            └─> Devuelve: título, descripción, razón, probabilidad, timestamps
                └─> Se crean registros de Clips en MongoDB
                    └─> Estado: "analyzed"

4️⃣  PROCESAR CLIPS (Automático)
    └─> Para cada clip identificado:
        └─> FFmpeg extrae el segmento del video
            └─> Se guarda en carpeta "output/"
                └─> Estado: "completed"

5️⃣  DESCARGAR CLIPS
    └─> Usuario descarga clips procesados
        └─> Listo para publicar en redes sociales! 🚀


┌─────────────────────────────────────────────────────────────────┐
│                    ARQUITECTURA DEL SISTEMA                      │
└─────────────────────────────────────────────────────────────────┘

┌──────────────┐         ┌──────────────┐         ┌──────────────┐
│   FRONTEND   │◄────────│   BACKEND    │◄────────│   MONGODB    │
│              │  HTTP   │              │  Store  │              │
│  React +     │  API    │  Node.js +   │  Data   │  Database    │
│  TypeScript  │         │  Express     │         │              │
│  + Vite      │         │  + TypeScript│         │  Campaigns   │
│  + Tailwind  │         │              │         │  Videos      │
│              │         │              │         │  Clips       │
└──────────────┘         └───────┬──────┘         └──────────────┘
                                 │
                    ┌────────────┼────────────┐
                    │            │            │
                    ▼            ▼            ▼
              ┌──────────┐ ┌──────────┐ ┌──────────┐
              │ GEMINI   │ │  FFMPEG  │ │  FILE    │
              │   AI     │ │  Video   │ │  SYSTEM  │
              │ Analysis │ │ Process  │ │  Storage │
              └──────────┘ └──────────┘ └──────────┘


┌─────────────────────────────────────────────────────────────────┐
│                    ESTRUCTURA DE ARCHIVOS                        │
└─────────────────────────────────────────────────────────────────┘

CLIPPING/
│
├── 📄 package.json                    # Configuración raíz
├── 📄 README.md                       # Documentación principal
├── 📄 START_HERE.md                   # 👈 EMPIEZA AQUÍ
├── 📄 CHECKLIST.md                    # Lista de verificación
├── 📄 INSTALL.md                      # Guía de instalación
├── 📄 API.md                          # Documentación API
├── 📄 GEMINI_EXAMPLE.md              # Ejemplos de Gemini
├── 📄 install.bat                     # Script de instalación
│
├── 📁 backend/                        # Servidor API
│   ├── 📄 package.json
│   ├── 📄 tsconfig.json
│   ├── 📄 .env                        # ⚙️ CONFIGURACIÓN AQUÍ
│   ├── 📄 .env.example
│   │
│   └── 📁 src/
│       ├── 📄 index.ts                # Punto de entrada
│       │
│       ├── 📁 models/                 # Esquemas MongoDB
│       │   ├── Campaign.ts            # Modelo Campaña
│       │   ├── Video.ts               # Modelo Video
│       │   └── Clip.ts                # Modelo Clip
│       │
│       ├── 📁 routes/                 # Rutas API
│       │   ├── campaign.routes.ts
│       │   ├── video.routes.ts
│       │   └── clip.routes.ts
│       │
│       ├── 📁 controllers/            # Lógica de negocio
│       │   ├── campaign.controller.ts
│       │   ├── video.controller.ts
│       │   └── clip.controller.ts
│       │
│       ├── 📁 services/               # Servicios externos
│       │   ├── gemini.service.ts      # 🤖 Integración Gemini AI
│       │   └── video.service.ts       # 🎬 Procesamiento FFmpeg
│       │
│       ├── 📁 middleware/
│       │   ├── upload.ts              # Subida de archivos
│       │   └── errorHandler.ts        # Manejo de errores
│       │
│       └── 📁 utils/
│           ├── fileSystem.ts          # Gestión de archivos
│           └── video.ts               # Utilidades de video
│
├── 📁 frontend/                       # Aplicación Web
│   ├── 📄 package.json
│   ├── 📄 tsconfig.json
│   ├── 📄 vite.config.ts
│   ├── 📄 tailwind.config.js
│   ├── 📄 index.html
│   │
│   └── 📁 src/
│       ├── 📄 main.tsx                # Punto de entrada
│       ├── 📄 App.tsx                 # Componente raíz
│       ├── 📄 index.css               # Estilos globales
│       │
│       ├── 📁 components/
│       │   └── Layout.tsx             # Layout principal
│       │
│       ├── 📁 pages/
│       │   ├── HomePage.tsx           # Página inicio
│       │   ├── CampaignsPage.tsx      # Lista campañas
│       │   ├── CreateCampaignPage.tsx # Crear campaña
│       │   └── CampaignDetailPage.tsx # Detalle + Subir video
│       │
│       └── 📁 services/
│           └── api.ts                 # Cliente API REST
│
├── 📁 uploads/                        # 📹 Videos subidos (auto)
└── 📁 output/                         # ✂️ Clips procesados (auto)


┌─────────────────────────────────────────────────────────────────┐
│                         MODELOS DE DATOS                         │
└─────────────────────────────────────────────────────────────────┘

📦 CAMPAIGN
├── _id: ObjectId
├── name: string                       # "Campaña Q4 2025"
├── requirements: string               # Requisitos de análisis
├── status: "draft" | "active" | "completed"
├── createdAt: Date
└── updatedAt: Date

📹 VIDEO
├── _id: ObjectId
├── campaignId: ObjectId               # Referencia a Campaign
├── fileName: string                   # "video.mp4"
├── filePath: string                   # "uploads/uuid.mp4"
├── fileSize: number                   # Bytes
├── duration: number                   # Segundos
├── status: "uploaded" | "analyzing" | "analyzed" | "processing" | "completed" | "error"
├── errorMessage?: string
├── createdAt: Date
└── updatedAt: Date

✂️ CLIP
├── _id: ObjectId
├── videoId: ObjectId                  # Referencia a Video
├── campaignId: ObjectId               # Referencia a Campaign
├── title: string                      # "Momento épico en vivo"
├── description: string                # Descripción breve
├── viralReason: string                # Por qué sería viral
├── viralityProbability: number        # 0-100
├── startTime: number                  # Segundos (inicio)
├── endTime: number                    # Segundos (fin)
├── duration: number                   # endTime - startTime
├── outputPath?: string                # "output/uuid-clip.mp4"
├── status: "pending" | "processing" | "completed" | "error"
├── errorMessage?: string
├── createdAt: Date
└── updatedAt: Date


┌─────────────────────────────────────────────────────────────────┐
│                         API ENDPOINTS                            │
└─────────────────────────────────────────────────────────────────┘

CAMPAIGNS
├── POST   /api/campaigns              # Crear campaña
├── GET    /api/campaigns              # Listar todas
├── GET    /api/campaigns/:id          # Obtener una
├── PUT    /api/campaigns/:id          # Actualizar
├── DELETE /api/campaigns/:id          # Eliminar
├── GET    /api/campaigns/:id/videos   # Videos de campaña
└── GET    /api/campaigns/:id/clips    # Clips de campaña

VIDEOS
├── POST   /api/videos/upload          # Subir video
├── GET    /api/videos/:id             # Obtener video
├── POST   /api/videos/:id/analyze     # Analizar con IA
└── DELETE /api/videos/:id             # Eliminar video

CLIPS
├── GET    /api/clips/:id              # Obtener clip
├── POST   /api/clips/:id/process      # Procesar clip
├── DELETE /api/clips/:id              # Eliminar clip
└── GET    /api/clips/:id/download     # Descargar clip


┌─────────────────────────────────────────────────────────────────┐
│                      TECNOLOGÍAS USADAS                          │
└─────────────────────────────────────────────────────────────────┘

BACKEND
├── Node.js                            # Runtime JavaScript
├── Express                            # Framework web
├── TypeScript                         # Lenguaje tipado
├── MongoDB + Mongoose                 # Base de datos
├── Multer                             # Subida de archivos
├── Fluent-FFmpeg                      # Procesamiento video
├── Google Generative AI               # Gemini API
└── Joi                                # Validación

FRONTEND
├── React 18                           # UI Library
├── TypeScript                         # Lenguaje tipado
├── Vite                               # Build tool
├── React Router                       # Enrutamiento
├── TailwindCSS                        # Estilos
├── Lucide React                       # Iconos
└── Axios                              # HTTP client

HERRAMIENTAS
├── MongoDB                            # Base de datos
├── FFmpeg                             # Procesamiento video
└── Gemini AI                          # Análisis inteligente


┌─────────────────────────────────────────────────────────────────┐
│                    COMANDOS PRINCIPALES                          │
└─────────────────────────────────────────────────────────────────┘

INSTALACIÓN
$ npm run install:all                  # Instalar todo

DESARROLLO
$ npm run dev                          # Backend + Frontend
$ npm run dev:backend                  # Solo backend
$ npm run dev:frontend                 # Solo frontend

BUILD
$ npm run build                        # Compilar todo
$ npm run build:backend                # Solo backend
$ npm run build:frontend               # Solo frontend

PRODUCCIÓN
$ cd backend && npm start              # Iniciar backend


┌─────────────────────────────────────────────────────────────────┐
│                    VARIABLES DE ENTORNO                          │
└─────────────────────────────────────────────────────────────────┘

📄 backend/.env

PORT=3001                              # Puerto del servidor
NODE_ENV=development                   # Entorno
MONGODB_URI=mongodb://localhost:27017/clipping
GEMINI_API_KEY=tu_api_key_aqui        # ⚠️ IMPORTANTE!
UPLOAD_PATH=../uploads                 # Carpeta videos
OUTPUT_PATH=../output                  # Carpeta clips
CORS_ORIGIN=http://localhost:5173      # Frontend URL


┌─────────────────────────────────────────────────────────────────┐
│                   EJEMPLO DE USO COMPLETO                        │
└─────────────────────────────────────────────────────────────────┘

1. Configurar GEMINI_API_KEY en backend/.env
2. Iniciar MongoDB
3. Ejecutar: npm run dev
4. Abrir: http://localhost:5173
5. Crear campaña con requisitos:
   "Buscar momentos emotivos, reacciones sorprendentes,
    tips valiosos y momentos graciosos"
6. Subir video MP4 (ej: entrevista de 10 minutos)
7. Hacer clic en "Analizar"
8. Esperar análisis (1-3 minutos)
9. Ver 3-5 clips generados con:
   - Título sugerido
   - Descripción
   - Probabilidad de viralidad
   - Razón por qué sería viral
10. Descargar clips completados
11. ¡Publicar en redes sociales! 🎉


┌─────────────────────────────────────────────────────────────────┐
│                         PRÓXIMOS PASOS                           │
└─────────────────────────────────────────────────────────────────┘

✅ Lee START_HERE.md para comenzar
✅ Sigue CHECKLIST.md para verificar todo
✅ Revisa GEMINI_EXAMPLE.md para entender el análisis
✅ Consulta API.md para la documentación técnica

🚀 ¡Disfruta creando clips virales con IA!
