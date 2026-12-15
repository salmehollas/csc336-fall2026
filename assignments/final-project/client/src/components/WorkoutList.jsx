// displays the list of saved workouts
function WorkoutList({ workouts, onDelete }) {
  //shows a message when there are no workouts
  if (workouts.length === 0) {
    return <p className="empty-message">No workouts found. Add your first workout!</p>;
  }

  return (
    <div className="workout-list">
      // goes through each workout and displays its information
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
            // calls the delete function for the selected workout
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default WorkoutList;