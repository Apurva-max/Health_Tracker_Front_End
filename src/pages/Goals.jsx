import React, {useEffect, useState} from 'react'
import {CircularProgressbar, buildStyles} from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'

import {LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer} from 'recharts'

const Goals = () => {

// Fixed Goals
const stepGoal = 3000
const waterGoal = 9
const calorieGoal = 200

// Today's Data
const [current, setCurrent] = useState({
  steps: 0,
  water: 0,
  calories: 0
})

// Load Today Data
useEffect(() => {

  const loadTodayData = () => {
    const data = JSON.parse(localStorage.getItem("healthData")) || []

    const today = new Date().toISOString().split("T")[0]

    const todayData = data.find(item => item.date === today)

    if(todayData) {
      setCurrent({
        steps: todayData.steps,
        water: todayData.water,
        calories: todayData.calories
      })
    } else {
      setCurrent({
        steps: 0,
        water: 0,
        calories: 0
      })
    }
  }

  loadTodayData()

    window.addEventListener("storage", loadTodayData)

    return () => {
      window.removeEventListener("storage", loadTodayData)

    }

}, [])

const stepPercentage = Math.min((current.steps / stepGoal) * 100, 100)

const waterPercentage = Math.min((current.water / waterGoal) * 100, 100)

const caloriePercentage = Math.min((current.calories / calorieGoal) * 100, 100)

// Goal Status Section

const getStatus = (percent) => {

  if(percent >= 100)
    return "Completed"

  if(percent >=50)
    return "Almost There"

  return "Not Started"
}

// Fitness Level
const average = (stepPercentage + waterPercentage + caloriePercentage) / 3

// Weekly Dummy Data

const weeklyData = [
  {day: 'Monday', steps: 1000},
  {day: 'Tuesday', steps: 2000},
  {day: 'Wednesday', steps: 1500},
  {day: 'Thursday', steps: 2800},
  {day: 'Friday', steps: 2200},
  {day: 'Saturday', steps: 3000},
  {day: 'Sunday', steps: 2500}
]

return (
  <div className="goals-container">

    <h1 className="goals-title">
      🎯 Fitness Analytics Dashboard
    </h1>

    {/* Progress Section */}
    <div className="progress-grid">

      <div className="circle-box">
        <CircularProgressbar
          value={stepPercentage}
          text={`${Math.round(stepPercentage)}%`}
          styles={buildStyles({
            pathColor: "#3b82f6",
            textColor: "#3b82f6",
            trailColor: "#e5e7eb"
          })}
        />
        <h3>🚶 Steps</h3>
        <p>{current.steps} / {stepGoal}</p>
      </div>

      <div className="circle-box">
        <CircularProgressbar
          value={waterPercentage}
          text={`${Math.round(waterPercentage)}%`}
          styles={buildStyles({
            pathColor: "#06b6d4",
            textColor: "#06b6d4",
            trailColor: "#e5e7eb"
          })}
        />
        <h3>💧 Water</h3>
        <p>{current.water} / {waterGoal}</p>
      </div>

      <div className="circle-box">
        <CircularProgressbar
          value={caloriePercentage}
          text={`${Math.round(caloriePercentage)}%`}
          styles={buildStyles({
            pathColor: "#ef4444",
            textColor: "#ef4444",
            trailColor: "#e5e7eb"
          })}
        />
        <h3>🔥 Calories</h3>
        <p>{current.calories} / {calorieGoal}</p>
      </div>

    </div>

    {/* Goal Status + Fitness */}

    <div className="info-grid">

      <div className="card">
        <h2>📊 Goal Status</h2>

        <p>
          Steps :
          <strong> {getStatus(stepPercentage)}</strong>
        </p>

        <p>
          Water :
          <strong> {getStatus(waterPercentage)}</strong>
        </p>

        <p>
          Calories :
          <strong> {getStatus(caloriePercentage)}</strong>
        </p>

      </div>

      <div className="card">
        <h2>🏋 Fitness Level</h2>

        <h1>
          {average >= 90
            ? "🏆 Fitness Master"
            : average >= 60
            ? "💪 Active"
            : "🚀 Beginner"}
        </h1>

        <p>
          Overall Score:
          {average.toFixed(1)}%
        </p>

      </div>

    </div>

    {/* Achievements + Challenge */}

    <div className="info-grid">

      <div className="card">

        <h2>🏆 Achievements</h2>

        <p>
          {stepPercentage >= 100
            ? "✅ Step Goal Completed"
            : `❌ Step Goal Pending (${stepGoal - current.steps} steps left)`}
        </p>

        <p>
          {waterPercentage >= 100
            ? "✅ Water Goal Completed"
            : `❌ Water Goal Pending (${waterGoal - current.water} glasses left)`}
        </p>

        <p>
          {caloriePercentage >= 100
            ? "✅ Calorie Goal Completed"
            : `❌ Calorie Goal Pending (${calorieGoal - current.calories} calories left)`}
        </p>

      </div>

      <div className="card challenge-card">

        <h2>🎯 Today's Challenge</h2>

        <p>
          Drink{" "}
          {Math.max(
            0,
            waterGoal - current.water
          )}{" "}
          more glasses of water 💧
        </p>

      </div>

    </div>

    {/* Insights + Streak */}

    <div className="info-grid">

      <div className="card">

        <h2>💡 Goal Insights</h2>

        <p>
          Need{" "}
          {Math.max(
            0,
            stepGoal - current.steps
          )}{" "}
          more steps
        </p>

        <p>
          Need{" "}
          {Math.max(
            0,
            waterGoal - current.water
          )}{" "}
          more glasses of water
        </p>

        <p>
          Need{" "}
          {Math.max(
            0,
            calorieGoal - current.calories
          )}{" "}
          more calories
        </p>

      </div>

      <div className="card streak-card">

        <h2>🔥 Streak</h2>

        <h1>4 Days</h1>

      </div>

    </div>

    {/* Chart */}

    <div className="card chart-card">

      <h2>📈 Weekly Steps Progress</h2>

      <ResponsiveContainer
        width="100%"
        height={350}
      >

        <LineChart data={weeklyData}>

          <XAxis dataKey="day" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="steps"
            stroke="#22c55e"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>

  </div>
);

}

export default Goals;