import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Upload, Loader, Video as VideoIcon, Sparkles, Download, AlertCircle, RefreshCw } from 'lucide-react';
import { campaignApi, videoApi, Campaign, Video, Clip } from '../services/api';

export default function CampaignDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  const [clips, setClips] = useState<Clip[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadCampaignData();
      // Auto-refresh cada 3 segundos para mantener sincronizado
      const interval = setInterval(() => {
        loadCampaignData();
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [id]);

  const loadCampaignData = async (retryCount = 0) => {
    try {
      // Solo mostrar loading en la primera carga
      if (retryCount === 0 && !campaign) {
        setLoading(true);
      }
      const [campaignRes, videosRes, clipsRes] = await Promise.all([
        campaignApi.getById(id!),
        campaignApi.getVideos(id!),
        campaignApi.getClips(id!)
      ]);
      
      setCampaign(campaignRes.data.campaign);
      setVideos(videosRes.data.videos);
      setClips(clipsRes.data.clips);
      setError(null);
    } catch (err: any) {
      // Si es error de conexión, reintentar silenciosamente sin mostrar error
      if ((err.code === 'ERR_NETWORK' || err.code === 'ERR_CONNECTION_REFUSED') && retryCount < 5) {
        console.log(`🔄 Backend reiniciándose, reintentando... (${retryCount + 1}/5)`);
        setTimeout(() => loadCampaignData(retryCount + 1), 1500);
        return;
      }
      // Solo mostrar error si ya tenemos datos cargados (no es la primera carga)
      if (campaign) {
        console.error('Error temporal de conexión, reintentando automáticamente...');
      } else {
        setError('No se puede conectar con el servidor. Asegúrate de que el backend esté ejecutándose.');
      }
    } finally {
      if (retryCount === 0 && !campaign) {
        setLoading(false);
      }
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !id) return;

    try {
      setUploading(true);
      setUploadProgress(0);
      await videoApi.upload(id, file, setUploadProgress);
      await loadCampaignData();
      setUploadProgress(0);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Error al subir el video');
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  const handleAnalyzeVideo = async (videoId: string) => {
    try {
      await videoApi.analyze(videoId);
      await loadCampaignData();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Error al analizar el video');
      console.error(err);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { color: string; text: string; icon?: any }> = {
      uploaded: { color: 'bg-blue-600', text: 'Subido' },
      analyzing: { color: 'bg-yellow-600', text: 'Analizando...', icon: Loader },
      analyzed: { color: 'bg-green-600', text: 'Analizado' },
      processing: { color: 'bg-purple-600', text: 'Procesando...', icon: Loader },
      completed: { color: 'bg-green-600', text: 'Completado' },
      pending: { color: 'bg-slate-600', text: 'Pendiente' },
      error: { color: 'bg-red-600', text: 'Error' }
    };

    const config = statusConfig[status] || statusConfig.pending;
    const Icon = config.icon;

    return (
      <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold text-white ${config.color}`}>
        {Icon && <Icon className="w-3 h-3 animate-spin" />}
        <span>{config.text}</span>
      </span>
    );
  };

  if (loading && !campaign) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400">Campaña no encontrada</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link
          to="/campaigns"
          className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">{campaign.name}</h1>
          <p className="text-slate-400 mt-1">{campaign.requirements}</p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-900/20 border border-red-700 rounded-lg p-4 flex items-center space-x-3">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <p className="text-red-300">{error}</p>
        </div>
      )}

      {/* Upload Section */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-4">Subir Video</h2>
        <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:border-primary-500 transition-colors">
          {uploading ? (
            <div className="space-y-3">
              <Loader className="w-12 h-12 text-primary-500 mx-auto animate-spin" />
              <p className="text-white font-semibold">Subiendo video... {uploadProgress}%</p>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div 
                  className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          ) : (
            <>
              <Upload className="w-12 h-12 text-slate-500 mx-auto mb-4" />
              <p className="text-white font-semibold mb-2">Arrastra un video o haz clic para seleccionar</p>
              <p className="text-slate-400 text-sm mb-4">MP4, MOV, AVI - Máximo 500MB</p>
              <label className="inline-block bg-primary-600 text-white px-6 py-2 rounded-lg cursor-pointer hover:bg-primary-700 transition-colors">
                <input
                  type="file"
                  accept="video/mp4,video/quicktime,video/x-msvideo"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                Seleccionar Video
              </label>
            </>
          )}
        </div>
      </div>

      {/* Videos Section */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
          <VideoIcon className="w-6 h-6" />
          <span>Videos ({videos.length})</span>
        </h2>
        {videos.length === 0 ? (
          <p className="text-slate-400 text-center py-8">No hay videos aún</p>
        ) : (
          <div className="space-y-3">
            {videos.map((video) => (
              <div key={video._id} className="bg-slate-900/50 border border-slate-700 rounded-lg p-4 flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-white font-semibold">{video.fileName}</p>
                  <p className="text-slate-400 text-sm">
                    {(video.fileSize / 1024 / 1024).toFixed(2)} MB • {video.duration.toFixed(0)}s
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  {getStatusBadge(video.status)}
                  {video.status === 'uploaded' && (
                    <button
                      onClick={() => handleAnalyzeVideo(video._id)}
                      className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Analizar</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Clips Section */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-yellow-500" />
            <span>Clips Virales ({clips.length})</span>
          </h2>
          <button
            onClick={() => loadCampaignData(0)}
            disabled={loading}
            className="flex items-center space-x-2 bg-slate-700 text-white px-4 py-2 rounded-lg hover:bg-slate-600 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Actualizar</span>
          </button>
        </div>
        {clips.length === 0 ? (
          <p className="text-slate-400 text-center py-8">
            No hay clips generados aún. Sube y analiza un video para comenzar.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {clips.map((clip) => (
              <div key={clip._id} className="bg-slate-900/50 border border-slate-700 rounded-lg p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-white font-bold">{clip.title}</h3>
                    <p className="text-slate-400 text-sm mt-1">{clip.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary-400">{clip.viralityProbability}%</div>
                    <div className="text-xs text-slate-500">viral</div>
                  </div>
                </div>
                
                <div className="bg-slate-800/50 rounded p-3 space-y-1">
                  <p className="text-slate-300 text-sm"><strong>¿Por qué viral?</strong></p>
                  <p className="text-slate-400 text-sm">{clip.viralReason}</p>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">
                    {clip.startTime.toFixed(1)}s - {clip.endTime.toFixed(1)}s ({clip.duration.toFixed(1)}s)
                  </span>
                  {getStatusBadge(clip.status)}
                </div>

                {clip.status === 'completed' && clip.outputPath && (
                  <div className="flex gap-2">
                    <a
                      href={`http://localhost:3001/api/clips/${clip._id}/download`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      <VideoIcon className="w-4 h-4" />
                      <span>Ver Clip</span>
                    </a>
                    <a
                      href={`http://localhost:3001/api/clips/${clip._id}/download`}
                      download
                      className="flex-1 flex items-center justify-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>Descargar</span>
                    </a>
                  </div>
                )}
                
                {clip.status === 'pending' && (
                  <div className="flex items-center justify-center space-x-2 bg-slate-700 text-slate-400 px-4 py-2 rounded-lg">
                    <Loader className="w-4 h-4 animate-spin" />
                    <span>Esperando procesamiento...</span>
                  </div>
                )}
                
                {clip.status === 'processing' && (
                  <div className="flex items-center justify-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg">
                    <Loader className="w-4 h-4 animate-spin" />
                    <span>Procesando clip...</span>
                  </div>
                )}
                
                {clip.status === 'error' && (
                  <div className="flex items-center justify-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg">
                    <AlertCircle className="w-4 h-4" />
                    <span>Error al procesar</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
