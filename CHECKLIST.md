# ✅ CHECKLIST DE VERIFICACIÓN

Usa este checklist para asegurarte de que todo está configurado correctamente.

## 📋 PRE-REQUISITOS

### Node.js
- [ ] Node.js v18 o superior instalado
- [ ] Verificar con: `node --version`

### MongoDB
- [ ] MongoDB instalado
- [ ] MongoDB corriendo (servicio activo o ejecutando `mongod`)
- [ ] Verificar con: `mongosh` (debería conectarse)

### FFmpeg
- [ ] FFmpeg instalado
- [ ] FFmpeg en el PATH del sistema
- [ ] Verificar con: `ffmpeg -version`

### Gemini API
- [ ] Cuenta de Google creada
- [ ] API Key de Gemini obtenida desde: https://makersuite.google.com/app/apikey
- [ ] API Key guardada (la necesitarás en el siguiente paso)

## 🔧 CONFIGURACIÓN

### Instalación
- [ ] Dependencias del proyecto instaladas: `npm install`
- [ ] Dependencias del backend instaladas: `cd backend && npm install`
- [ ] Dependencias del frontend instaladas: `cd frontend && npm install`

### Variables de Entorno
- [ ] Archivo `backend/.env` existe
- [ ] `GEMINI_API_KEY` configurado en `backend/.env`
- [ ] `MONGODB_URI` apunta a tu instancia de MongoDB
- [ ] `PORT` del backend configurado (por defecto 3001)

### Estructura de Directorios
- [ ] Carpeta `uploads/` será creada automáticamente al iniciar
- [ ] Carpeta `output/` será creada automáticamente al iniciar
- [ ] Permisos de escritura en la carpeta del proyecto

## 🚀 PRUEBA DE FUNCIONAMIENTO

### Backend
```powershell
cd backend
npm run dev
```
- [ ] Backend inicia sin errores
- [ ] Mensaje "✅ Connected to MongoDB" aparece
- [ ] Mensaje "🚀 Server running on http://localhost:3001" aparece
- [ ] Carpetas `uploads/` y `output/` fueron creadas
- [ ] http://localhost:3001/api/health responde con `{"status":"ok"...}`

