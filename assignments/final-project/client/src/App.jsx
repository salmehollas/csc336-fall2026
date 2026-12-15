// Stores the workouts and the selected filters
import { useEffect, useState } from "react";
import WorkoutForm from "./components/WorkoutForm";
import WorkoutList from "./components/WorkoutList";
import WorkoutCharts from "./components/WorkoutCharts";

function App() {
  const [workouts, setWorkouts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedWeek, setSelectedWeek] = useState("All");

  // Load workouts from the server when the app opens
  useEffect(() => {
    fetch("/api/workouts")
      .then((response) => response.json())
      .then((data) => setWorkouts(data))
      .catch((error) => console.error("Error loading workouts:", error));
  }, []);

  // Add a workout to the database
  async function addWorkout(workout) {
    try {
      const response = await fetch("/api/workouts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(workout)
      });

      if (!response.ok) {
        throw new Error("Could not add workout");
      }

      const savedWorkout = await response.json();
      setWorkouts((currentWorkouts) => [...currentWorkouts, savedWorkout]);
    } catch (error) {
      console.error("Error adding workout:", error);
      alert("Could not add workout. Please try again.");
    }
  }

  // Delete a workout from the database
  async function deleteWorkout(id) {
    try {
      const response = await fetch(`/api/workouts/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Could not delete workout");
      }

      setWorkouts((currentWorkouts) =>
        currentWorkouts.filter((workout) => workout._id !== id)
      );
    } catch (error) {
      console.error("Error deleting workout:", error);
      alert("Could not delete workout. Please try again.");
    }
  }

  // Filter workouts by category
  const categories = ["All", ...new Set(workouts.map((workout) => workout.category))];

  // Shows only workouts that match the selected filters
  const filteredWorkouts = workouts.filter((workout) => {
    const categoryMatches =
      selectedCategory === "All" || workout.category === selectedCategory;

    const weekMatches =
      selectedWeek === "All" ||
      new Date(workout.date).toISOString().slice(0, 10) >= selectedWeek;

    return categoryMatches && weekMatches;
  });

  // calculates the total workout minutes
  const totalMinutes = filteredWorkouts.reduce(
    (total, workout) => total + Number(workout.minutes),
    0
  );

  return (
    <main className="app">
      <header className="header">
        <p className="eyebrow">YOUR PERSONAL FITNESS SPACE</p>
        <h1>Workout Tracker</h1>
        <p>Keep track of your activity and celebrate your progress.</p>
      </header>

      <section className="summary">
        <div className="summary-card">
          <span>Total workouts</span>
          <strong>{filteredWorkouts.length}</strong>
        </div>
        <div className="summary-card">
          <span>Total minutes</span>
          <strong>{totalMinutes}</strong>
        </div>
      </section>

      <section className="panel">
        <h2>Add a workout</h2>
        <WorkoutForm onAdd={addWorkout} />
      </section>

      <section className="panel">
        <h2>Your progress</h2>
        <WorkoutCharts workouts={filteredWorkouts} />
      </section>

      <section className="panel">
        <div className="list-heading">
          <h2>Workout history</h2>
          <div className="filters">
            <label>
              Category
              <select
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Starting date
              <input
                type="date"
                value={selectedWeek === "All" ? "" : selectedWeek}
                onChange={(event) =>
                  setSelectedWeek(event.target.value || "All")
                }
              />
            </label>
          </div>
        </div>

        <WorkoutList workouts={filteredWorkouts} onDelete={deleteWorkout} />
      </section>
    </main>
  );
}

export default App;