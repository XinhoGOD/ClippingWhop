import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { campaignApi } from '../services/api';

export default function CreateCampaignPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [requirements, setRequirements] = useState('');
  const [mood, setMood] = useState('Emocional');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !requirements.trim()) {
      setError('Por favor completa todos los campos');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await campaignApi.create({ name, requirements, mood });
      navigate(`/campaigns/${response.data.campaign._id}`);
    } catch (err: any) {
      setError(err.response?.data?.details || 'Error al crear la campaña');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link
          to="/campaigns"
          className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white">Nueva Campaña</h1>
          <p className="text-slate-400 mt-1">Crea una nueva campaña de clipping</p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-900/20 border border-red-700 rounded-lg p-4 flex items-center space-x-3">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <p className="text-red-300">{error}</p>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 space-y-6">
        <div className="space-y-2">
          <label htmlFor="name" className="block text-sm font-medium text-slate-300">
            Nombre de la Campaña *
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej: Videos de Entrevistas Q4 2025"
            className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            required
            maxLength={100}
          />
          <p className="text-xs text-slate-500">{name.length}/100 caracteres</p>
        </div>

        <div className="space-y-2">
          <label htmlFor="requirements" className="block text-sm font-medium text-slate-300">
            Requisitos de la Campaña *
          </label>
          <textarea
            id="requirements"
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            placeholder="Describe qué tipo de contenido viral estás buscando. Ejemplo: Momentos emotivos, reacciones sorprendentes, frases impactantes, tips valiosos..."
            className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent h-40 resize-none"
            required
            maxLength={2000}
          />
          <p className="text-xs text-slate-500">{requirements.length}/2000 caracteres</p>
          <p className="text-xs text-slate-400 mt-2">
            💡 Tip: Sé específico sobre el tipo de contenido que buscas. Esto ayudará a la IA a identificar mejores clips.
          </p>
        </div>

        <div className="space-y-2">
          <label htmlFor="mood" className="block text-sm font-medium text-slate-300">
            Estado de Ánimo / Emoción Objetivo *
          </label>
          <select
            id="mood"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="Emocional">😢 Emocional</option>
            <option value="Motivacional">💪 Motivacional</option>
            <option value="Felicidad">😊 Felicidad</option>
            <option value="Inspirador">✨ Inspirador</option>
            <option value="Sorpresa">😲 Sorpresa</option>
            <option value="Educativo">🎓 Educativo</option>
            <option value="Humor">😂 Humor</option>
            <option value="Controversial">🔥 Controversial</option>
            <option value="Nostálgico">🌅 Nostálgico</option>
            <option value="Épico">⚡ Épico</option>
          </select>
          <p className="text-xs text-slate-400 mt-2">
            🎯 Los clips se seleccionarán específicamente para evocar esta emoción
          </p>
        </div>

        <div className="flex space-x-4 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-primary-600 hover:to-primary-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Creando...</span>
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                <span>Crear Campaña</span>
              </>
            )}
          </button>
          <Link
            to="/campaigns"
            className="px-6 py-3 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition-colors"
          >
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
}
