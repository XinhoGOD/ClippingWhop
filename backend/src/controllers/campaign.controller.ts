import { Request, Response } from 'express';
import Campaign from '../models/Campaign';
import Video from '../models/Video';
import Clip from '../models/Clip';
import Joi from 'joi';

const campaignSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  requirements: Joi.string().min(10).max(2000).required(),
  mood: Joi.string().max(100).optional().default('Emocional')
});

export const createCampaign = async (req: Request, res: Response): Promise<void> => {
  try {
    const { error, value } = campaignSchema.validate(req.body);
    
    if (error) {
      res.status(400).json({ 
        error: 'Validation error', 
        details: error.details[0].message 
      });
      return;
    }

    const campaign = new Campaign(value);
    await campaign.save();

    res.status(201).json({ 
      message: 'Campaign created successfully', 
      campaign 
    });
  } catch (error) {
    console.error('Error creating campaign:', error);
    res.status(500).json({ error: 'Failed to create campaign' });
  }
};

export const getAllCampaigns = async (_req: Request, res: Response): Promise<void> => {
  try {
    const campaigns = await Campaign.find().sort({ createdAt: -1 });
    res.json({ campaigns });
  } catch (error) {
    console.error('Error fetching campaigns:', error);
    res.status(500).json({ error: 'Failed to fetch campaigns' });
  }
};

export const getCampaignById = async (req: Request, res: Response): Promise<void> => {
  try {
    const campaign = await Campaign.findById(req.params.id);
    
    if (!campaign) {
      res.status(404).json({ error: 'Campaign not found' });
      return;
    }

    res.json({ campaign });
  } catch (error) {
    console.error('Error fetching campaign:', error);
    res.status(500).json({ error: 'Failed to fetch campaign' });
  }
};

export const updateCampaign = async (req: Request, res: Response): Promise<void> => {
  try {
    const { error, value } = campaignSchema.validate(req.body);
    
    if (error) {
      res.status(400).json({ 
        error: 'Validation error', 
        details: error.details[0].message 
      });
      return;
    }

    const campaign = await Campaign.findByIdAndUpdate(
      req.params.id,
      value,
      { new: true, runValidators: true }
    );

    if (!campaign) {
      res.status(404).json({ error: 'Campaign not found' });
      return;
    }

    res.json({ message: 'Campaign updated successfully', campaign });
  } catch (error) {
    console.error('Error updating campaign:', error);
    res.status(500).json({ error: 'Failed to update campaign' });
  }
};

export const deleteCampaign = async (req: Request, res: Response): Promise<void> => {
  try {
    const campaign = await Campaign.findByIdAndDelete(req.params.id);
    
    if (!campaign) {
      res.status(404).json({ error: 'Campaign not found' });
      return;
    }

    // Also delete associated videos and clips
    await Video.deleteMany({ campaignId: req.params.id });
    await Clip.deleteMany({ campaignId: req.params.id });

    res.json({ message: 'Campaign deleted successfully' });
  } catch (error) {
    console.error('Error deleting campaign:', error);
    res.status(500).json({ error: 'Failed to delete campaign' });
  }
};

export const getCampaignVideos = async (req: Request, res: Response) => {
  try {
    const videos = await Video.find({ campaignId: req.params.id }).sort({ createdAt: -1 });
    res.json({ videos });
  } catch (error) {
    console.error('Error fetching campaign videos:', error);
    res.status(500).json({ error: 'Failed to fetch videos' });
  }
};

export const getCampaignClips = async (req: Request, res: Response) => {
  try {
    const clips = await Clip.find({ campaignId: req.params.id })
      .populate('videoId')
      .sort({ viralityProbability: -1 });
    res.json({ clips });
  } catch (error) {
    console.error('Error fetching campaign clips:', error);
    res.status(500).json({ error: 'Failed to fetch clips' });
  }
};
