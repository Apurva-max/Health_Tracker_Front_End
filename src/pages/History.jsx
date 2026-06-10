import React, { useState } from "react";

const History = () => {
  const [history, setHistory] = useState(
    JSON.parse(localStorage.getItem("healthData")) || []
  );

  const [searchDate, setSearchDate] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");

  const deleteLog = (index) => {
    const updated = history.filter((_, i) => i !== index);

    setHistory(updated);

    localStorage.setItem(
      "healthData",
      JSON.stringify(updated)
    );
  };

  const editLog = (index) => {
    const newSteps = prompt(
      "Enter Steps",
      history[index].steps
    );

    const newWater = prompt(
      "Enter Water",
      history[index].water
    );

    const newCalories = prompt(
      "Enter Calories",
      history[index].calories
    );

    const updated = [...history];

    updated[index] = {
      ...updated[index],
      steps: newSteps,
      water: newWater,
      calories: newCalories,
    };

    setHistory(updated);

    localStorage.setItem(
      "healthData",
      JSON.stringify(updated)
    );
  };

  const filteredData = history.filter((item) => {
    const matchDate =
      searchDate === "" ||
      item.date.includes(searchDate);

    const matchMonth =
      selectedMonth === "" ||
      item.date.startsWith(selectedMonth);

    return matchDate && matchMonth;
  });

    return (
  <div className="history-container">

    <h1 className="history-title">
      📜 Activity History
    </h1>

    {/* Filters */}

    <div className="filter-card">

      <input
        type="date"
        value={searchDate}
        onChange={(e) =>
          setSearchDate(e.target.value)
        }
      />

      <input
        type="month"
        value={selectedMonth}
        onChange={(e) =>
          setSelectedMonth(e.target.value)
        }
      />

    </div>

    {/* Summary Cards */}

    <div className="summary-grid">

      <div className="summary-card">
        <h3>Total Logs</h3>
        <h1>{history.length}</h1>
      </div>

      <div className="summary-card">
        <h3>Total Steps</h3>
        <h1>
          {history.reduce(
            (sum, item) =>
              sum + Number(item.steps),
            0
          )}
        </h1>
      </div>

      <div className="summary-card">
        <h3>Total Water</h3>
        <h1>
          {history.reduce(
            (sum, item) =>
              sum + Number(item.water),
            0
          )}L
        </h1>
      </div>

    </div>

    {/* Table */}

    <div className="table-card">

      <table className="history-table">

        <thead>
          <tr>
            <th>Date</th>
            <th>Steps</th>
            <th>Water</th>
            <th>Calories</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {filteredData.length > 0 ? (

            filteredData.map((item, index) => (

              <tr key={index}>
                <td>{item.date}</td>
                <td>{item.steps}</td>
                <td>{item.water}</td>
                <td>{item.calories}</td>

                <td>

                  <button
                    className="edit-btn"
                    onClick={() =>
                      editLog(index)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteLog(index)
                    }
                  >
                    Delete
                  </button>

                </td>
              </tr>

            ))

          ) : (

            <tr>
              <td colSpan="5">
                No Records Found
              </td>
            </tr>

          )}

        </tbody>

      </table>

    </div>

  </div>
);
};

export default History;