import Content from "../models/content.model.js";

export const createContent = async ({ profileId, type, text, fileUrl }) => {
  if (!profileId) {
    throw new Error("Profile ID is required");
  }

  if (type === "text" && !text) {
    throw new Error("Text content is required");
  }

  if (type === "file" && !fileUrl) {
    throw new Error("File is required");
  }

  return await Content.create({
    profileId,
    type,
    textContent: text,
    fileUrl: fileUrl?.replace(/\\/g, "/")

  });
};

export const getProfileContent = async (profileId) => {
  return await Content.find({
    profileId,
    status: "active"
  }).sort({ createdAt: -1 });
};
