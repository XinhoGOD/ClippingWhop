# 🎬 PLATAFORMA DE CLIPPING CON IA

¡Felicidades! Has creado exitosamente tu plataforma de clipping con análisis de IA.

## ✅ ESTADO DE LA INSTALACIÓN

- ✅ Estructura del proyecto creada
- ✅ Dependencias instaladas (Backend y Frontend)
- ✅ Archivo de configuración .env creado

## ⚙️ CONFIGURACIÓN NECESARIA

### 1. GEMINI API KEY (OBLIGATORIO)

Debes configurar tu API Key de Gemini en el archivo `backend\.env`:

```env
GEMINI_API_KEY=tu_api_key_aqui
```

**📖 Guía detallada:** Lee **GEMINI_API_KEY.md** para instrucciones paso a paso

**Obtener API Key (resumen rápido):**
1. Ve a: https://makersuite.google.com/app/apikey
2. Haz clic en "Create API Key"
3. Copia la key generada
4. Pégala en el archivo `backend\.env`

### 2. MONGODB (OBLIGATORIO)

Asegúrate de tener MongoDB instalado y corriendo:

**Instalar MongoDB:**
- Descarga: https://www.mongodb.com/try/download/community
- O con Chocolatey: `choco install mongodb`

**Iniciar MongoDB:**
```powershell
# Si lo instalaste como servicio, ya está corriendo
# Si no, ejecuta:
mongod
```

### 3. FFMPEG (OBLIGATORIO)

FFmpeg es necesario para procesar los videos.

**Instalar FFmpeg:**
- Descarga: https://www.gyan.dev/ffmpeg/builds/
- O con Chocolatey: `choco install ffmpeg`

**Verificar instalación:**
```powershell
ffmpeg -version
```

## 🚀 INICIAR LA APLICACIÓN

Una vez configurado todo:

```powershell
npm run dev
```

Esto iniciará:
- **Backend:** http://localhost:3001
- **Frontend:** http://localhost:5173

## 📖 CÓMO USAR LA PLATAFORMA

### Paso 1: Crear una Campaña
1. Abre http://localhost:5173
2. Haz clic en "Crear Nueva Campaña"
3. Ingresa el nombre y requisitos
4. Los requisitos deben describir qué tipo de contenido viral buscas

**Ejemplo de requisitos:**
```
Buscar momentos emotivos, reacciones sorprendentes, 
frases impactantes, tips valiosos, o momentos graciosos 
que puedan generar engagement en redes sociales.
```

### Paso 2: Subir Videos
1. En la campaña creada, sube un video MP4
2. El video puede ser de cualquier duración
3. Espera a que se complete la subida

### Paso 3: Analizar Video
1. Haz clic en "Analizar" en el video subido
2. Gemini AI analizará el video completo
3. El proceso puede tomar varios minutos dependiendo del tamaño

### Paso 4: Revisar Clips
1. Una vez completado el análisis, verás los clips generados
2. Cada clip incluye:
   - **Título** sugerido
   - **Descripción** del contenido
   - **Razón de viralidad** - por qué sería viral
   - **Probabilidad de viralidad** (0-100%)
   - **Timestamps** (inicio y fin)

### Paso 5: Descargar Clips
1. Los clips se procesan automáticamente
2. Cuando estén listos, haz clic en "Descargar Clip"
3. El clip se descargará como archivo MP4

## 🎯 CARACTERÍSTICAS

### Backend
- ✅ API RESTful con Express y TypeScript
- ✅ Base de datos MongoDB con Mongoose
- ✅ Subida de videos hasta 500MB
- ✅ Análisis con Google Gemini AI
- ✅ Procesamiento automático de clips con FFmpeg
- ✅ Gestión de estados (uploaded → analyzing → analyzed → processing → completed)

### Frontend
- ✅ Interfaz moderna con React y TailwindCSS
- ✅ Diseño responsive y atractivo
- ✅ Subida de archivos con barra de progreso
- ✅ Actualización automática de estados
- ✅ Descarga directa de clips procesados

