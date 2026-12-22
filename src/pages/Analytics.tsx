
import { useState } from "react";
import type { CSSProperties } from "react";
import { motion } from "framer-motion";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LineChart,
  Line,
  AreaChart,
  Area,
} from "recharts";

import {
  Users,
  Eye,
  TrendingUp,
  Wallet,
  Sparkles,
  Activity,
  ArrowUpRight,
  CalendarDays,
  ChartNoAxesCombined,
} from "lucide-react";

// SAMPLE DATA
const userData = [
  { month: "Jan", users: 400 },
  { month: "Feb", users: 650 },
  { month: "Mar", users: 550 },
  { month: "Apr", users: 900 },
  { month: "May", users: 750 },
  { month: "Jun", users: 1200 },
  { month: "Jul", users: 1050 },
  { month: "Aug", users: 1450 },
  { month: "Sep", users: 1300 },
  { month: "Oct", users: 1700 },
  { month: "Nov", users: 1550 },
  { month: "Dec", users: 1900 },
];

const revenueData = [
  { month: "Jan", revenue: 1200 },
  { month: "Feb", revenue: 1800 },
  { month: "Mar", revenue: 1500 },
  { month: "Apr", revenue: 2400 },
  { month: "May", revenue: 2000 },
  { month: "Jun", revenue: 3200 },
  { month: "Jul", revenue: 2800 },
  { month: "Aug", revenue: 3800 },
  { month: "Sep", revenue: 3500 },
  { month: "Oct", revenue: 4200 },
  { month: "Nov", revenue: 4700 },
  { month: "Dec", revenue: 5400 },
];

const activityData = [
  { day: "Mon", analysis: 35 },
  { day: "Tue", analysis: 55 },
  { day: "Wed", analysis: 45 },
  { day: "Thu", analysis: 75 },
  { day: "Fri", analysis: 60 },
  { day: "Sat", analysis: 90 },
  { day: "Sun", analysis: 80 },
];

const tooltipStyle = {
  backgroundColor: "var(--vx-surface-raised)",
  border: "1px solid rgba(194,151,109,0.35)",
  borderRadius: "12px",
  color: "var(--vx-text)",
};

