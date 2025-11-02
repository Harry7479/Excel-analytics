import { useEffect, useState } from "react";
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

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const HistoryPage = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("chat-user"));
const userId = user?._id;
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/data/${userId}`);
        setResults(res.data || []);
      } catch (err) {
        console.error("Failed to fetch history:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-700">
        <p className="text-lg font-semibold animate-pulse">Loading your analysis history...</p>
      </div>
    );

  if (results.length === 0)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-600">
        <p className="text-xl font-semibold">No history found. Try analyzing some data first!</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 py-10 px-6">
      <h2 className="text-3xl font-bold text-center text-indigo-700 mb-10">
        📊 Your Analysis History
      </h2>

      <div className="max-w-6xl mx-auto space-y-6">
        {results.map((item) => {
          const dataValues = item.cells?.map((v) => parseFloat(v)) || [];
          const chartData = {
            labels: dataValues.map((_, i) => `Cell ${i + 1}`),
            datasets: [
              {
                label: item.aggregator || "Data",
                data: dataValues,
                borderColor: "#4f46e5",
                backgroundColor: "rgba(79,70,229,0.15)",
                tension: 0.3,
              },
            ],
          };

          return (
            <div
              key={item._id}
              className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-2xl transition-all duration-300"
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="mb-3 md:mb-0">
                  <h3 className="text-xl font-semibold text-gray-800">
                    🧮 {item.aggregator}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Analyzed on {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="text-indigo-600 text-sm font-medium bg-indigo-100 px-3 py-1 rounded-full">
                  {item.aggregator}
                </div>
              </div>

              {/* Chart Section */}
              <div className="mt-6">
                {dataValues.length > 0 ? (
                  <Line data={chartData} />
                ) : (
                  <p className="text-gray-500 text-center py-6">
                    No data available for this chart.
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HistoryPage;
