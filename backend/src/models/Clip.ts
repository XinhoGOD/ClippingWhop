import mongoose, { Document, Schema } from 'mongoose';

export interface IClip extends Document {
  videoId: mongoose.Types.ObjectId;
  campaignId: mongoose.Types.ObjectId;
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
  createdAt: Date;
  updatedAt: Date;
}

const ClipSchema = new Schema<IClip>(
  {
    videoId: {
      type: Schema.Types.ObjectId,
      ref: 'Video',
      required: true
    },
    campaignId: {
      type: Schema.Types.ObjectId,
      ref: 'Campaign',
      required: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    viralReason: {
      type: String,
      required: true,
      trim: true
    },
    viralityProbability: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },
    startTime: {
      type: Number,
      required: true,
      min: 0
    },
    endTime: {
      type: Number,
      required: true,
      min: 0
    },
    duration: {
      type: Number,
      required: true,
      min: 0
    },
    outputPath: {
      type: String
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'error'],
      default: 'pending'
    },
    errorMessage: {
      type: String
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model<IClip>('Clip', ClipSchema);
