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

function WorkoutCharts({ workouts }) {
  // Calculate total workout minutes for each category
  const categories = ["Strength", "Cardio", "Volleyball", "Other"];

  const categoryMinutes = categories.map((category) => {
    return workouts
      .filter((workout) => workout.category === category)
      .reduce((total, workout) => total + Number(workout.minutes), 0);
  });

  // Calculate total minutes for each date
  const dates = [...new Set(workouts.map((workout) => workout.date))].sort();

  const dailyMinutes = dates.map((date) => {
    return workouts
      .filter((workout) => workout.date === date)
      .reduce((total, workout) => total + Number(workout.minutes), 0);
  });

  const barData = {
    labels: dates,
    datasets: [
      {
        label: "Workout minutes",
        data: dailyMinutes
      }
    ]
  };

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