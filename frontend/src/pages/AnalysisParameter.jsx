import { useLocation } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import AnalysisResult from "./AnalysisResult";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const ParameterAnalysis = () => {
  const location = useLocation();
  const { file, columns } = location.state || {};
  const [aggregate, setAggregate] = useState("sum");
  const [col1, setCol1] = useState("");
  const [col2, setCol2] = useState("");
  const [col3, setCol3] = useState("");
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  if (!columns)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 text-gray-700 text-lg">
        No columns found. Please upload a file again.
      </div>
    );

  const generateQuestion = () => {
    let q = "";
    if (aggregate === "count")
      q = `Summarize the count of ${col1} and ${col2} with respect to ${col3}`;
    else if (aggregate === "average")
      q = `How do the average value of ${col1} and ${col2} vary with respect to ${col3}`;
    else q = `How do ${col1} and ${col2} vary with respect to ${col3}`;
    setQuestion(q);
    return q;
  };

  const handleAnalyze = async () => {
    const q = generateQuestion();

    const formData = new FormData();
    formData.append("file", file);
    formData.append("query", q);

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:8000/api/data/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      console.log(res.data)
      setResult(res.data);
      
    } catch (err) {
      console.error(err);
      alert("Failed to analyze data");
    } finally {
      setLoading(false);
    }
  };

  // prepare chart data
  let chartData = null;
  if (result?.cells) {
    chartData = {
      labels: result.cells.map((_, i) => `Row ${i + 1}`),
      datasets: [
        {
          label: `${result.aggregator} values`,
          data: result.cells.map((val) => parseFloat(val)),
          borderColor: "#3b82f6",
          backgroundColor: "rgba(59, 130, 246, 0.2)",
          tension: 0.3,
        },
      ],
    };
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-10 px-6">
      <div className="w-full max-w-4xl bg-white/70 backdrop-blur-md shadow-2xl rounded-2xl p-10 border border-gray-200">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-8">
          🔍 Parameter-Based Data Analysis
        </h2>

        {/* Selection Section */}
        <div className="grid md:grid-cols-2 gap-5 mb-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Aggregate Type</label>
            <select
              className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-400"
              value={aggregate}
              onChange={(e) => setAggregate(e.target.value)}
            >
              <option value="sum">Sum</option>
              <option value="average">Average</option>
              <option value="count">Count</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Column 1</label>
            <select
              className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-400"
              value={col1}
              onChange={(e) => setCol1(e.target.value)}
            >
              <option value="">Select Column 1</option>
              {columns.map((col, idx) => (
                <option key={idx} value={col}>
                  {col}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Column 2</label>
            <select
              className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-400"
              value={col2}
              onChange={(e) => setCol2(e.target.value)}
            >
              <option value="">Select Column 2</option>
              {columns.map((col, idx) => (
                <option key={idx} value={col}>
                  {col}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Column 3</label>
            <select
              className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-400"
              value={col3}
              onChange={(e) => setCol3(e.target.value)}
            >
              <option value="">Select Column 3</option>
              {columns.map((col, idx) => (
                <option key={idx} value={col}>
                  {col}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Generated Question */}
        {question && (
          <p className="bg-blue-50 border border-blue-200 text-blue-700 p-4 rounded-lg mb-4 text-center shadow-sm">
            <span className="font-semibold">Generated Question:</span> {question}
          </p>
        )}

        {/* Analyze Button */}
        <button
          onClick={handleAnalyze}
          disabled={loading}
          className={`w-full py-3 rounded-lg text-white font-semibold text-lg transition-all ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg"
          }`}
        >
          {loading ? "Analyzing..." : "🔎 Analyze Data"}
        </button>

        {/* Chart Visualization */}
        {chartData && (
          <div className="mt-10">
            <h3 className="text-xl font-semibold text-center mb-4 text-gray-800">
              Analysis Visualization
            </h3>
            <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100">
              <Line data={chartData} />
            </div>
          </div>
        )}

        {/* API Result Section */}
        {result && (
          <div className="mt-10">
            <AnalysisResult apiResponse={result} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ParameterAnalysis;
