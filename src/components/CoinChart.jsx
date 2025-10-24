const API_URL = import.meta.env.VITE_API_COINS_URL;
import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale,
} from "chart.js";
import "chartjs-adapter-date-fns";
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale
);
const CoinChart = ({ coinId }) => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrices = async () => {
      const res = await fetch(
        `${API_URL}/${coinId}/market_chart?vs_currency=usd&days=7`
      );

      const data = await res.json();

      const prices = data.prices.map((price) => ({ x: price[0], y: price[1] }));
      console.log(prices);
      setChartData({
        datasets: [
          {
            label: "Price(USD)",
            data: prices,
            fill: false,
            backgroundColor: "#007bff",
            borderColor: "rgba(0, 133, 255, 0.1)",
          },
        ],
      });
    };
    fetchPrices();
  }, [coinId]);

  if (loading) return <p>Loading chart...</p>;
  return (
    <div style={{ marginTop: "30px" }}>
      <Line
        data={chartData}
        options={{
          responsive: true,
          plugins: {
            legend: { display: false },
            tooltip: {
              mode: "index",
              intersect: false,
            },
          },
          scales: {
            x: {
              type: "time",
              time: {
                unit: "day",
              },
              ticks: {
                autoSkip: true,
                maxTicksLimit: 7,
              },
            },

            y: {
              ticks: {
                callback: (value) => {
                  `$${value.toLocaleString()}`;
                },
              },
            },
          },
        }}
      />
    </div>
  );
};

export default CoinChart;
