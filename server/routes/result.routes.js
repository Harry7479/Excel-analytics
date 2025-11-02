// routes/result.routes.js
import express from "express";
import Result from "../models/result.model.js";
import {protectRoute} from "../middleware/protectRoute.js";
import { getUserResults } from "../controllers/dataAnalyze.controller.js";
const router = express.Router();
router.get("/:userId", getUserResults);

export default router;
