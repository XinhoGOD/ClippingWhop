import { Link } from 'react-router-dom';
import { Sparkles, Video, Zap, TrendingUp, Plus } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <div className="flex justify-center">
          <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-4 rounded-2xl">
            <Sparkles className="w-16 h-16 text-white" />
          </div>
        </div>
        <h1 className="text-5xl font-bold text-white">
          Descubre Clips Virales con{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
            Inteligencia Artificial
          </span>
        </h1>
        <p className="text-xl text-slate-300 max-w-3xl mx-auto">
          Analiza tus videos automáticamente con Gemini AI, identifica los momentos más virales 
          y genera clips profesionales en segundos.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <Link
            to="/campaigns/new"
            className="flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-primary-600 hover:to-primary-700 transition-all transform hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span>Crear Nueva Campaña</span>
          </Link>
          <Link
            to="/campaigns"
            className="flex items-center space-x-2 bg-slate-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-slate-600 transition-colors"
          >
            <span>Ver Campañas</span>
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 space-y-4 hover:border-primary-500 transition-colors">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-lg w-fit">
            <Video className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white">Análisis Inteligente</h3>
          <p className="text-slate-300">
            Gemini AI analiza cada segundo de tus videos para identificar los momentos con mayor potencial viral.
          </p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 space-y-4 hover:border-primary-500 transition-colors">
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-3 rounded-lg w-fit">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white">Edición Automática</h3>
          <p className="text-slate-300">
            Los clips se generan automáticamente según los timestamps identificados por la IA.
          </p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 space-y-4 hover:border-primary-500 transition-colors">
          <div className="bg-gradient-to-br from-green-500 to-green-600 p-3 rounded-lg w-fit">
            <TrendingUp className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white">Predicción de Viralidad</h3>
          <p className="text-slate-300">
            Obtén una puntuación de probabilidad de viralidad para cada clip identificado.
          </p>
        </div>
      </div>

      {/* How it works */}
      <div className="bg-slate-800/30 border border-slate-700 rounded-xl p-8 space-y-6">
        <h2 className="text-3xl font-bold text-white text-center">¿Cómo funciona?</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center space-y-3">
            <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto">
              1
            </div>
            <h4 className="text-white font-semibold">Crea una Campaña</h4>
            <p className="text-slate-400 text-sm">Define el nombre y requisitos de tu campaña</p>
          </div>
          <div className="text-center space-y-3">
            <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto">
              2
            </div>
            <h4 className="text-white font-semibold">Sube tus Videos</h4>
            <p className="text-slate-400 text-sm">Carga los videos MP4 que quieras analizar</p>
          </div>
          <div className="text-center space-y-3">
            <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto">
              3
            </div>
            <h4 className="text-white font-semibold">Análisis con IA</h4>
            <p className="text-slate-400 text-sm">Gemini identifica clips virales automáticamente</p>
          </div>
          <div className="text-center space-y-3">
            <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto">
              4
            </div>
            <h4 className="text-white font-semibold">Descarga Clips</h4>
            <p className="text-slate-400 text-sm">Obtén tus clips editados listos para publicar</p>
          </div>
        </div>
      </div>
    </div>
  );
}
