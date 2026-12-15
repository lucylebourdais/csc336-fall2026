import express from "express";

const app = express();
import "dotenv/config";
import { MongoClient } from "mongodb";

// public/ is where Vite puts the built React app (see client/vite.config.js).
app.use(express.static("public"));

const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();

const projects = client.db("final").collection("projects"); // Collection of projects and their stats
const sessions = client.db("final").collection("sessions"); // Collection of session productivity data for each project

// API route for React to call to get all projects and their stats.
app.get("/api/projects", async (req, res) => {
    const projectsArray = await projects.find({}).toArray();
    res.json(projectsArray);
});

// API route for React to call to get all sessions for a specific project.
app.get("/api/sessions", async (req, res) => {
    const sessionsArray = await sessions.find({}).toArray();
    res.json(sessionsArray);
});

// Render port or my computer, 3000
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log("Server running on http://localhost:" + port);
});