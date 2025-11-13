import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, FolderOpen, Calendar, AlertCircle, Trash2 } from 'lucide-react';
import { campaignApi, Campaign } from '../services/api';

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCampaigns();
  }, []);

  const loadCampaigns = async () => {
    try {
      setLoading(true);
      const response = await campaignApi.getAll();
      setCampaigns(response.data.campaigns);
      setError(null);
    } catch (err) {
      setError('Error al cargar las campañas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCampaign = async (e: React.MouseEvent, campaignId: string, campaignName: string) => {
    e.preventDefault(); // Prevent navigation
    e.stopPropagation();
    
    if (!confirm(`¿Estás seguro de que quieres eliminar la campaña "${campaignName}"? Esta acción no se puede deshacer.`)) {
      return;
    }

    try {
      await campaignApi.delete(campaignId);
      setCampaigns(campaigns.filter(c => c._id !== campaignId));
    } catch (err) {
      setError('Error al eliminar la campaña');
      console.error(err);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft':
        return 'bg-slate-600 text-slate-200';
      case 'active':
        return 'bg-blue-600 text-white';
      case 'completed':
        return 'bg-green-600 text-white';
      default:
        return 'bg-slate-600 text-slate-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'draft':
        return 'Borrador';
      case 'active':
        return 'Activa';
      case 'completed':
        return 'Completada';
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Campañas</h1>
          <p className="text-slate-400 mt-1">Gestiona tus proyectos de clipping</p>
        </div>
        <Link
          to="/campaigns/new"
          className="flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-primary-600 hover:to-primary-700 transition-all"
        >
          <Plus className="w-5 h-5" />
          <span>Nueva Campaña</span>
        </Link>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-900/20 border border-red-700 rounded-lg p-4 flex items-center space-x-3">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <p className="text-red-300">{error}</p>
        </div>
      )}

      {/* Campaigns List */}
      {campaigns.length === 0 ? (
        <div className="bg-slate-800/30 border border-slate-700 rounded-xl p-12 text-center">
          <FolderOpen className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No hay campañas aún</h3>
          <p className="text-slate-400 mb-6">Crea tu primera campaña para comenzar a analizar videos</p>
          <Link
            to="/campaigns/new"
            className="inline-flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Crear Primera Campaña</span>
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((campaign) => (
            <div key={campaign._id} className="relative group">
              <Link
                to={`/campaigns/${campaign._id}`}
                className="block bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-primary-500 transition-all hover:transform hover:scale-105"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2">{campaign.name}</h3>
                      <p className="text-slate-400 text-sm line-clamp-2">{campaign.requirements}</p>
                      {campaign.mood && (
                        <div className="mt-2">
                          <span className="text-xs bg-purple-600/30 text-purple-300 px-2 py-1 rounded-full">
                            {campaign.mood}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                    <div className="flex items-center space-x-2 text-slate-400 text-sm">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(campaign.createdAt).toLocaleDateString('es-ES')}</span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(campaign.status)}`}>
                      {getStatusText(campaign.status)}
                    </span>
                  </div>
                </div>
              </Link>
              <button
                onClick={(e) => handleDeleteCampaign(e, campaign._id, campaign.name)}
                className="absolute top-4 right-4 p-2 bg-red-600/80 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-700 z-10"
                title="Eliminar campaña"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
