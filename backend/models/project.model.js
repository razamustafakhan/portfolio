import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
    },

    subTitle: {
      type: String,
    },

    description: {
      type: String,
    },

    category: {
      type: String,
    },

    technologies: {
      type: String,
    },

    githubUrl: {
      type: String,
    },

    liveUrl: {
      type: String,
    },

    featured: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: ["Draft", "Published"],
      default: "Published",
    },
  },
  {
    timestamps: true,
  },
);

const Project = mongoose.model("Project", projectSchema);

export default Project;
