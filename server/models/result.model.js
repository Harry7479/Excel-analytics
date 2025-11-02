// models/Result.js
import mongoose from "mongoose";

const resultSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  aggregator: { type: String, required: true },
  answer: { type: String, required: true },
  cells: { type: [String], required: true },
  coordinates: { type: [[Number]], required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Result", resultSchema);
