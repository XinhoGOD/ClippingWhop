# 🎬 Plataforma de Clipping con Gemini AI

**Análisis inteligente de videos para encontrar y extraer clips virales automáticamente.**

[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.2-61dafb)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Latest-47A248)](https://www.mongodb.com/)

---

## 🎯 ¿Qué hace?

Esta plataforma utiliza **Gemini AI de Google** para analizar automáticamente tus videos y:

- 🔍 **Identificar momentos virales** con alta probabilidad de engagement
- ✂️ **Extraer clips automáticamente** usando timestamps precisos
- 📝 **Generar títulos y descripciones** optimizados para redes sociales
- 📊 **Calcular probabilidad de viralidad** (0-100%) para cada clip
- 💡 **Explicar por qué** cada momento podría volverse viral

**Resultado:** Clips MP4 editados listos para publicar en TikTok, Instagram, YouTube Shorts, etc.

---

## ⚡ Inicio Rápido

### 📖 Lee primero: [START_HERE.md](START_HERE.md)

```powershell
# 1. Instalar dependencias
npm install

# 2. Configurar Gemini API Key (ver GEMINI_API_KEY.md)
# Edita backend/.env y agrega tu key

# 3. Iniciar MongoDB (debe estar corriendo)

# 4. Ejecutar
npm run dev

# 5. Abrir
# Frontend: http://localhost:5173
# Backend: http://localhost:3001
```

---

## � Documentación

| Documento | Descripción |
|-----------|-------------|
| **[START_HERE.md](START_HERE.md)** | 👈 **¡EMPIEZA AQUÍ!** Guía completa para comenzar |
| **[RESUMEN.md](RESUMEN.md)** | Resumen ejecutivo del proyecto |
| **[CHECKLIST.md](CHECKLIST.md)** | Lista de verificación paso a paso |
| **[INSTALL.md](INSTALL.md)** | Guía detallada de instalación |
| **[GEMINI_API_KEY.md](GEMINI_API_KEY.md)** | Cómo obtener y configurar tu API Key |
| **[ESTRUCTURA.md](ESTRUCTURA.md)** | Diagrama completo de la arquitectura |
| **[API.md](API.md)** | Documentación de endpoints REST |
| **[GEMINI_EXAMPLE.md](GEMINI_EXAMPLE.md)** | Ejemplos de análisis de Gemini AI |

---

## ✨ Características

### 🎥 Gestión de Videos
- Subida de archivos MP4, MOV, AVI (hasta 500MB)
- Vista previa y metadata automática
- Sistema de campañas para organizar proyectos
- Estados en tiempo real del procesamiento

### 🤖 Análisis con IA
- Integración con Gemini AI de Google
- Identificación de 3-5 clips por video
- Análisis de emociones, sorpresa, humor, valor práctico
- Generación de títulos y descripciones atractivas
- Predicción de probabilidad de viralidad

### ✂️ Edición Automática
- Procesamiento con FFmpeg
- Extracción precisa según timestamps
- Codecs optimizados (H.264 + AAC)
- Procesamiento en segundo plano
- Cola de trabajos automática

### 🎨 Interfaz Moderna
- Diseño responsive con TailwindCSS
- Experiencia de usuario intuitiva
- Barra de progreso en subidas
- Actualización automática de estados
- Descarga directa de clips

---

## 🏗️ Arquitectura

```
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│   REACT     │────────▶│   EXPRESS   │────────▶│   MONGODB   │
│  Frontend   │  HTTP   │   Backend   │  Store  │  Database   │
│             │  API    │             │  Data   │             │
└─────────────┘         └──────┬──────┘         └─────────────┘
                               │
                    ┌──────────┼──────────┐
                    │          │          │
                    ▼          ▼          ▼
              ┌─────────┐ ┌────────┐ ┌─────────┐
              │ GEMINI  │ │ FFMPEG │ │  FILE   │
              │   AI    │ │ Video  │ │ SYSTEM  │
              └─────────┘ └────────┘ └─────────┘
```

---

## 📦 Stack Tecnológico

### Backend
- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Lenguaje:** TypeScript
- **Base de datos:** MongoDB + Mongoose
- **IA:** Google Generative AI (Gemini)
- **Video:** Fluent-FFmpeg
- **Subida:** Multer
- **Validación:** Joi

### Frontend
- **Framework:** React 18
- **Lenguaje:** TypeScript
- **Build:** Vite
- **Estilos:** TailwindCSS
- **Routing:** React Router DOM
- **HTTP:** Axios
- **Iconos:** Lucide React

### Herramientas
- **Database:** MongoDB
- **Video Processing:** FFmpeg
- **AI Analysis:** Google Gemini API

---

## 📋 Requisitos Previos

- ✅ [Node.js](https://nodejs.org/) v18 o superior
- ✅ [MongoDB](https://www.mongodb.com/try/download/community) (local o Atlas)
- ✅ [FFmpeg](https://ffmpeg.org/download.html) instalado y en PATH
- ✅ [Gemini API Key](https://makersuite.google.com/app/apikey) de Google

---

## 🛠️ Instalación

### Opción 1: Script Automático (Windows)
```powershell
.\install.bat
```

### Opción 2: Manual

```powershell
# 1. Instalar todas las dependencias
npm run install:all

# 2. Configurar variables de entorno
cd backend
cp .env.example .env
# Editar .env y agregar tu GEMINI_API_KEY

# 3. Verificar que MongoDB esté corriendo
mongosh

# 4. Verificar que FFmpeg esté instalado
ffmpeg -version
```

Ver [INSTALL.md](INSTALL.md) para guía detallada.

---

## 🚀 Uso

### Iniciar la aplicación
```powershell
# Iniciar backend y frontend juntos
npm run dev

# O iniciar por separado:
npm run dev:backend   # Backend en puerto 3001
npm run dev:frontend  # Frontend en puerto 5173
```

### Flujo de trabajo

1. **Crear Campaña**
   - Ingresa nombre descriptivo
   - Define requisitos específicos del contenido viral que buscas

2. **Subir Video**
   - Arrastra o selecciona archivo MP4
   - Espera a que complete la subida

3. **Analizar con IA**
   - Clic en "Analizar"
   - Gemini procesa el video (1-5 minutos)

4. **Revisar Clips**
   - Ve los clips identificados
   - Cada uno con título, descripción, probabilidad de viralidad

5. **Descargar Clips**
   - Los clips se procesan automáticamente
   - Descarga cuando estén listos

---

## 📁 Estructura del Proyecto

```
CLIPPING/
├── backend/              # Servidor API
│   ├── src/
│   │   ├── models/      # Schemas MongoDB
│   │   ├── routes/      # Endpoints REST
│   │   ├── controllers/ # Lógica de negocio
│   │   ├── services/    # Gemini AI, FFmpeg
│   │   ├── middleware/  # Upload, errors
│   │   └── utils/       # Helpers
│   └── .env             # Config (GEMINI_API_KEY aquí)
│
├── frontend/            # Aplicación React
│   └── src/
│       ├── components/  # UI components
│       ├── pages/       # Páginas
│       └── services/    # API client
│
├── uploads/             # Videos subidos (auto)
└── output/              # Clips procesados (auto)
```

---

## � Configuración

### Variables de Entorno (backend/.env)

```env
# Server
PORT=3001
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/clipping

# Google Gemini API (OBLIGATORIO)
GEMINI_API_KEY=tu_api_key_aqui

# Storage
UPLOAD_PATH=../uploads
OUTPUT_PATH=../output

# CORS
CORS_ORIGIN=http://localhost:5173
```

📖 Ver [GEMINI_API_KEY.md](GEMINI_API_KEY.md) para obtener tu API Key.

---

## 🎯 Casos de Uso

| Caso | Aplicación |
|------|------------|
| 🎥 **Creadores de Contenido** | Extraer momentos destacados de videos largos para TikTok/Instagram |
| 📺 **Empresas de Media** | Crear clips promocionales de conferencias y webinars |
| 🎓 **Educadores** | Segmentar clases largas en clips clave para estudiantes |
| 🎤 **Podcasters** | Identificar momentos virales para promoción en redes |
| 💼 **Marketing** | Generar contenido de redes sociales desde videos corporativos |

---

## 📊 Modelos de Datos

### Campaign
```typescript
{
  name: string,
  requirements: string,
  status: "draft" | "active" | "completed"
}
```

### Video
```typescript
{
  campaignId: ObjectId,
  fileName: string,
  fileSize: number,
  duration: number,
  status: "uploaded" | "analyzing" | "analyzed" | "completed"
}
```

### Clip
```typescript
{
  videoId: ObjectId,
  title: string,
  description: string,
  viralReason: string,
  viralityProbability: number,  // 0-100
  startTime: number,
  endTime: number,
  status: "pending" | "processing" | "completed"
}
```

---

## 🌐 API Endpoints

Ver documentación completa en [API.md](API.md)

```
POST   /api/campaigns              # Crear campaña
GET    /api/campaigns              # Listar todas
GET    /api/campaigns/:id          # Obtener una
POST   /api/videos/upload          # Subir video
POST   /api/videos/:id/analyze     # Analizar con IA
GET    /api/clips/:id/download     # Descargar clip
```

---

## 🧪 Testing

```powershell
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

---

## 🚀 Build para Producción

```powershell
# Build todo
npm run build

# Build individual
npm run build:backend
npm run build:frontend

# Ejecutar en producción
cd backend
npm start
```

---

## 🐛 Troubleshooting

| Error | Solución |
|-------|----------|
| **MongoDB connection error** | Verificar que MongoDB esté corriendo |
| **FFmpeg not found** | Instalar FFmpeg y agregarlo al PATH |
| **Invalid API key** | Verificar GEMINI_API_KEY en .env |
| **Puerto en uso** | Cambiar PORT en configuración |

Ver [CHECKLIST.md](CHECKLIST.md) para lista completa de verificación.

---

## 💡 Tips para Mejores Resultados

### ✅ Videos Ideales
- Duración: 2-10 minutos
- Buena calidad de audio y video
- Personas visibles en cámara
- Contenido dinámico con momentos de energía

### ✅ Requisitos Efectivos
```
BUENO: "Buscar momentos emotivos donde se vea vulnerabilidad 
auténtica, reacciones genuinas de sorpresa, tips prácticos 
que aporten valor inmediato, y momentos de humor natural."

MALO: "Buscar cosas interesantes."
```

---

## 📈 Roadmap

### ✅ Versión Actual (v1.0)
- [x] Análisis con Gemini AI
- [x] Procesamiento con FFmpeg
- [x] Sistema de campañas
- [x] Interfaz React moderna

### 🔮 Futuras Mejoras
- [ ] Autenticación de usuarios
- [ ] Almacenamiento en cloud (S3/GCS)
- [ ] Publicación directa en redes sociales
- [ ] Analytics de viralidad real
- [ ] Edición avanzada (transiciones, música)
- [ ] Batch processing múltiple
- [ ] Templates de edición
- [ ] Webhooks para notificaciones

---

## 🤝 Contribuir

Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

---

## 👨‍💻 Autor

**Tu Nombre**
- GitHub: [@tuusuario](https://github.com/tuusuario)
- Email: tu@email.com

---

## 🙏 Agradecimientos

- [Google Gemini AI](https://ai.google.dev/) por la API de análisis
- [FFmpeg](https://ffmpeg.org/) por el procesamiento de video
- [React](https://reactjs.org/) y [Vite](https://vitejs.dev/) por el frontend
- [Express](https://expressjs.com/) por el backend

---

## 📞 Soporte

¿Necesitas ayuda?
1. 📖 Lee la [documentación completa](START_HERE.md)
2. 🐛 [Reporta un bug](https://github.com/tuusuario/clipping/issues)
3. 💬 [Discusiones](https://github.com/tuusuario/clipping/discussions)

---

**¡Empieza ahora! 👉 [START_HERE.md](START_HERE.md)**
