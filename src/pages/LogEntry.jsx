import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";

const LogEntry = () => {

  const [steps, setSteps] = useState("");
  const [water, setWater] = useState("");
  const [calories, setCalories] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const today_date = new Date().toISOString().split("T")[0];

  const handleSubmit = (e) => {
    e.preventDefault();

    const entry = {
      date: today_date,
      steps: Number(steps),
      water: Number(water),
      calories: Number(calories),
    };

    const existingData = JSON.parse(localStorage.getItem("healthData")) || [];

    // ✅ duplicate check FIX
    const already_exists = existingData.find(item => item.date === today_date);

    if (already_exists) {
      setMessage("Entry already exists for today ❌");
      return;
    }

    const updated = [...existingData, entry];
    localStorage.setItem("healthData", JSON.stringify(updated));
    window.dispatchEvent(new Event("storage"));

    setMessage("Entry Added ✅");

    // reset form
    setSteps("");
    setWater("");
    setCalories("");

    // ✅ redirect to history
    setTimeout(() => {
      navigate("/history");
    }, 1000);
  };

  return (
  <div className="log-page">

    <div className="log-card">

      <h1>📝 Daily Log Entry</h1>

      <p className="log-date">
        <strong>Date:</strong> {today_date}
      </p>

      <form
        onSubmit={handleSubmit}
        className="log-form"
      >
        <div className="input-group">
          <label>🚶 Steps</label>

          <input
            type="number"
            placeholder="Enter Steps"
            value={steps}
            onChange={(e) =>
              setSteps(e.target.value)
            }
          />
        </div>

        <div className="input-group">
          <label>💧 Water (Glasses)</label>

          <input
            type="number"
            placeholder="Enter Water Intake"
            value={water}
            onChange={(e) =>
              setWater(e.target.value)
            }
          />
        </div>

        <div className="input-group">
          <label>🔥 Calories</label>

          <input
            type="number"
            placeholder="Enter Calories"
            value={calories}
            onChange={(e) =>
              setCalories(e.target.value)
            }
          />
        </div>

        <button
          type="submit"
          className="save-btn"
        >
          Save Entry
        </button>
      </form>

      {message && (
        <div className="message-box">
          {message}
        </div>
      )}

    </div>

  </div>
);
};

export default LogEntry;