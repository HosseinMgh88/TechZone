/* eslint-disable react-hooks/set-state-in-effect */
import {
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Line,
  CartesianGrid,
} from "recharts";

import "../../Styles/RevenueChart.css";
import { useEffect, useState } from "react";

function RevenueChart() {
  const [chartData, setChartData] = useState([]);

  const getChartData = async () => {
    const response = await fetch(
      "http://localhost:5182/api/admin/dashboard/revenue-overview", {
        credentials:"include"
      }
    );
    if (!response.ok) {
      throw new Error(`Request failed with status: ${response.status}`);
    }
    const data = await response.json();

    setChartData(data);
  };

  useEffect(() => {
    getChartData();
  }, []);

  return (
    <>
      <div className="charts">
        <div className="section-heading">
          <h2>Revenue Overview</h2>
          <p>Monthly revenue performance</p>
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height="400">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />

              <XAxis
                dataKey="month"
                tick={{
                  fill: "rgba(255, 255, 255, 0.6)",
                  fontSize: 12,
                }}
                dy={10}
              />

              <YAxis
                tick={{
                  fill: "rgba(255, 255, 255, 0.6)",
                  fontSize: 12,
                }}
                tickFormatter={(value) => `$${value / 1000}k`}
              />

              <Tooltip
                formatter={(value) => [`$${value}`, "Revenue"]}
                contentStyle={{
                  background: "rgb(10, 13, 44)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "10px",
                }}
                labelStyle={{
                  color: "rgba(255, 255, 255, 0.7)",
                }}
              />

              <Line
                dataKey="revenue"
                type="monotone"
                strokeWidth={3}
                dot={{
                  r: 5,
                  strokeWidth: 2,
                }}
                stroke="rgb(38, 96, 255)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
}

export default RevenueChart;
