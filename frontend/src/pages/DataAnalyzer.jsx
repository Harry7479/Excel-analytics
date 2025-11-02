import { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";

const DataAnalyzer = () => {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!file) return alert("Please upload a file first!");

    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

      const columns = jsonData[0];
      navigate("/analysis-parameter", {
        state: { file, columns },
      });
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0d0d2b] via-[#1a1a40] to-[#0d0d2b] px-6 py-12 text-white">
      <div className="w-full max-w-lg bg-white/10 backdrop-blur-md rounded-3xl shadow-xl border border-white/20 p-8 text-center animate-fadeIn">
        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
          Data Analyzer
        </h1>
        <p className="text-gray-300 text-sm mb-6">
          Upload your Excel or CSV file to automatically extract and analyze data.
        </p>

        {/* Upload Box */}
        <label
          htmlFor="file-upload"
          className="flex flex-col items-center justify-center w-full border-2 border-dashed border-cyan-400/60 rounded-2xl py-10 cursor-pointer hover:border-cyan-300 transition-all"
        >
          <svg
            className="w-12 h-12 mb-3 text-cyan-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4v16m8-8H4"
            />
          </svg>
          <span className="text-gray-200">
            {file ? file.name : "Click to select a file"}
          </span>
          <input
            id="file-upload"
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          className="mt-8 w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold py-3 rounded-xl shadow-md hover:scale-105 hover:shadow-cyan-400/40 transition-transform duration-300"
        >
          Upload & Analyze
        </button>

        {/* Note */}
        <p className="mt-4 text-gray-400 text-xs">
          Supported formats: .xlsx, .xls, .csv
        </p>
      </div>
    </div>
  );
};

export default DataAnalyzer;
