import mongoose, { Document, Schema } from 'mongoose';

export interface ICampaign extends Document {
  name: string;
  requirements: string;
  mood: string;
  createdAt: Date;
  updatedAt: Date;
  status: 'draft' | 'active' | 'completed';
}

const CampaignSchema = new Schema<ICampaign>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 100
    },
    requirements: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 2000
    },
    mood: {
      type: String,
      required: false,
      trim: true,
      maxlength: 100,
      default: 'Emocional'
    },
    status: {
      type: String,
      enum: ['draft', 'active', 'completed'],
      default: 'draft'
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model<ICampaign>('Campaign', CampaignSchema);
