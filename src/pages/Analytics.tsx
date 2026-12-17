
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid,
  LineChart, Line
} from "recharts";

import { Users, Eye, TrendingUp, Wallet } from "lucide-react";

const userData = [
  { month: "Jan", users: 40 },
  { month: "Feb", users: 65 },
  { month: "Mar", users: 55 },
  { month: "Apr", users: 90 },
  { month: "May", users: 75 },
  { month: "Jun", users: 120 },
];

const revenueData = [
  { month: "Jan", revenue: 1200 },
  { month: "Feb", revenue: 1800 },
  { month: "Mar", revenue: 1500 },
  { month: "Apr", revenue: 2400 },
  { month: "May", revenue: 2000 },
  { month: "Jun", revenue: 3200 },
];

function Analytics() {
  const cards = [
    { title: "Total Visitors", value: "12,450", icon: <Users size={25} />, color: "#2563eb", bg: "#dbeafe" },
    { title: "Page Views", value: "28,900", icon: <Eye size={25} />, color: "#9333ea", bg: "#f3e8ff" },
    { title: "Growth Rate", value: "+24%", icon: <TrendingUp size={25} />, color: "#16a34a", bg: "#dcfce7" },
    { title: "Total Revenue", value: "$5,400", icon: <Wallet size={25} />, color: "#ea580c", bg: "#ffedd5" },
  ];

  return (
    <div style={{
      padding: "30px",
      background: "#f8fafc",
      minHeight: "100vh",
    }}>

      <h1 style={{ color: "#111827" }}>Analytics Overview</h1>
      <p style={{ color: "#64748b" }}>
        Track your VisionX performance
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "20px",
        marginTop: "30px",
      }}>
        {cards.map((card) => (
          <div key={card.title} style={{
            background: "white",
            padding: "25px",
            borderRadius: "14px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
          }}>
            <div style={{
              width: "50px",
              height: "50px",
              borderRadius: "12px",
              background: card.bg,
              color: card.color,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              {card.icon}
            </div>

            <p style={{ color: "#64748b" }}>{card.title}</p>
            <h2 style={{ color: "#111827", margin: 0 }}>
              {card.value}
            </h2>
          </div>
        ))}
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "24px",
        marginTop: "30px",
      }}>

        <div style={{
          background: "white",
          padding: "25px",
          borderRadius: "16px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
        }}>
          <h2>Monthly Active Users</h2>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={userData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="users" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{
          background: "white",
          padding: "25px",
          borderRadius: "16px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
        }}>
          <h2>Revenue Growth</h2>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#16a34a"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}

export default Analytics;