### IA (Gemini)
- ✅ Análisis completo de videos
- ✅ Identificación de 3-5 clips virales por video
- ✅ Título y descripción sugeridos
- ✅ Explicación de por qué sería viral
- ✅ Puntuación de probabilidad de viralidad
- ✅ Timestamps precisos (inicio y fin)

## 📁 ESTRUCTURA DEL PROYECTO

```
CLIPPING/
├── backend/               # Servidor Node.js + Express
│   ├── src/
│   │   ├── models/       # Modelos de MongoDB
│   │   ├── routes/       # Rutas de la API
│   │   ├── controllers/  # Lógica de negocio
│   │   ├── services/     # Servicios (Gemini, FFmpeg)
│   │   ├── middleware/   # Middleware (upload, errors)
│   │   └── utils/        # Utilidades
│   └── .env              # Configuración (GEMINI_API_KEY aquí)
│
├── frontend/             # Aplicación React
│   └── src/
│       ├── components/   # Componentes reutilizables
│       ├── pages/        # Páginas de la aplicación
│       └── services/     # API client
│
├── uploads/              # Videos subidos (se crea automáticamente)
└── output/               # Clips procesados (se crea automáticamente)
```

## 🔧 COMANDOS DISPONIBLES

```powershell
# Desarrollo
npm run dev              # Inicia frontend y backend
npm run dev:frontend     # Solo frontend
npm run dev:backend      # Solo backend

# Build
npm run build            # Compila todo
npm run build:frontend   # Solo frontend
npm run build:backend    # Solo backend
```

## 🐛 SOLUCIÓN DE PROBLEMAS

### Error: "MongoDB connection error"
- Verifica que MongoDB esté corriendo
- Revisa el MONGODB_URI en backend\.env

### Error: "Invalid API key"
- Verifica tu GEMINI_API_KEY en backend\.env
- Asegúrate de no tener espacios extra

### Error: "FFmpeg not found"
- Instala FFmpeg y agrégalo al PATH
- Reinicia tu terminal después de instalarlo

### Puerto ya en uso
- Backend: Cambia PORT en backend\.env
- Frontend: Cambia en frontend\vite.config.ts

### Video no se analiza
- Verifica que el archivo sea MP4, MOV o AVI
- Asegúrate de tener espacio en disco
- Revisa los logs del backend en la terminal

## 📚 DOCUMENTACIÓN ADICIONAL

- **API.md** - Documentación completa de la API REST
- **INSTALL.md** - Guía detallada de instalación
- **README.md** - Información general del proyecto

## 💡 CONSEJOS DE USO

1. **Videos óptimos:** 30 segundos - 10 minutos
2. **Requisitos claros:** Sé específico sobre lo que buscas
3. **Paciencia:** El análisis de videos largos puede tomar tiempo
4. **Calidad:** Videos de mejor calidad = mejores clips
5. **Múltiples videos:** Puedes subir varios videos a una campaña

## 🎨 PERSONALIZACIÓN

### Cambiar colores
Edita `frontend/tailwind.config.js`:
```js
primary: {
  500: '#0ea5e9', // Color principal
  600: '#0284c7', // Hover
}
```

### Ajustar límites
Edita `backend/src/middleware/upload.ts`:
```ts
limits: {
  fileSize: 500 * 1024 * 1024 // 500MB
}
```

## 🚀 PRÓXIMOS PASOS

1. Configura tu GEMINI_API_KEY
2. Inicia MongoDB
3. Ejecuta `npm run dev`
4. Abre http://localhost:5173
5. ¡Crea tu primera campaña!

---

**¿Necesitas ayuda?**
- Revisa la consola del navegador para errores del frontend
- Revisa la terminal del backend para errores del servidor
- Verifica los archivos de configuración

**¡Disfruta creando clips virales con IA!** 🎬✨
