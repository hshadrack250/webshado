import mongoose, { Schema } from 'mongoose';

const MediaSchema = new Schema(
  {
    url: { type: String, required: true },
    filename: { type: String, required: true },
    caption: String,
    contentType: String,
    size: Number,
  },
  { timestamps: true }
);

export const Media = mongoose.models.Media || mongoose.model('Media', MediaSchema);
