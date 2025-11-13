# Ejemplo de Respuesta de Gemini AI

Este archivo muestra un ejemplo de cómo Gemini AI analiza un video y devuelve los clips virales.

## Prompt que se envía a Gemini

```
Eres un experto en análisis de contenido viral para redes sociales.

REQUISITOS DE LA CAMPAÑA:
[Los requisitos que el usuario definió en la campaña]

Analiza este video y identifica los momentos más virales. Para cada clip potencial, proporciona:

1. Título atractivo (máximo 60 caracteres)
2. Descripción que explique el contenido (máximo 150 caracteres)
3. Razón de viralidad - por qué este momento específico se haría viral
4. Probabilidad de viralidad (0-100)
5. Tiempo de inicio en segundos
6. Tiempo de fin en segundos

[Video adjunto en formato base64]
```

## Ejemplo de Respuesta de Gemini

```json
{
  "clips": [
    {
      "title": "Reacción épica en vivo - No vas a creer esto",
      "description": "Momento exacto cuando el invitado revela la noticia inesperada y la reacción del host es impagable",
      "viralReason": "La combinación de sorpresa genuina, expresión facial memorable y momento auténtico crea un contenido altamente compartible. Este tipo de reacciones honestas generan engagement inmediato y son perfectas para clips cortos en redes sociales.",
      "viralityProbability": 92,
      "startTime": 124.5,
      "endTime": 141.2
    },
    {
      "title": "El tip que cambiará tu forma de trabajar",
      "description": "Revelación de una técnica poco conocida que duplica la productividad en 5 minutos",
      "viralReason": "Ofrece valor inmediato y accionable. Los tips prácticos y concretos tienen alto potencial de compartirse porque las personas quieren ayudar a sus contactos. La brevedad y claridad del consejo lo hacen ideal para redes sociales.",
      "viralityProbability": 88,
      "startTime": 256.8,
      "endTime": 278.3
    },
    {
      "title": "Momento emotivo que te tocará el corazón",
      "description": "Historia personal conmovedora sobre superación que hizo llorar al entrevistado",
      "viralReason": "El contenido emocional auténtico genera conexión profunda con la audiencia. Las historias de superación y vulnerabilidad humana son extremadamente virales porque resuenan con experiencias universales y motivan a compartir para inspirar a otros.",
      "viralityProbability": 95,
      "startTime": 445.2,
      "endTime": 468.9
    },
    {
      "title": "Plot twist que nadie vio venir",
      "description": "Giro inesperado en la conversación que deja a todos en shock",
      "viralReason": "Los momentos inesperados generan curiosidad y discusión. El factor sorpresa hace que las personas compartan para generar la misma reacción en otros. Es el tipo de contenido que hace que la gente comente '¿viste esto?' y lo comparta inmediatamente.",
      "viralityProbability": 90,
      "startTime": 612.4,
      "endTime": 633.7
    }
  ]
}
```

## Cómo la Plataforma Procesa la Respuesta

1. **Validación:**
   - Verifica que el JSON sea válido
   - Limita títulos a 60 caracteres
   - Limita descripciones a 150 caracteres
   - Asegura que viralityProbability esté entre 0-100
   - Valida que startTime < endTime

2. **Creación de Clips:**
   - Cada objeto en el array `clips` se guarda en la base de datos
   - Se calculan automáticamente:
     - `duration` = endTime - startTime
     - `status` = 'pending' (listo para procesar)

3. **Procesamiento Automático:**
   - FFmpeg extrae cada clip del video original
   - Se guarda en la carpeta `output/`
   - El estado cambia a 'completed'

## Estructura de Datos en MongoDB

### Campaign
```json
{
  "_id": "65abc123...",
  "name": "Campaña de Entrevistas Q4 2025",
  "requirements": "Buscar momentos emotivos, reacciones sorprendentes...",
  "status": "active",
  "createdAt": "2025-11-12T...",
  "updatedAt": "2025-11-12T..."
}
```