### Frontend
```powershell
cd frontend
npm run dev
```
- [ ] Frontend inicia sin errores
- [ ] Mensaje con la URL local aparece (http://localhost:5173)
- [ ] Navegador abre automáticamente (o abre manualmente)
- [ ] Página principal se carga correctamente
- [ ] No hay errores en la consola del navegador

### Ambos Simultáneamente
```powershell
npm run dev
```
- [ ] Backend y Frontend inician juntos
- [ ] Ambos funcionan sin conflictos
- [ ] http://localhost:5173 carga correctamente

## 🧪 PRUEBA COMPLETA DEL FLUJO

### 1. Crear Campaña
- [ ] Hacer clic en "Crear Nueva Campaña"
- [ ] Ingresar nombre de campaña (ej: "Campaña de Prueba")
- [ ] Ingresar requisitos detallados
- [ ] Hacer clic en "Crear Campaña"
- [ ] La campaña se crea exitosamente
- [ ] Se redirige a la página de detalle de la campaña

### 2. Subir Video
- [ ] Preparar un video MP4 de prueba (recomendado: 1-5 minutos)
- [ ] Hacer clic o arrastrar video al área de subida
- [ ] Barra de progreso aparece y avanza
- [ ] Mensaje de éxito al completar
- [ ] Video aparece en la lista con estado "Subido"

### 3. Analizar Video
- [ ] Hacer clic en botón "Analizar" del video
- [ ] Estado cambia a "Analizando..."
- [ ] Esperar a que complete (puede tomar varios minutos)
- [ ] Estado cambia a "Analizado"
- [ ] Clips aparecen en la sección "Clips Virales"

### 4. Verificar Clips
- [ ] Los clips muestran:
  - [ ] Título
  - [ ] Descripción
  - [ ] Razón de viralidad
  - [ ] Probabilidad de viralidad (porcentaje)
  - [ ] Timestamps (inicio - fin)
- [ ] Estado de cada clip es "Procesando..." o "Completado"

### 5. Descargar Clip
- [ ] Esperar a que un clip tenga estado "Completado"
- [ ] Hacer clic en "Descargar Clip"
- [ ] Archivo .mp4 se descarga
- [ ] Abrir archivo descargado
- [ ] Verificar que el clip reproduce correctamente
- [ ] Duración del clip corresponde a los timestamps

## 🐛 RESOLUCIÓN DE PROBLEMAS

Si algo no funciona, revisa:

### Backend no inicia
- [ ] MongoDB está corriendo
- [ ] Puerto 3001 no está ocupado
- [ ] `backend/.env` existe y está configurado correctamente
- [ ] Todas las dependencias están instaladas

### Frontend no inicia
- [ ] Puerto 5173 no está ocupado
- [ ] Todas las dependencias están instaladas
- [ ] Backend está corriendo (necesario para la API)

### "MongoDB connection error"
- [ ] MongoDB está corriendo: `mongosh`
- [ ] `MONGODB_URI` en `.env` es correcto
- [ ] Firewall no bloquea conexión a MongoDB

### "Invalid API key" o análisis falla
- [ ] `GEMINI_API_KEY` está configurado en `.env`
- [ ] API Key es válida (sin espacios extras)
- [ ] API de Gemini está habilitada en Google Cloud
- [ ] Tienes créditos/cuota disponible en Google AI Studio

### "FFmpeg not found"
- [ ] FFmpeg está instalado: `ffmpeg -version`
- [ ] FFmpeg está en el PATH
- [ ] Reiniciaste la terminal después de instalar FFmpeg

### Video se queda en "Analizando..."
- [ ] Revisa logs del backend en la terminal
- [ ] Verifica que el video sea un formato válido (MP4, MOV, AVI)
- [ ] Asegúrate de tener buena conexión a internet
- [ ] Verifica que tu API key de Gemini esté activa

### Clips no se procesan
- [ ] FFmpeg está correctamente instalado
- [ ] Hay suficiente espacio en disco
- [ ] Revisa logs del backend para errores específicos
- [ ] Verifica que el video original aún exista en `uploads/`

## 📊 VERIFICACIÓN FINAL

- [ ] ✅ Puedes crear campañas
- [ ] ✅ Puedes subir videos
- [ ] ✅ Puedes analizar videos con Gemini
- [ ] ✅ Los clips se generan automáticamente
- [ ] ✅ Los clips se pueden descargar
- [ ] ✅ Los clips descargados reproducen correctamente

## 🎉 ¡TODO LISTO!

Si todos los checks están marcados, tu plataforma está funcionando correctamente.

## 📚 SIGUIENTES PASOS

1. Experimenta con diferentes tipos de videos
2. Ajusta los requisitos de las campañas para mejores resultados
3. Revisa la documentación en:
   - `README.md` - Información general
   - `START_HERE.md` - Guía de inicio
   - `INSTALL.md` - Instalación detallada
   - `API.md` - Documentación de la API
   - `GEMINI_EXAMPLE.md` - Ejemplos de análisis

## 💡 CONSEJOS PRO

- Sé muy específico en los requisitos de la campaña
- Usa videos con buena calidad de audio y video
- Los videos de 2-10 minutos dan mejores resultados
- Revisa manualmente los clips antes de publicarlos
- Experimenta con diferentes estilos de contenido

## 🚀 OPTIMIZACIONES FUTURAS

Considera implementar:
- [ ] Caché de análisis para videos similares
- [ ] Cola de procesamiento con trabajadores múltiples
- [ ] Generación de subtítulos automáticos
- [ ] Edición avanzada (transiciones, música de fondo)
- [ ] Integración con APIs de redes sociales para publicación directa
- [ ] Dashboard con estadísticas de viralidad real
- [ ] Sistema de usuarios y autenticación
- [ ] Almacenamiento en la nube (AWS S3, Google Cloud Storage)

---

**¿Algo no funciona?**
Revisa los logs en la terminal del backend para más detalles sobre errores.
