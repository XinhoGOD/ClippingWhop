# GUÍA DE INSTALACIÓN - Plataforma de Clipping

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

### 1. Node.js (v18 o superior)
Descarga desde: https://nodejs.org/

### 2. MongoDB
Descarga desde: https://www.mongodb.com/try/download/community

### 3. FFmpeg
FFmpeg es necesario para procesar videos.

**Windows:**
1. Descarga desde: https://www.gyan.dev/ffmpeg/builds/
2. Extrae el archivo ZIP
3. Agrega la carpeta `bin` al PATH del sistema
4. Verifica con: `ffmpeg -version`

**Alternativa con Chocolatey:**
```powershell
choco install ffmpeg
```

### 4. Google Gemini API Key
1. Ve a: https://makersuite.google.com/app/apikey
2. Crea un nuevo API key
3. Guárdalo para el siguiente paso

## 🚀 Instalación Rápida

### Opción 1: Script Automático (Recomendado)
```powershell
.\install.bat
```

### Opción 2: Manual

1. **Instalar dependencias:**
```powershell
npm run install:all
```

2. **Configurar variables de entorno:**
Crea un archivo `.env` en la carpeta `backend` con el siguiente contenido:

```env
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/clipping
GEMINI_API_KEY=TU_API_KEY_AQUI
UPLOAD_PATH=../uploads
OUTPUT_PATH=../output
CORS_ORIGIN=http://localhost:5173
```

**⚠️ IMPORTANTE:** Reemplaza `TU_API_KEY_AQUI` con tu API key real de Gemini.

3. **Iniciar MongoDB:**
```powershell
# Asegúrate de que MongoDB esté corriendo
# Si lo instalaste como servicio, ya debería estar activo
# Si no, ejecuta:
mongod
```

4. **Iniciar la aplicación:**
```powershell
npm run dev
```

Esto iniciará:
- Backend en: http://localhost:3001
- Frontend en: http://localhost:5173

## 🧪 Verificar Instalación

1. **Verificar Node.js:**
```powershell
node --version
# Debería mostrar v18.x.x o superior
```

2. **Verificar FFmpeg:**
```powershell
ffmpeg -version
# Debería mostrar la versión de FFmpeg
```

3. **Verificar MongoDB:**
```powershell
# Conectar a MongoDB
mongosh
# Debería abrir la shell de MongoDB
```

4. **Verificar Backend:**
Abre en tu navegador: http://localhost:3001/api/health
Debería mostrar: `{"status":"ok","message":"Server is running"}`

5. **Verificar Frontend:**
Abre en tu navegador: http://localhost:5173

## 🐛 Solución de Problemas

### Error: "MongoDB connection error"
- Asegúrate de que MongoDB esté corriendo
- Verifica la URL en `MONGODB_URI` en el archivo `.env`

### Error: "FFmpeg not found"
- Asegúrate de que FFmpeg esté en el PATH
- Reinicia tu terminal después de instalarlo

### Error: "Invalid API key"
- Verifica que tu GEMINI_API_KEY sea correcta
- Asegúrate de no tener espacios extra en el archivo `.env`

### Puerto ya en uso
Si el puerto 3001 o 5173 ya está en uso:
- Backend: Cambia `PORT` en `backend/.env`
- Frontend: Cambia en `frontend/vite.config.ts`

## 📚 Comandos Útiles

```powershell
# Desarrollo
npm run dev              # Inicia frontend y backend
npm run dev:frontend     # Solo frontend
npm run dev:backend      # Solo backend

# Build
npm run build            # Compila frontend y backend
npm run build:frontend   # Solo frontend
npm run build:backend    # Solo backend

# Producción
cd backend
npm start               # Inicia backend en producción
```

## 🎯 Siguiente Paso

Una vez instalado:
1. Abre http://localhost:5173
2. Crea una nueva campaña
3. Sube un video MP4
4. ¡Deja que Gemini AI encuentre los clips virales!

## 💡 Consejos

- Usa videos de al menos 30 segundos para obtener mejores resultados
- Sé específico en los requisitos de la campaña
- Los videos más largos tomarán más tiempo en analizarse
- Los clips se generan automáticamente después del análisis
