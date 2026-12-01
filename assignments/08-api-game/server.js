import express from "express";
import "dotenv/config";
import { MongoClient } from "mongodb";

const app = express();

app.use(express.json());
app.use(express.static("public"));

let client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
console.log("Connected to MongoDB")

let database = client.db("trivia");
let scores = database.collection("scores");


app.post("/scores", async (req, res) => {
    let name = req.body.name;
    let score = req.body.score;

    console.log(`${name}: ${score}`);

    
    let document = {
        name: name,
        score: Number(score)
    }

    let result = await scores.insertOne(document);

    res.json({ id: result.insertedId });
});

app.get("/questions", async (req, res) => {
    let response = await fetch("https://opentdb.com/api.php?amount=10&type=multiple");
    let data = await response.json();

    res.json({ questions: data.results });
});

app.get("/leaderboard", async (req, res) => {
    let topScores = await scores.find().sort({ score: -1 }).limit(10).toArray();
    res.json({ leaderboard: topScores });
});

app.listen(process.env.PORT || 3000);
console.log("Server running")