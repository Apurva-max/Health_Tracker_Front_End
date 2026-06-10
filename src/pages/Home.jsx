import React, { useState, useEffect } from 'react'

const Home = () => {

  // ✅ Greeting + Quote + Time
  const [greeting, setGreeting] = useState("")
  const [quote, setQuote] = useState("")
  const [author, setAuthor] = useState("")
  const [time, setTime] = useState(new Date())

  // ✅ Today's Progress
  const [steps, setSteps] = useState(0)
  const [water, setWater] = useState(0)
  const [calories, setCalories] = useState(0)

  // ✅ FIXED GOALS
  const stepGoal = 3000
  const waterGoal = 9
  const calorieGoal = 200

  // ✅ LOAD TODAY DATA
  useEffect(() => {

    const loadTodayData = () => {

      const data =
        JSON.parse(localStorage.getItem("healthData")) || []

      const today =
        new Date().toISOString().split("T")[0]

      const todayData =
        data.find(item => item.date === today)

      if (todayData) {

        setSteps(todayData.steps)
        setWater(todayData.water)
        setCalories(todayData.calories)

      } else {

        setSteps(0)
        setWater(0)
        setCalories(0)
      }
    }

    // First Load
    loadTodayData()

    // Auto Update
    window.addEventListener("storage", loadTodayData)

    return () => {
      window.removeEventListener("storage", loadTodayData)
    }

  }, [])

  // ✅ Greeting + Clock + Quotes
  useEffect(() => {

    const hour = new Date().getHours()

    if (hour >= 5 && hour < 12) {
      setGreeting("Good Morning")
    }

    else if (hour >= 12 && hour < 17) {
      setGreeting("Good Afternoon")
    }

    else if (hour >= 17 && hour < 21) {
      setGreeting("Good Evening")
    }

    else {
      setGreeting("Good Night")
    }

    // Clock
    const interval = setInterval(() => {
      setTime(new Date())
    }, 1000)

    // Quotes
    fetch("https://dummyjson.com/quotes")
      .then(res => res.json())
      .then(data => {

        const randomIndex =
          Math.floor(Math.random() * data.quotes.length)

        setQuote(data.quotes[randomIndex].quote)
        setAuthor(data.quotes[randomIndex].author)
      })

    return () => clearInterval(interval)

  }, [])

  // ✅ Progress Percentages
  const stepPercent =
    Math.min((steps / stepGoal) * 100, 100)

  const waterPercent =
    Math.min((water / waterGoal) * 100, 100)

  const caloriePercent =
    Math.min((calories / calorieGoal) * 100, 100)

  // ✅ Motivation Message
  const getMotivation = () => {

    const total =
      stepPercent + waterPercent + caloriePercent

    const average = total / 3

    if (average >= 100) {
      return "🎉 Amazing! Goals Completed!"
    }

    if (average >= 60) {
      return "🔥 Great Progress! Keep Going!"
    }

    return "🚀 Start Your Day Strong!"
  }

  return (

    <div className="home-container">

      {/* Greeting */}
      <h1 className="greetings">
        {greeting} Apurva 🌸
      </h1>

      {/* Date & Time */}
      <p>{time.toLocaleDateString()}</p>
      <p>{time.toLocaleTimeString()}</p>

      {/* Motivation */}
      <h3 className="motivation">
        {getMotivation()}
      </h3>

      {/* Summary */}
      <h2>Today's Summary</h2>

      {/* Steps */}
      <div className="progress-box">

        <p>
          Steps: {steps} / {stepGoal}
        </p>

        <div className="progress-bar">

          <div
            className="progress-fill"
            style={{
              width: `${stepPercent}%`
            }}
          ></div>

        </div>

        <p>
          {Math.round(stepPercent)}% Completed
        </p>

      </div>

      {/* Water */}
      <div className="progress-box">

        <p>
          Water: {water} / {waterGoal}
        </p>

        <div className="progress-bar">

          <div
            className="progress-fill-water"
            style={{
              width: `${waterPercent}%`
            }}
          ></div>

        </div>

        <p>
          {Math.round(waterPercent)}% Completed
        </p>

      </div>

      {/* Calories */}
      <div className="progress-box">

        <p>
          Calories: {calories} / {calorieGoal}
        </p>

        <div className="progress-bar">

          <div
            className="progress-fill-calorie"
            style={{
              width: `${caloriePercent}%`
            }}
          ></div>

        </div>

        <p>
          {Math.round(caloriePercent)}% Completed
        </p>

      </div>

      {/* Remaining Goals */}
      <div className="remaining-box">

        <h3>Remaining Today</h3>

        <p>
          🚶 {stepGoal - steps > 0
            ? stepGoal - steps
            : 0} steps left
        </p>

        <p>
          💧 {waterGoal - water > 0
            ? waterGoal - water
            : 0} water left
        </p>

        <p>
          🔥 {calorieGoal - calories > 0
            ? calorieGoal - calories
            : 0} calories left
        </p>

      </div>

      {/* Quotes */}
      <div className="quotes">

        {quote ? (

          <>
            <p>"{quote}"</p>
            <p>- {author}</p>
          </>

        ) : (

          <p>Loading Quote...</p>

        )}

      </div>

    </div>
  )
}

export default Home