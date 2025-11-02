// controllers/data.controller.js
import XLSX from "xlsx";
import fetch from "node-fetch";
import fs from "fs";
import Result from "../models/result.model.js";

export const analyzeExcel = async (req, res) => {
  try {
    // ✅ Step 1: Ensure user is authenticated
    if (!req.user || !req.user._id) {
      return res.status(401).json({ error: "Unauthorized access" });
    }

    // ✅ Step 2: Read uploaded Excel file
    const workbook = XLSX.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet);

    if (!rows.length) {
      return res.status(400).json({ error: "Excel file is empty" });
    }

    // ✅ Step 3: Convert Excel → TAPAS table
    const table = {};
    Object.keys(rows[0]).forEach((col) => {
      table[col] = rows.map((r) => String(r[col] ?? ""));
    });

    const { query } = req.body;
    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    // ✅ Step 4: Call Hugging Face API
    const hfResponse = await fetch(
      "https://api-inference.huggingface.co/models/google/tapas-large-finetuned-wtq",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: { table, query },
        }),
      }
    );

    const result = await hfResponse.json();

    // ✅ Step 5: Clean up temp file
    fs.unlinkSync(req.file.path);

    // ✅ Step 6: Auto-save result in MongoDB
    const savedResult = await Result.create({
      userId: req.user._id, // comes from your protected route middleware
      aggregator: result.aggregator || "unknown",
      answer: result.answer || JSON.stringify(result),
      cells: result.cells || [],
      coordinates: result.coordinates || [],
    });

    console.log(`✅ Result saved for user ${req.user.username}: ${savedResult._id}`);

    // ✅ Step 7: Send result to frontend
    return res.status(200).json(savedResult);
  } catch (error) {
    console.error("❌ Error during Excel analysis:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};



//  Get all past results (history) for logged-in user
export const getUserResults = async (req, res) => {
  try {
    const userId = req.params.userId;

    // Find all results for this user, latest first
    const results = await Result.find({ userId }).sort({ createdAt: -1 });

    // Convert 'cells' to numbers for frontend charts
    const processedResults = results.map(result => ({
      _id: result._id,
      userId: result.userId,
      aggregator: result.aggregator || "Aggregate",
      cells: result.cells.map(c => parseFloat(c)).filter(v => !isNaN(v)),
      createdAt: result.createdAt,
      generatedQuestion: result.generatedQuestion || "",
      parameters: result.parameters || {},
    }));

    res.status(200).json(processedResults);
  } catch (error) {
    console.error("Error fetching results:", error);
    res.status(500).json({ message: "Error fetching results" });
  }
};