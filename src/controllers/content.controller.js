import {
  createContent,
  getProfileContent
} from "../services/content.service.js";

export const uploadContent = async (req, res, next) => {
  try {
    const { type, text, profileId } = req.body;

    const content = await createContent({
      profileId,
      type,
      text,
      fileUrl: req.file?.path
    });

    res.status(201).json({
      success: true,
      data: content
    });
  } catch (error) {
    next(error);
  }
};

export const getPublicProfile = async (req, res, next) => {
  try {
    const { profileId } = req.params;

    const content = await getProfileContent(profileId);

    res.status(200).json({
      success: true,
      profileId,
      items: content
    });
  } catch (error) {
    next(error);
  }
};