function Analytics() {
  const [period, setPeriod] = useState("12M");

  const visibleUsers =
    period === "6M" ? userData.slice(-6) : userData;

  const visibleRevenue =
    period === "6M" ? revenueData.slice(-6) : revenueData;

  const cards = [
    {
      title: "Total Visitors",
      value: "12,450",
      change: "+12.5%",
      icon: <Users size={22} />,
      color: "var(--vx-secondary)",
      bg: "rgba(145,169,155,0.15)",
    },
    {
      title: "Page Views",
      value: "28,900",
      change: "+18.2%",
      icon: <Eye size={22} />,
      color: "var(--vx-accent)",
      bg: "rgba(185,140,96,0.15)",
    },
    {
      title: "Growth Rate",
      value: "+24%",
      change: "+8.4%",
      icon: <TrendingUp size={22} />,
      color: "var(--vx-success)",
      bg: "rgba(145,169,155,0.15)",
    },
    {
      title: "Total Revenue",
      value: "₹5,400",
      change: "+15.3%",
      icon: <Wallet size={22} />,
      color: "#cb9c6e",
      bg: "rgba(234,88,12,0.15)",
    },
  ];

  return (
    <div style={pageStyle}>
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={headerStyle}
      >
        <div>
          <p style={eyebrowStyle}>VISIONX INTELLIGENCE</p>

          <h1 style={headingStyle}>
            Analytics <span className="gradient-text">Overview</span>
          </h1>

          <p style={descriptionStyle}>
            Track your VisionX performance, growth and insights.
          </p>
        </div>

        <div style={statusBadge}>
          <Activity size={17} color="var(--vx-success)" />
          <span>Analytics Dashboard</span>
          <span style={liveDot} />
        </div>
      </motion.div>

      {/* STATISTICS */}
      <div style={statsGrid}>
        {cards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.45 }}
            whileHover={{ y: -7, scale: 1.015 }}
            style={statCard}
          >
            <div style={statTop}>
              <span style={statLabel}>{card.title}</span>

              <div
                style={{
                  ...statIcon,
                  background: card.bg,
                  color: card.color,
                }}
              >
                {card.icon}
              </div>
            </div>

            <h2 style={statValue}>{card.value}</h2>

            <div style={statChange}>
              <ArrowUpRight size={16} />
              <strong>{card.change}</strong>
              <span style={mutedText}>vs last month</span>
            </div>

            <div style={progressTrack}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${65 + index * 8}%` }}
                transition={{ delay: 0.4 + index * 0.1, duration: 1 }}
                style={{
                  ...progressBar,
                  background: card.color,
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* CHART SECTION HEADER */}
      <div style={sectionHeader}>
        <div>
          <h2 style={sectionTitle}>
            <ChartNoAxesCombined size={21} color="var(--vx-accent)" />
            Performance Analytics
          </h2>
          <p style={descriptionStyle}>
            Explore your growth and revenue trends.
          </p>
        </div>

        <div style={filterContainer}>
          <CalendarDays size={16} color="var(--vx-accent)" />

          {["6M", "12M"].map((item) => (
            <button
              key={item}
              onClick={() => setPeriod(item)}
              style={{
                ...filterButton,
                ...(period === item ? activeFilter : {}),
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* CHARTS ROW 1 */}
      <div style={chartsGrid}>
        {/* USERS CHART */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={chartCard}
        >
          <h3 style={chartTitle}>Monthly Active Users</h3>
          <p style={chartSubtitle}>
            User growth throughout the year
          </p>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={visibleUsers}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--vx-surface-hover)"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                stroke="var(--vx-muted)"
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                stroke="var(--vx-muted)"
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                contentStyle={tooltipStyle}
                cursor={{ fill: "rgba(185,140,96,0.08)" }}
              />

              <Bar
                dataKey="users"
                name="Users"
                fill="var(--vx-brand-fill)"
                radius={[7, 7, 0, 0]}
                animationDuration={1200}
              />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* REVENUE CHART */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={chartCard}
        >
          <h3 style={chartTitle}>Revenue Growth</h3>
          <p style={chartSubtitle}>
            Monthly revenue performance in rupees
          </p>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={visibleRevenue}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--vx-surface-hover)"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                stroke="var(--vx-muted)"
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                stroke="var(--vx-muted)"
                tick={{ fontSize: 11 }}
                tickFormatter={(value) => `₹${value}`}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value) => [`₹${value}`, "Revenue"]}
              />

              <Line
                type="monotone"
                dataKey="revenue"
                stroke="var(--vx-success)"
                strokeWidth={3}
                dot={{ fill: "var(--vx-success)", r: 4 }}
                activeDot={{ r: 7, stroke: "var(--vx-text)", strokeWidth: 2 }}
                animationDuration={1400}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* CHARTS ROW 2 */}
      <div style={chartsGrid}>
        {/* AI ACTIVITY */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={chartCard}
        >
          <div style={chartHeading}>
            <Sparkles color="var(--vx-accent)" size={22} />
            <h3 style={chartTitle}>AI Analysis Activity</h3>
          </div>

          <p style={chartSubtitle}>
            Weekly AI analysis usage
          </p>

          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={activityData}>
              <defs>
                <linearGradient
                  id="activityGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="var(--vx-secondary)"
                    stopOpacity={0.4}
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--vx-secondary)"
                    stopOpacity={0.02}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--vx-surface-hover)"
                vertical={false}
              />

              <XAxis
                dataKey="day"
                stroke="var(--vx-muted)"
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                stroke="var(--vx-muted)"
                axisLine={false}
                tickLine={false}
              />

              <Tooltip contentStyle={tooltipStyle} />

              <Area
                type="monotone"
                dataKey="analysis"
                name="Analyses"
                stroke="var(--vx-secondary)"
                fill="url(#activityGradient)"
                strokeWidth={3}
                animationDuration={1300}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* PERFORMANCE SUMMARY */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            ...chartCard,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <h3 style={chartTitle}>Performance Summary</h3>

          <p style={chartSubtitle}>
            VisionX workspace overview
          </p>

          {[
            {
              name: "Active Users",
              value: "12,450 users",
              icon: <Users size={20} color="var(--vx-secondary)" />,
            },
            {
              name: "Total Views",
              value: "28,900 views",
              icon: <Eye size={20} color="var(--vx-accent)" />,
            },
            {
              name: "AI Activities",
              value: "440 analyses",
              icon: <Sparkles size={20} color="#c8a265" />,
            },
            {
              name: "Revenue",
              value: "₹5,400 earned",
              icon: <Wallet size={20} color="#cb9c6e" />,
            },
          ].map((item, index) => (
            <motion.div
              key={item.name}
              whileHover={{ x: 5 }}
              style={summaryItem}
            >
              <div style={summaryIcon}>{item.icon}</div>

              <div style={{ flex: 1 }}>
                <strong style={{ fontSize: "13px" }}>
                  {item.name}
                </strong>
                <p style={summaryText}>{item.value}</p>
              </div>

              <ArrowUpRight
                color="var(--vx-success)"
                size={19}
                style={{ opacity: index === 2 ? 0.5 : 1 }}
              />
            </motion.div>
          ))}

          <div style={infoBox}>
            <Activity size={16} />
            All figures shown are sample dashboard data.
          </div>
        </motion.div>
      </div>

      {/* FOOTER */}
      <div style={footerStyle}>
        <span>VISIONX ANALYTICS</span>
        <span>Powered by VisionX Intelligence ✨</span>
      </div>
    </div>
  );
}

// STYLES

const pageStyle: CSSProperties = {
  padding: "30px",
  minHeight: "100vh",
  color: "var(--vx-text)",
  background: "transparent",
};

const headerStyle: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "20px",
};

const eyebrowStyle: CSSProperties = {
  color: "var(--vx-accent)",
  fontSize: "11px",
  letterSpacing: "2px",
  fontWeight: 800,
};

const headingStyle: CSSProperties = {
  fontSize: "clamp(25px, 4vw, 32px)",
  fontWeight: 800,
  margin: "10px 0",
};

const descriptionStyle: CSSProperties = {
  color: "var(--vx-muted)",
  fontSize: "13px",
  marginTop: "7px",
};

const statusBadge: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "12px 17px",
  borderRadius: "12px",
  background: "var(--vx-surface-raised)",
  border: "1px solid var(--vx-border)",
  color: "var(--vx-accent-soft)",
  fontSize: "12px",
};

const liveDot: CSSProperties = {
  width: "7px",
  height: "7px",
  borderRadius: "50%",
  background: "var(--vx-success)",
  boxShadow: "0 0 10px var(--vx-success)",
};

const statsGrid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))",
  gap: "18px",
  marginTop: "30px",
};

const statCard: CSSProperties = {
  background: "var(--vx-surface)",
  border: "1px solid rgba(185,140,96,0.2)",
  borderRadius: "17px",
  padding: "22px",
  minWidth: 0,
  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
};

const statTop: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const statLabel: CSSProperties = {
  color: "var(--vx-muted)",
  fontSize: "13px",
};

const statIcon: CSSProperties = {
  width: "44px",
  height: "44px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "12px",
};

const statValue: CSSProperties = {
  fontSize: "28px",
  fontWeight: 800,
  margin: "20px 0 12px",
};

const statChange: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "5px",
  color: "var(--vx-success)",
  fontSize: "12px",
};

const mutedText: CSSProperties = {
  color: "var(--vx-subtle)",
  marginLeft: "3px",
};

const progressTrack: CSSProperties = {
  width: "100%",
  height: "4px",
  background: "var(--vx-surface-hover)",
  borderRadius: "10px",
  marginTop: "19px",
  overflow: "hidden",
};

const progressBar: CSSProperties = {
  height: "100%",
  borderRadius: "10px",
};

const sectionHeader: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "15px",
  marginTop: "35px",
  marginBottom: "18px",
};

const sectionTitle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  fontSize: "19px",
  fontWeight: 700,
};

const filterContainer: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  padding: "6px",
  border: "1px solid var(--vx-surface-hover)",
  background: "var(--vx-surface-raised)",
  borderRadius: "10px",
};

const filterButton: CSSProperties = {
  border: "none",
  background: "transparent",
  color: "var(--vx-muted)",
  padding: "7px 12px",
  borderRadius: "7px",
  fontSize: "12px",
};

const activeFilter: CSSProperties = {
  background: "var(--vx-brand-fill)",
  color: "var(--vx-text)",
};

const chartsGrid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,400px),1fr))",
  gap: "20px",
  marginTop: "20px",
};

const chartCard: CSSProperties = {
  background: "var(--vx-surface-raised)",
  border: "1px solid var(--vx-surface-hover)",
  borderRadius: "17px",
  padding: "23px",
  minWidth: 0,
  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
};

const chartTitle: CSSProperties = {
  fontSize: "17px",
  margin: 0,
  color: "var(--vx-text)",
};

const chartSubtitle: CSSProperties = {
  fontSize: "12px",
  color: "var(--vx-muted)",
  marginTop: "8px",
  marginBottom: "22px",
};

const chartHeading: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
};

const summaryItem: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "13px",
  padding: "14px 0",
  borderBottom: "1px solid var(--vx-surface-hover)",
};

const summaryIcon: CSSProperties = {
  width: "42px",
  height: "42px",
  borderRadius: "11px",
  background: "var(--vx-surface-hover)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const summaryText: CSSProperties = {
  color: "var(--vx-muted)",
  fontSize: "12px",
  margin: "5px 0 0",
};

const infoBox: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  marginTop: "auto",
  padding: "14px",
  borderRadius: "12px",
  background: "rgba(185,140,96,0.12)",
  border: "1px solid rgba(185,140,96,0.15)",
  color: "var(--vx-accent-soft)",
  fontSize: "11px",
};

const footerStyle: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "10px",
  color: "var(--vx-subtle)",
  fontSize: "10px",
  letterSpacing: "1px",
  marginTop: "30px",
  padding: "18px 0",
  borderTop: "1px solid rgba(var(--vx-border-rgb), 0.07)",
};

export default Analytics;
