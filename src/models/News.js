import mongoose from "mongoose";

const newsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    slug: {
      type: String,
      unique: true,
      index: true
    },

    rawSummary: {
      type: String
    },

    aiSummary: {
      type: String
    },

    image: {
      type: String
    },

    source: {
      type: String
    },

    sourceUrl: {
      type: String
    },

    publishedAt: {
      type: Date
    },

    status: {
      type: String,
      enum: ["draft", "pending", "published"],
      default: "pending"
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("News", newsSchema);
