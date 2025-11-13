import { Request, Response } from 'express';
import Clip from '../models/Clip';
import { processClipFile } from '../services/video.service';
import path from 'path';
import fs from 'fs';

export const getClipById = async (req: Request, res: Response): Promise<void> => {
  try {
    const clip = await Clip.findById(req.params.id)
      .populate('videoId')
      .populate('campaignId');
    
    if (!clip) {
      res.status(404).json({ error: 'Clip not found' });
      return;
    }

    res.json({ clip });
  } catch (error) {
    console.error('Error fetching clip:', error);
    res.status(500).json({ error: 'Failed to fetch clip' });
  }
};

export const processClip = async (req: Request, res: Response): Promise<void> => {
  try {
    const clip = await Clip.findById(req.params.id).populate('videoId');
    
    if (!clip) {
      res.status(404).json({ error: 'Clip not found' });
      return;
    }

    if (clip.status !== 'pending') {
      res.status(400).json({ error: 'Clip already processed or in progress' });
      return;
    }

    const video = clip.videoId as any;
    
    // Start processing
    clip.status = 'processing';
    await clip.save();

    // Process in background
    processClipFile(clip, video.filePath)
      .then(async (outputPath) => {
        clip.status = 'completed';
        clip.outputPath = outputPath;
        await clip.save();
      })
      .catch(async (error) => {
        console.error('Error processing clip:', error);
        clip.status = 'error';
        clip.errorMessage = error.message;
        await clip.save();
      });

    res.json({ 
      message: 'Clip processing started', 
      clip 
    });
  } catch (error) {
    console.error('Error processing clip:', error);
    res.status(500).json({ error: 'Failed to process clip' });
  }
};

export const deleteClip = async (req: Request, res: Response): Promise<void> => {
  try {
    const clip = await Clip.findByIdAndDelete(req.params.id);
    
    if (!clip) {
      res.status(404).json({ error: 'Clip not found' });
      return;
    }

    // Delete output file if exists
    if (clip.outputPath && fs.existsSync(clip.outputPath)) {
      fs.unlinkSync(clip.outputPath);
    }

    res.json({ message: 'Clip deleted successfully' });
  } catch (error) {
    console.error('Error deleting clip:', error);
    res.status(500).json({ error: 'Failed to delete clip' });
  }
};

export const downloadClip = async (req: Request, res: Response): Promise<void> => {
  try {
    const clip = await Clip.findById(req.params.id);
    
    if (!clip) {
      res.status(404).json({ error: 'Clip not found' });
      return;
    }

    if (!clip.outputPath || !fs.existsSync(clip.outputPath)) {
      res.status(404).json({ error: 'Clip file not found' });
      return;
    }

    const fileName = path.basename(clip.outputPath);
    res.download(clip.outputPath, fileName);
  } catch (error) {
    console.error('Error downloading clip:', error);
    res.status(500).json({ error: 'Failed to download clip' });
  }
};
