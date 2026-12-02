import express from "express";
import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Connecting to MongoDB using the connection string from .env
const client = new MongoClient(process.env.MONGODB_URI);

app.use(express.json());
app.use(express.static("public"));

//Getting trivia questions from the Open Trivia Database
app.get("/api/questions", async (req, res) => {
    try {
        let response = await fetch("https://opentdb.com/api.php?amount=10&type=multiple");
        let data = await response.json();

        res.json(data.results);
    } catch (error) {
        res.status(500).json({ error: "Could not get trivia questions." });
    }
});

// Save a player's score to MongoDB
app.post("/api/scores", async (req, res) => {
    try {
        let playerName = req.body.name;
        let playerScore = req.body.score;

        if (!playerName || playerScore === undefined) {
            return res.status(400).json({ error: "Name and score are required." });
        }

        let result = await client.db("trivia_game").collection("scores").insertOne({
            name: playerName,
            score: Number(playerScore),
            date: new Date()
        });

        res.json({ message: "Score saved!", id: result.insertedId });
    } catch (error) {
        res.status(500).json({ error: "Could not save the score." });
    }
});

// Get the top 10 scores for the leaderboard
app.get("/api/leaderboard", async (req, res) => {
    try {
        let scores = await client.db("trivia_game").collection("scores")
            .find({})
            .sort({ score: -1 })
            .limit(10)
            .toArray();

        res.json(scores);
    } catch (error) {
        res.status(500).json({ error: "Could not load the leaderboard." });
    }
});

// Connect to MongoDB before starting the server
async function startServer() {
    try {
        await client.connect();
        console.log("Connected to MongoDB!");

        app.listen(port, () => {
            console.log(`Server is running at http://localhost:${port}`);
        });
    } catch (error) {
        console.log("Could not connect to MongoDB:", error);
    }
}

startServer();
