import express from "express";
import multer from "multer";
import { analyzeExcel,getUserResults } from "../controllers/dataAnalyze.controller.js";
import {protectRoute} from "../middleware/protectRoute.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" }); // save temporarily

router.post("/analyze",protectRoute, upload.single("file"), analyzeExcel);


// Get all results (history) for current user
router.get("/history", protectRoute, getUserResults);

export default router;
