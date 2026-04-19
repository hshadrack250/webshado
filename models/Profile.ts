import mongoose, { Schema } from 'mongoose';

const ProfileSchema = new Schema(
  {
    name: { type: String, default: 'Shadrack' },
    title: { type: String, default: 'PCB Design Engineer / Electronics Engineer' },
    intro: String,
    bio: String,
    journey: String,
    passion: String,
    profileImage: String,
    cvFile: String,
    contact: {
      email: String,
      linkedin: String,
      github: String,
      youtube: String,
      location: String,
    },
    skills: {
      hardware: [String],
      tools: [String],
      technologies: [String],
    },
  },
  { timestamps: true }
);

export const Profile = mongoose.models.Profile || mongoose.model('Profile', ProfileSchema);
