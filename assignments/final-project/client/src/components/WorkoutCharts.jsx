import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

// This component creates charts to show workout progress
function WorkoutCharts({ workouts }) {
  // Calculate total workout minutes for each category
  const categories = ["Strength", "Cardio", "Volleyball", "Other"];

  const categoryMinutes = categories.map((category) => {
    return workouts
      .filter((workout) => workout.category === category)
      .reduce((total, workout) => total + Number(workout.minutes), 0);
  });

  // Gets all workout dates without repeating any dates
  const dates = [...new Set(workouts.map((workout) => workout.date))].sort();

  // Adds up the workout minutes for each date
  const dailyMinutes = dates.map((date) => {
    return workouts
      .filter((workout) => workout.date === date)
      .reduce((total, workout) => total + Number(workout.minutes), 0);
  });

  // prepares the information for the bar chart
  const barData = {
    labels: dates,
    datasets: [
      {
        label: "Workout minutes",
        data: dailyMinutes
      }
    ]
  };

  // prepares the information for the doughnut chart
  const doughnutData = {
    labels: categories,
    datasets: [
      {
        label: "Workout minutes",
        data: categoryMinutes
      }
    ]
  };

  return (
    <div className="charts">
      <div className="chart-container">
        <h3>Workout minutes by date</h3>
        {dates.length > 0 ? (
          <Bar data={barData} />
        ) : (
          <p>Add workouts to see your chart.</p>
        )}
      </div>

      <div className="chart-container">
        <h3>Minutes by category</h3>
        <Doughnut data={doughnutData} />
      </div>
    </div>
  );
}

export default WorkoutCharts;