function WorkoutList({ workouts, onDelete }) {
  if (workouts.length === 0) {
    return <p className="empty-message">No workouts found. Add your first workout!</p>;
  }

  return (
    <div className="workout-list">
      {workouts.map((workout) => (
        <div className="workout-item" key={workout._id}>
          <div>
            <h3>{workout.name}</h3>
            <p>
              {workout.category} · {workout.minutes} minutes · {workout.date}
            </p>
          </div>

          <button
            className="delete-button"
            onClick={() => onDelete(workout._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default WorkoutList;