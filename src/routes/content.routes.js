import express from "express";
import {
  uploadContent,
  getPublicProfile
} from "../controllers/content.controller.js";
import upload from "../middlewares/upload.middleware.js";

const router = express.Router();

router.post("/upload", upload.single("file"), uploadContent);

// ✅ Public Profile
router.get("/profile/:profileId", getPublicProfile);

export default router;
