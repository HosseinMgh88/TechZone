import "../../Styles/Dashboard.css";

import { FiBox, FiShoppingBag, FiUsers, FiDollarSign } from "react-icons/fi";

import RevenueChart from "./RevenueChart";
import { useEffect, useState } from "react";
import RecentOrders from "./RecentOrders";

function Dashboard() {
  const [statsData, setStatsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getStatsData = async () => {
    try {
      setLoading(true);
      setError(null)
      const response = await fetch("http://localhost:5182/api/admin/dashboard", {
        credentials: "include"
      });
      const data = await response.json();

if (!response.ok) {
  throw new Error(`Request failed with status: ${response.status}`);
}
      setStatsData(data);
    } catch {
      setError("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getStatsData();
  }, []);

  const statistics = [
    {
      title: "Total Products",
      value: statsData?.totalProducts,
      description: "+4 this month",
      icon: <FiBox />,
    },
    {
      title: "Total Orders",
      value: statsData?.totalOrders,
      description: "+2 this week",
      icon: <FiShoppingBag />,
    },
    {
      title: "Total Users",
      value: statsData?.totalUsers,
      description: "+2 this month",
      icon: <FiUsers />,
    },
    {
      title: "Total Revenue",
      value: "$" + statsData?.totalRevenue?.toLocaleString(),
      description: "+15% this month",
      icon: <FiDollarSign />,
    },
  ];

  return (
    <section className="dashboard">
      <div className="section-heading">
        <h2>Dashboard</h2>
        <p>Welcome back, Admin. Here's what's happening today.</p>
        <hr className="line" />
      </div>

      {loading && (
        <div className="loading-box">
          <div className="loading-circle">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <h2>Loading Dashboard...</h2>
        </div>
      )}

      {error && (
        <div className="error-box">
          <h2>{error}</h2>
          <button onClick={getStatsData}>Try Again</button>
        </div>
      )}

      {loading === false && (
        <>
          <div className="statistics-cards">
            {statistics.map((stat, i) => {
              const Icon = stat.icon;

              return (
                <div className="card" key={i}>
                  <div className="card-icon">
                    <span>{Icon}</span>
                  </div>

                  <div className="card-info">
                    <h3>{stat.title}</h3>
                    <strong>{stat.value}</strong>
                    <p>{stat.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <RevenueChart />
          <RecentOrders/>
        </>
      )}
    </section>
  );
}

export default Dashboard;
