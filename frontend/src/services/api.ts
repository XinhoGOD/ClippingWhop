import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

export interface Campaign {
  _id: string;
  name: string;
  requirements: string;
  mood?: string;
  status: 'draft' | 'active' | 'completed';
  createdAt: string;
  updatedAt: string;
}

export interface Video {
  _id: string;
  campaignId: string;
  fileName: string;
  filePath: string;
  fileSize: number;
  duration: number;
  status: 'uploaded' | 'analyzing' | 'analyzed' | 'processing' | 'completed' | 'error';
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Clip {
  _id: string;
  videoId: string;
  campaignId: string;
  title: string;
  description: string;
  viralReason: string;
  viralityProbability: number;
  startTime: number;
  endTime: number;
  duration: number;
  outputPath?: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
}

// Campaign API
export const campaignApi = {
  getAll: () => api.get<{ campaigns: Campaign[] }>('/campaigns'),
  getById: (id: string) => api.get<{ campaign: Campaign }>(`/campaigns/${id}`),
  create: (data: { name: string; requirements: string; mood?: string }) => 
    api.post<{ campaign: Campaign }>('/campaigns', data),
  update: (id: string, data: { name: string; requirements: string; mood?: string }) => 
    api.put<{ campaign: Campaign }>(`/campaigns/${id}`, data),
  delete: (id: string) => api.delete(`/campaigns/${id}`),
  getVideos: (id: string) => api.get<{ videos: Video[] }>(`/campaigns/${id}/videos`),
  getClips: (id: string) => api.get<{ clips: Clip[] }>(`/campaigns/${id}/clips`)
};

// Video API
export const videoApi = {
  upload: (campaignId: string, file: File, onProgress?: (progress: number) => void) => {
    const formData = new FormData();
    formData.append('video', file);
    formData.append('campaignId', campaignId);

    return api.post<{ video: Video }>('/videos/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total && onProgress) {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(progress);
        }
      }
    });
  },
  getById: (id: string) => api.get<{ video: Video }>(`/videos/${id}`),
  analyze: (id: string) => api.post<{ video: Video }>(`/videos/${id}/analyze`),
  delete: (id: string) => api.delete(`/videos/${id}`)
};

// Clip API
export const clipApi = {
  getById: (id: string) => api.get<{ clip: Clip }>(`/clips/${id}`),
  process: (id: string) => api.post<{ clip: Clip }>(`/clips/${id}/process`),
  delete: (id: string) => api.delete(`/clips/${id}`),
  download: (id: string) => `/api/clips/${id}/download`
};

export default api;
