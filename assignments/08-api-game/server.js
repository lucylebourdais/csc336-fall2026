import express from "express";
import "dotenv/config";
import { MongoClient } from "mongodb";

const app = express();

app.use(express.json());            // parse JSON bodies (used by POST /scores)
app.use(express.static("public"));  // serve index.html, script.js, etc. from /public

// All routes share this connection
let client = new MongoClient(process.env.MONGODB_URI);
await client.connect();

// All scores live in the "scores" collection of the "trivia" database
let database = client.db("trivia");
let scores = database.collection("scores");


// Save a player's score
// Called by the "Save score" button in script.js
app.post("/scores", async (req, res) => {   // Uses POST instead of GET because this route is saving, GET is for reading
    let name = req.body.name;
    let score = req.body.score;

    console.log(`${name}: ${score}`);

    
    let document = {
        name: name,
        score: Number(score)
    }

    let result = await scores.insertOne(document); // insertOne is MongoDB method that saves new document (score) to a collection (scores)

    res.json({ id: result.insertedId });
});

// Fetch 10 multiple-choice questions from Open Trivia DB and pass them to the front end
app.get("/questions", async (req, res) => {
    let response = await fetch("https://opentdb.com/api.php?amount=10&type=multiple");
    let data = await response.json();

    res.json({ questions: data.results });
});

// Return top 10 scores, highest first
app.get("/leaderboard", async (req, res) => {
    // .sort({ score: -1 }) sorts in descending order
    // .limit(10) keeps the top 10 scores
    // nothing comes back to the server until .toArray(); runs the query
    let topScores = await scores.find().sort({ score: -1 }).limit(10).toArray();
    res.json({ leaderboard: topScores });
});

// Use the host's port when deployed, otherwise 3000 locally.
app.listen(process.env.PORT || 3000);
console.log("Server running")