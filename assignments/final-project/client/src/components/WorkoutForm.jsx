// This component contains the form for adding a workout
function WorkoutForm({ onAdd }) {
  // gets the information entered in the form
  function handleSubmit(event) {
    event.preventDefault();

    const workout = {
      name: event.target.name.value,
      category: event.target.category.value,
      minutes: Number(event.target.minutes.value),
      date: event.target.date.value
    };

    //send the new workout to the App component
    onAdd(workout);
    event.target.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="workout-form">
      <label>
        Workout name
        <input
          type="text"
          name="name"
          placeholder="Example: Volleyball practice"
          required
        />
      </label>

      <label>
        Category
        <select name="category" required>
          <option value="">Choose a category</option>
          <option value="Strength">Strength</option>
          <option value="Cardio">Cardio</option>
          <option value="Volleyball">Volleyball</option>
          <option value="Other">Other</option>
        </select>
      </label>

      <label>
        Duration (minutes)
        <input
          type="number"
          name="minutes"
          min="1"
          placeholder="60"
          required
        />
      </label>

      <label>
        Date
        <input type="date" name="date" required />
      </label>

      <button type="submit">Add workout</button>
    </form>
  );
}

export default WorkoutForm;