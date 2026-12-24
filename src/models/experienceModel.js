import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      required: [true, "Role is required"],
      trim: true,
    },
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },
    type: {
      type: String,
      trim: true,
      default: "Internship", // e.g., "Internship", "Full-time", "Freelance"
    },
    period: {
      type: String,
      required: [true, "Period is required"],
      trim: true, // e.g., "Jun 2023 – Aug 2023"
    },
    duration: {
      type: String,
      trim: true,
      default: "", // e.g., "3 mos"
    },
    location: {
      type: String,
      trim: true,
      default: "", // e.g., "Bengaluru, Karnataka, India"
    },
    mode: {
      type: String,
      trim: true,
      default: "Remote", // e.g., "Remote", "Hybrid", "On-site"
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    skills: {
      type: [String],
      default: [],
    },
    attachmentLabel: {
      type: String,
      trim: true,
      default: "",
    },
    attachmentUrl: {
      type: String,
      trim: true,
      default: "", // e.g., "/experience/Swami Integrator and Consultants.pdf"
    },
  },
  {
    timestamps: true,
  }
);

const Experience =
  mongoose.models.experiences ||
  mongoose.model("experiences", experienceSchema);

export default Experience;