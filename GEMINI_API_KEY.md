# 🔑 CÓMO OBTENER TU GEMINI API KEY

## 📝 Guía Paso a Paso

### 1. Ir a Google AI Studio

Abre tu navegador y ve a:
```
https://makersuite.google.com/app/apikey
```

O también puedes buscar en Google: "Google AI Studio API Key"

### 2. Iniciar sesión

- Haz clic en "Sign in" si no has iniciado sesión
- Usa tu cuenta de Google personal (recomendado) o de trabajo
- Acepta los términos y condiciones si es la primera vez

### 3. Crear API Key

**Opción A: Primera vez**
- Haz clic en "Create API key"
- Selecciona un proyecto existente o crea uno nuevo
- El proyecto puede tener cualquier nombre (ej: "Clipping Platform")

**Opción B: Ya tienes proyecto**
- Selecciona tu proyecto de la lista
- Haz clic en "Create API key in existing project"

### 4. Copiar la API Key

- Se generará una key que se ve así:
  ```
  AIzaSyD...xxxxxxxxxxxxx...xyz
  ```
- **¡IMPORTANTE!** Copia esta key inmediatamente
- No la compartas públicamente
- Si la pierdes, tendrás que crear una nueva

### 5. Configurar en tu proyecto

1. Abre el archivo `backend/.env` en tu editor de código
2. Busca la línea:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
3. Reemplaza `your_gemini_api_key_here` con tu key:
   ```env
   GEMINI_API_KEY=AIzaSyD...xxxxxxxxxxxxx...xyz
   ```
4. **IMPORTANTE:** No dejes espacios extra antes o después
5. Guarda el archivo

### 6. Verificar configuración

Tu archivo `backend/.env` debería verse así:
```env
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/clipping
GEMINI_API_KEY=AIzaSyD...xxxxxxxxxxxxx...xyz
UPLOAD_PATH=../uploads
OUTPUT_PATH=../output
CORS_ORIGIN=http://localhost:5173
```

## ✅ Verificación

Para verificar que funciona:

1. Inicia el backend:
   ```powershell
   cd backend
   npm run dev
   ```

2. Si ves este mensaje, la key está configurada:
   ```
   ✅ Connected to MongoDB
   🚀 Server running on http://localhost:3001
   ```

3. Si ves error de API key, revisa que:
   - La key esté copiada correctamente
   - No tenga espacios extra
   - El archivo .env esté guardado

## 🆓 Plan Gratuito

Google ofrece un **plan gratuito generoso** para Gemini:

### Límites del plan gratuito:
- **15 solicitudes por minuto**
- **1,500 solicitudes por día**
- **1 millón de tokens por mes**

Para esta plataforma:
- Cada análisis de video cuenta como 1 solicitud
- Un video de 5 minutos usa ~100k tokens
- **Puedes analizar ~10 videos por día gratis**

### ¿Necesitas más?
Si superas el límite gratuito, puedes:
1. Actualizar a plan de pago
2. Esperar al siguiente día (se resetean los límites)
3. Crear múltiples proyectos (cada uno con sus límites)

## 🔒 Seguridad de tu API Key

### ✅ HACER:
- Guardarla en el archivo `.env` (está en `.gitignore`)
- Mantenerla privada
- No compartirla en repositorios públicos
- No incluirla en capturas de pantalla

### ❌ NO HACER:
- Subirla a GitHub público
- Compartirla en foros o chats
- Incluirla directamente en el código
- Enviarla por email sin cifrar

## 🔄 Regenerar API Key

Si crees que tu key fue comprometida:

1. Ve a: https://makersuite.google.com/app/apikey
2. Encuentra tu key en la lista
3. Haz clic en el icono de basura para eliminarla
4. Crea una nueva key
5. Actualiza el archivo `.env` con la nueva key
6. Reinicia el backend

## 🌐 Alternativas

Si no puedes usar Gemini (por región o límites):

### OpenAI GPT-4 Vision
- API similar para análisis de video
- Plan de pago desde el inicio
- Modificar `backend/src/services/gemini.service.ts`

### Claude (Anthropic)
- También soporta análisis de video
- Diferentes límites y precios
- Requiere adaptación del código

### Alternativa local
- Usar modelos open-source como LLaVA
- Requiere hardware potente (GPU)
- Sin límites de uso pero más complejo

## 🐛 Problemas comunes

### Error: "Invalid API key"
**Solución:**
- Verifica que copiaste la key completa
- Revisa que no haya espacios extra
- Asegúrate que el archivo `.env` esté en `backend/.env`
- Reinicia el servidor backend

### Error: "API key not found"
**Solución:**
- Verifica que el archivo `.env` existe en la carpeta `backend`
- Asegúrate que la línea no esté comentada (no tenga `#` al inicio)
- Verifica que la variable se llame exactamente `GEMINI_API_KEY`

### Error: "Quota exceeded"
**Solución:**
- Has alcanzado el límite del plan gratuito
- Espera al siguiente día o actualiza a plan de pago
- Revisa tu uso en: https://makersuite.google.com/

### Error: "API not enabled"
**Solución:**
- Ve a Google Cloud Console
- Busca "Generative Language API"
- Haz clic en "Enable API"

## 📊 Monitorear uso

Para ver cuánto has usado:

1. Ve a: https://makersuite.google.com/
2. Haz clic en tu proyecto
3. Ve a la sección "Usage"
4. Verás:
   - Solicitudes realizadas
   - Tokens consumidos
   - Límites restantes

## 💡 Tips para optimizar uso

1. **No re-analizar videos:** Una vez analizado, guarda los resultados
2. **Videos cortos:** Videos de 2-5 min consumen menos tokens
3. **Requisitos claros:** Evita análisis repetidos
4. **Caché:** Implementa sistema de caché para videos similares

## 📞 Soporte de Google

Si tienes problemas con la API:
- Documentación: https://ai.google.dev/docs
- Soporte: https://ai.google.dev/support
- Community: https://discuss.ai.google.dev/

## ✅ Checklist final

- [ ] Cuenta de Google creada/accedida
- [ ] API Key generada en Google AI Studio
- [ ] API Key copiada correctamente
- [ ] Archivo `backend/.env` editado
- [ ] API Key pegada sin espacios extra
- [ ] Archivo guardado
- [ ] Backend reiniciado
- [ ] Verificado que funciona (primer análisis)

---

**¿Listo?**
Una vez configurada tu API key, vuelve a **START_HERE.md** para continuar.
