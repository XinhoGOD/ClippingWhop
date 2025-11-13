import mongoose, { Document, Schema } from 'mongoose';

export interface IVideo extends Document {
  campaignId: mongoose.Types.ObjectId;
  fileName: string;
  filePath: string;
  fileSize: number;
  duration: number;
  status: 'uploaded' | 'analyzing' | 'analyzed' | 'processing' | 'completed' | 'error';
  errorMessage?: string;
  createdAt: Date;
  updatedAt: Date;
}

const VideoSchema = new Schema<IVideo>(
  {
    campaignId: {
      type: Schema.Types.ObjectId,
      ref: 'Campaign',
      required: true
    },
    fileName: {
      type: String,
      required: true
    },
    filePath: {
      type: String,
      required: true
    },
    fileSize: {
      type: Number,
      required: true
    },
    duration: {
      type: Number,
      default: 0
    },
    status: {
      type: String,
      enum: ['uploaded', 'analyzing', 'analyzed', 'processing', 'completed', 'error'],
      default: 'uploaded'
    },
    errorMessage: {
      type: String
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model<IVideo>('Video', VideoSchema);