### Video
```json
{
  "_id": "65abc456...",
  "campaignId": "65abc123...",
  "fileName": "entrevista-completa.mp4",
  "filePath": "uploads/uuid.mp4",
  "fileSize": 157286400,
  "duration": 720.5,
  "status": "analyzed",
  "createdAt": "2025-11-12T...",
  "updatedAt": "2025-11-12T..."
}
```

### Clip
```json
{
  "_id": "65abc789...",
  "videoId": "65abc456...",
  "campaignId": "65abc123...",
  "title": "Reacción épica en vivo - No vas a creer esto",
  "description": "Momento exacto cuando el invitado revela...",
  "viralReason": "La combinación de sorpresa genuina...",
  "viralityProbability": 92,
  "startTime": 124.5,
  "endTime": 141.2,
  "duration": 16.7,
  "outputPath": "output/uuid-clip.mp4",
  "status": "completed",
  "createdAt": "2025-11-12T...",
  "updatedAt": "2025-11-12T..."
}
```

## Comando FFmpeg que se Ejecuta

Para extraer cada clip, la plataforma ejecuta:

```bash
ffmpeg -i uploads/video-original.mp4 \
  -ss 124.5 \
  -t 16.7 \
  -c:v libx264 \
  -c:a aac \
  output/clip-uuid.mp4
```

Donde:
- `-ss 124.5` = Empieza en el segundo 124.5
- `-t 16.7` = Duración de 16.7 segundos
- `-c:v libx264` = Codec de video H.264
- `-c:a aac` = Codec de audio AAC

## Factores que Gemini Considera para Viralidad

1. **Emociones Auténticas** (Alto impacto)
   - Sorpresa, alegría, tristeza genuina
   - Momentos vulnerables o honestos

2. **Valor Práctico** (Alto impacto)
   - Tips accionables
   - Información poco conocida
   - Soluciones a problemas comunes

3. **Factor Sorpresa** (Alto impacto)
   - Giros inesperados
   - Revelaciones impactantes
   - Momentos impredecibles

4. **Humor** (Medio-Alto impacto)
   - Chistes naturales
   - Situaciones cómicas
   - Timing perfecto

5. **Inspiración** (Medio-Alto impacto)
   - Historias de superación
   - Logros significativos
   - Mensajes motivadores

6. **Controversia Constructiva** (Medio impacto)
   - Opiniones polémicas pero respetuosas
   - Debates interesantes
   - Perspectivas únicas

## Tips para Mejores Resultados

### En los Requisitos de la Campaña:

✅ **BUENO:**
```
Buscar momentos emotivos donde se vea vulnerabilidad auténtica,
reacciones genuinas de sorpresa, tips prácticos que aporten valor
inmediato, y momentos de humor natural. Priorizar contenido que
genere conexión emocional y sea compartible en Instagram y TikTok.
```

❌ **MALO:**
```
Buscar cosas interesantes.
```

### Características del Video Ideal:

- ✅ Buena iluminación
- ✅ Audio claro
- ✅ Duración: 30 seg - 30 min (óptimo: 5-15 min)
- ✅ Contenido variado (no monótono)
- ✅ Personas visibles en cámara
- ✅ Momento(s) de energía alta
- ✅ Narrativa o estructura clara

## Limitaciones y Consideraciones

1. **Tamaño del Video:**
   - Máximo: 500MB por archivo
   - Videos muy largos (>1 hora) pueden tardar mucho en procesarse

2. **Análisis de Gemini:**
   - Puede tomar 1-5 minutos dependiendo del tamaño
   - Requiere buena conexión a internet
   - Costo por análisis según la API de Google

3. **Procesamiento de Clips:**
   - FFmpeg debe estar instalado
   - Requiere espacio en disco para los clips generados
   - El procesamiento es secuencial (uno a la vez)

4. **Precisión:**
   - La IA no es perfecta, algunos clips pueden no ser tan virales
   - Revisa manualmente antes de publicar
   - Los timestamps son aproximados (+/- 1 segundo)

## Personalización del Prompt

Para modificar cómo Gemini analiza los videos, edita:
`backend/src/services/gemini.service.ts`

Puedes ajustar:
- Número de clips a identificar (3-5 por defecto)
- Longitud máxima de título/descripción
- Criterios específicos de viralidad
- Tono y estilo de las sugerencias
