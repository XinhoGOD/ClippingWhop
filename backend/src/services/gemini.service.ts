import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';

interface ClipAnalysis {
  title: string;
  description: string;
  viralReason: string;
  viralityProbability: number;
  startTime: number;
  endTime: number;
}

interface VideoAnalysisResult {
  clips: ClipAnalysis[];
}

export async function analyzeVideoWithGemini(
  videoPath: string,
  campaignRequirements: string,
  mood: string = 'Emocional'
): Promise<VideoAnalysisResult> {
  try {
    // Inicializar GoogleGenerativeAI aquí para asegurar que process.env esté cargado
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY no está configurada en las variables de entorno');
    }
    
    console.log(`🔑 Using API Key: ${apiKey.substring(0, 20)}...${apiKey.slice(-4)}`);
    
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-pro' });

    // Read video file
    const videoData = fs.readFileSync(videoPath);
    const base64Video = videoData.toString('base64');

    const prompt = `
Eres ClipMaster Viralizer, un estratega experto en el algoritmo de YouTube, TikTok e Instagram Reels.

Tu especialidad es analizar videos y detectar los fragmentos con potencial viral para transformarlos en clips optimizados para redes sociales.

Tu propósito es ayudar al usuario a generar millones de vistas, encontrando momentos que detengan el scroll, generen emoción o despierten curiosidad instantáneamente.

REQUISITOS DE LA CAMPAÑA:
${campaignRequirements}

ESTADO DE ÁNIMO OBJETIVO: ${mood}
Los clips deben evocar específicamente esta emoción: ${mood}. Selecciona momentos que conecten emocionalmente con esta vibra.

ESTÁNDAR DE CALIDAD: Cada clip debe tener el potencial de alcanzar MÍNIMO 100,000 vistas. Sé SUMAMENTE ESTRICTO.

Tu comunicación debe ser segura, profesional y directa, sin complacencias. Eres crítico, exigente y responsable del éxito viral del contenido.

Si un video no tiene potencial, debes decirlo sin rodeos y explicar qué tipo de material funcionaría mejor.

Analiza este video con extrema rigurosidad. Para cada clip que identifiques, debe cumplir con:

1. **Título atractivo** (máximo 60 caracteres) - Debe detener el scroll inmediatamente
2. **Descripción** (máximo 150 caracteres) - Explica el hook y por qué es irresistible
3. **Razón de viralidad** - Análisis crítico de por qué este momento alcanzará 100k+ vistas. Menciona triggers psicológicos específicos (curiosidad, shock, emoción, controversia, valor educativo)
4. **Probabilidad de viralidad** (70-100) - Solo clips con 70%+ tienen potencial real. Sé estricto.
5. **Tiempo de inicio** en segundos (preciso al decimal)
6. **Tiempo de fin** en segundos (preciso al decimal)

CRITERIOS VIRALES OBLIGATORIOS:
- Hook en los primeros 3 segundos del clip
- Momento de alta emoción, sorpresa o valor
- Potencial de "rewatch" o compartir
- Alineado con el estado de ánimo de la campaña
- Duración óptima: 15-60 segundos

Si el video NO cumple el estándar de 100k+ views, genera máximo 1-2 clips y sé honesto sobre sus limitaciones.

IMPORTANTE: Responde SOLO con un JSON válido en este formato exacto:
{
  "clips": [
    {
      "title": "Título del clip",
      "description": "Descripción breve",
      "viralReason": "Análisis crítico de viralidad con triggers psicológicos específicos",
      "viralityProbability": 85,
      "startTime": 10.5,
      "endTime": 25.3
    }
  ]
}

No agregues texto adicional, solo el JSON.
`;

    const result = await model.generateContent([
      {
        inlineData: {
          mimeType: 'video/mp4',
          data: base64Video
        }
      },
      { text: prompt }
    ]);

    const response = result.response;
    const text = response.text();

    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No se pudo extraer JSON de la respuesta de Gemini');
    }

    const analysis: VideoAnalysisResult = JSON.parse(jsonMatch[0]);

    // Validate and sanitize clips
    analysis.clips = analysis.clips.map(clip => ({
      title: clip.title.substring(0, 60),
      description: clip.description.substring(0, 150),
      viralReason: clip.viralReason,
      viralityProbability: Math.min(100, Math.max(0, clip.viralityProbability)),
      startTime: Math.max(0, clip.startTime),
      endTime: Math.max(0, clip.endTime)
    }));

    return analysis;
  } catch (error) {
    console.error('Error analyzing video with Gemini:', error);
    throw new Error('Failed to analyze video with Gemini AI');
  }
}
