import mongoose, { Schema } from 'mongoose';

const ProjectSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: String,
    features: [String],
    tools: [String],
    githubUrl: String,
    demoUrl: String,
    images: [
      {
        url: String,
        caption: String,
      },
    ],
  },
  { timestamps: true }
);

export const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema);
