import React from "react";
import {
  LineChart, Line,
  BarChart, Bar,
  PieChart, Pie, Cell,
  AreaChart, Area,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";

const COLORS = ["#00C49F", "#0088FE", "#FFBB28", "#FF8042", "#845EC2", "#D65DB1"];

const AnalysisResult = ({ apiResponse }) => {
  // ✅ Transform API response safely
  const data = apiResponse?.cells?.map((value, index) => ({
    name: `Row ${index + 1}`,
    value: Number(value),
  })) || [];

  // ✅ Handle empty case
  if (!data.length) {
    return (
      <div className="p-6 bg-gray-800/50 text-gray-300 rounded-2xl mt-6 text-center border border-gray-700">
        No chart data available. Please run an analysis.
      </div>
    );
  }

  // ✅ Download chart as PNG
  const downloadChart = () => {
    const svg = document.querySelector(".chart-container svg");
    if (!svg) return;

    const serializer = new XMLSerializer();
    const svgData = serializer.serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      const a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = "chart.png";
      a.click();
    };
    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  return (
    <div className="p-8 bg-gradient-to-br from-[#0d0d2b] via-[#1a1a40] to-[#0d0d2b] rounded-3xl shadow-2xl mt-8 text-white border border-white/10">
      <h2 className="text-3xl font-extrabold mb-6 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        Analysis Charts
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 chart-container">
        {/* Line Chart */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 shadow-lg hover:shadow-cyan-400/30 transition-transform duration-300 hover:-translate-y-1">
          <h3 className="text-lg font-semibold mb-2 text-cyan-300 text-center">Line Chart</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="value" stroke="#00C49F" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 shadow-lg hover:shadow-cyan-400/30 transition-transform duration-300 hover:-translate-y-1">
          <h3 className="text-lg font-semibold mb-2 text-cyan-300 text-center">Bar Chart</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#00C49F" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 shadow-lg hover:shadow-cyan-400/30 transition-transform duration-300 hover:-translate-y-1">
          <h3 className="text-lg font-semibold mb-2 text-cyan-300 text-center">Pie Chart</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" outerRadius={100} label>
                {data.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Area Chart */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 shadow-lg hover:shadow-cyan-400/30 transition-transform duration-300 hover:-translate-y-1">
          <h3 className="text-lg font-semibold mb-2 text-cyan-300 text-center">Area Chart</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#8884d8"
                fill="#8884d8"
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Radar Chart */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 shadow-lg hover:shadow-cyan-400/30 transition-transform duration-300 hover:-translate-y-1">
          <h3 className="text-lg font-semibold mb-2 text-cyan-300 text-center">Radar Chart</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={data}>
              <PolarGrid stroke="#444" />
              <PolarAngleAxis dataKey="name" stroke="#ccc" />
              <PolarRadiusAxis stroke="#ccc" />
              <Radar dataKey="value" stroke="#00C49F" fill="#00C49F" fillOpacity={0.5} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Scatter Chart */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 shadow-lg hover:shadow-cyan-400/30 transition-transform duration-300 hover:-translate-y-1">
          <h3 className="text-lg font-semibold mb-2 text-cyan-300 text-center">Scatter Chart</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart>
              <CartesianGrid stroke="#333" />
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis dataKey="value" stroke="#ccc" />
              <Tooltip />
              <Scatter data={data} fill="#FF8042" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Download Button */}
      <div className="mt-8 flex justify-center">
        <button
          onClick={downloadChart}
          className="px-6 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold rounded-xl shadow-md hover:scale-105 hover:shadow-cyan-400/40 transition-transform duration-300"
        >
          Download Chart
        </button>
      </div>
    </div>
  );
};

export default AnalysisResult;
