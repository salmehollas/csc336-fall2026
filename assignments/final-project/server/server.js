import express from "express";
import { MongoClient, ObjectId } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

//allows the server to read JSON data sent from the React app
app.use(express.json());

//Creates a connection to the MongoDB database
const client = new MongoClient(process.env.MONGODB_URI);

// Stores the workouts collection from MongoDB
let workoutsCollection;

// connect to MongoDB before starting the server
async function startServer() {
  try {
    await client.connect();

    const database = client.db("workout_tracker");
    workoutsCollection = database.collection("workouts");

    console.log("Connected to MongoDB");

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error("Could not connect to MongoDB:", error);
  }
}

// Get all workouts from the database
app.get("/api/workouts", async (req, res) => {
  try {
    const workouts = await workoutsCollection.find().toArray();
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ message: "Could not get workouts" });
  }
});

// Add a new workout
app.post("/api/workouts", async (req, res) => {
  try {
    const { name, category, minutes, date } = req.body;

    if (!name || !category || !minutes || !date) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    const newWorkout = {
      name,
      category,
      minutes: Number(minutes),
      date
    };

    const result = await workoutsCollection.insertOne(newWorkout);

    res.status(201).json({
      ...newWorkout,
      _id: result.insertedId
    });
  } catch (error) {
    res.status(500).json({ message: "Could not add workout" });
  }
});

// Delete a workout
app.delete("/api/workouts/:id", async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid workout ID" });
    }

    const result = await workoutsCollection.deleteOne({
      _id: new ObjectId(req.params.id)
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Workout not found" });
    }

    res.json({ message: "Workout deleted" });
  } catch (error) {
    res.status(500).json({ message: "Could not delete workout" });
  }
});

//serve the React application
app.use(express.static("public"));

startServer();