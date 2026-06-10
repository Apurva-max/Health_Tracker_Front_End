import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import Calendar from 'react-calendar';
import "react-calendar/dist/Calendar.css"

const Dashboard = () => {
  const history =
    JSON.parse(localStorage.getItem("healthData")) || [];

  const chartData = [...history]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(-7)
    .map((item) => ({
      date: item.date,
      steps: Number(item.steps),
      water: Number(item.water),
      calories: Number(item.calories),
    }));

  // ---------- STREAK ----------
  function calculateStreak(data) {
    if (data.length === 0) return 0;

    let streak = 1;

    for (let i = data.length - 1; i > 0; i--) {
      const current = new Date(data[i].date);
      const previous = new Date(data[i - 1].date);

      const diff =
        (current - previous) /
        (1000 * 60 * 60 * 24);

      if (diff === 1) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  }

  const currentStreak = calculateStreak(history);

  // ---------- GOALS ----------
  const targetSteps = 3000;
  const targetWater = 9;
  const targetCalories = 200;

  const latest =
    history.length > 0
      ? history[history.length - 1]
      : null;

  // ---------- BADGES ----------
  const badges = [];

  if (currentStreak >= 1)
    badges.push("🥉 Beginner");

  if (currentStreak >= 3)
    badges.push("💪 Consistent");

  if (currentStreak >= 7)
    badges.push("🔥 7-Day Streak");

  if (
    latest &&
    Number(latest.water) >= targetWater
  ) {
    badges.push("💧 Water Master");
  }

  if (
    latest &&
    Number(latest.steps) >= targetSteps &&
    Number(latest.calories) >= targetCalories
  ) {
    badges.push("🏅 Goal Crusher");
  }

const tips = [
  "Drink at least 8 glasses of water.",
  "Take a 10-minute walk after meals.",
  "Stretch your body every morning.",
  "Sleep at least 7-8 hours.",
  "Avoid sugary drinks.",
]

const ranDomTips = tips[Math.floor(Math.random() * tips.length)]

// .......................MONTHLY CALENDAR VIEW........................

const tileClassName = ({ date }) => {
  const dayData = history.find(
    (item) =>
      item.date ===
      date.toISOString().split("T")[0]
  );

  if (!dayData) return "";

  const completed =
    Number(dayData.steps) >= targetSteps &&
    Number(dayData.water) >= targetWater &&
    Number(dayData.calories) >= targetCalories;

  if (completed) {
    return "green-day";
  }

  if (
    Number(dayData.steps) > 0 ||
    Number(dayData.water) > 0 ||
    Number(dayData.calories) > 0
  ) {
    return "yellow-day";
  }

  return "red-day";
};

// ..................................PERSONAL RANKING....................................

const stepPercent = latest ? (Number(latest.steps) / targetSteps) * 100 : 0;
const waterPercent = latest ? (Number(latest.water) / targetWater) * 100 : 0;
const caloriePercent = latest ? (Number(latest.calories) / targetCalories) * 100 : 0;

const overall = (stepPercent + waterPercent + caloriePercent ) / 3;

let rank = "";

if(overall <= 30) rank = "🔴 Begginer";
else if(overall <= 70) rank = "🟡 Intermediate";
else rank = "🟢 Advanced";

return (
  <div className="dashboard">

    <h1 className="dashboard-title">
      🏋️ Fitness Dashboard
    </h1>

    {/* Top Cards */}
    <div className="top-section">

      <div className="card">
        <h2>🎯 Today's Performance</h2>

        <p>Steps: {stepPercent.toFixed(0)}%</p>
        <p>Water: {waterPercent.toFixed(0)}%</p>
        <p>Calories: {caloriePercent.toFixed(0)}%</p>

        <h3>Overall: {overall.toFixed(0)}%</h3>
      </div>

      <div className="card">
        <h2>🏆 Personal Ranking</h2>

        <h1>{rank}</h1>

        <p>
          Overall Score:
          {overall.toFixed(1)}%
        </p>
      </div>

    </div>

    {/* Chart */}

    <div className="card chart-card">
      <h2>📈 Weekly Progress</h2>

      <LineChart
        width={900}
        height={350}
        data={chartData}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />

        <Line
          type="monotone"
          dataKey="steps"
          stroke="#3b82f6"
        />

        <Line
          type="monotone"
          dataKey="water"
          stroke="#06b6d4"
        />

        <Line
          type="monotone"
          dataKey="calories"
          stroke="#ef4444"
        />
      </LineChart>
    </div>

    {/* Stats */}

    <div className="stats-grid">

      <div className="card">
        <h2>🔥 Streak</h2>

        <h1>{currentStreak}</h1>

        <p>Days</p>
      </div>

      <div className="card">
        <h2>🏅 Achievements</h2>

        {badges.map((badge, index) => (
          <p key={index}>{badge}</p>
        ))}
      </div>

      <div className="card tip-card">
        <h2>💡 Tip Of The Day</h2>

        <p>{ranDomTips}</p>
      </div>

    </div>

    {/* Calendar */}

    <div className="card">
      <h2>🗓 Monthly Progress</h2>

      <Calendar
        tileClassName={tileClassName}
      />
    </div>

  </div>
);
};

export default Dashboard;