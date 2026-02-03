import mongoose from "mongoose";

const contentSchema = new mongoose.Schema(
  {
    profileId: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ["text", "file"],
      required: true
    },
    textContent: String,
    fileUrl: String,
    status: {
      type: String,
      enum: ["active", "failed"],
      default: "active"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Content", contentSchema);
