import { Request, Response } from 'express';
import Video from '../models/Video';
import Campaign from '../models/Campaign';
import { getVideoDuration } from '../utils/video';
import { analyzeVideoWithGemini } from '../services/gemini.service';
import Clip from '../models/Clip';
import { processClipFile } from '../services/video.service';

export const uploadVideo = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ error: 'No video file provided' });
      return;
    }

    const { campaignId } = req.body;

    if (!campaignId) {
      res.status(400).json({ error: 'Campaign ID is required' });
      return;
    }

    // Verify campaign exists
    const campaign = await Campaign.findById(campaignId);
    if (!campaign) {
      res.status(404).json({ error: 'Campaign not found' });
      return;
    }

    // Get video duration
    const duration = await getVideoDuration(req.file.path);

    const video = new Video({
      campaignId,
      fileName: req.file.originalname,
      filePath: req.file.path,
      fileSize: req.file.size,
      duration,
      status: 'uploaded'
    });

    await video.save();

    res.status(201).json({ 
      message: 'Video uploaded successfully', 
      video 
    });
  } catch (error) {
    console.error('Error uploading video:', error);
    res.status(500).json({ error: 'Failed to upload video' });
  }
};

export const getVideoById = async (req: Request, res: Response): Promise<void> => {
  try {
    const video = await Video.findById(req.params.id).populate('campaignId');
    
    if (!video) {
      res.status(404).json({ error: 'Video not found' });
      return;
    }

    res.json({ video });
  } catch (error) {
    console.error('Error fetching video:', error);
    res.status(500).json({ error: 'Failed to fetch video' });
  }
};

export const analyzeVideo = async (req: Request, res: Response): Promise<void> => {
  try {
    const video = await Video.findById(req.params.id).populate('campaignId');
    
    if (!video) {
      res.status(404).json({ error: 'Video not found' });
      return;
    }

    if (video.status !== 'uploaded') {
      res.status(400).json({ error: 'Video already analyzed or in progress' });
      return;
    }

    // Update status to analyzing
    video.status = 'analyzing';
    await video.save();

    // Start analysis in background
    analyzeVideoBackground(video);

    res.json({ 
      message: 'Video analysis started', 
      video 
    });
  } catch (error) {
    console.error('Error analyzing video:', error);
    res.status(500).json({ error: 'Failed to analyze video' });
  }
};

async function analyzeVideoBackground(video: any) {
  try {
    const campaign = video.campaignId;
    const analysisResult = await analyzeVideoWithGemini(
      video.filePath,
      campaign.requirements,
      campaign.mood || 'Emocional'
    );

    // Create clips from analysis
    const clips = await Promise.all(
      analysisResult.clips.map(async (clipData: any) => {
        const clip = new Clip({
          videoId: video._id,
          campaignId: video.campaignId._id,
          title: clipData.title,
          description: clipData.description,
          viralReason: clipData.viralReason,
          viralityProbability: clipData.viralityProbability,
          startTime: clipData.startTime,
          endTime: clipData.endTime,
          duration: clipData.endTime - clipData.startTime,
          status: 'pending'
        });
        return await clip.save();
      })
    );

    // Update video status
    video.status = 'analyzed';
    await video.save();

    // Auto-process clips
    for (const clip of clips) {
      processClipFile(clip, video.filePath).catch(console.error);
    }

    console.log(`✅ Video ${video._id} analyzed successfully. Created ${clips.length} clips.`);
  } catch (error) {
    console.error('Error in background analysis:', error);
    video.status = 'error';
    video.errorMessage = error instanceof Error ? error.message : 'Analysis failed';
    await video.save();
  }
}

export const deleteVideo = async (req: Request, res: Response): Promise<void> => {
  try {
    const video = await Video.findByIdAndDelete(req.params.id);
    
    if (!video) {
      res.status(404).json({ error: 'Video not found' });
      return;
    }

    // Delete associated clips
    await Clip.deleteMany({ videoId: req.params.id });

    res.json({ message: 'Video deleted successfully' });
  } catch (error) {
    console.error('Error deleting video:', error);
    res.status(500).json({ error: 'Failed to delete video' });
  }
};
