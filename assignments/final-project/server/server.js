import express from "express";

const app = express();
app.use(express.json());

import "dotenv/config";
import { MongoClient, ObjectId } from "mongodb"; // ObjectID turns project id str into MongoDB id


const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();

const projects = client.db("final").collection("projects"); // Collection of projects and their stats
const sessions = client.db("final").collection("sessions"); // Collection of session productivity data for each project

// API route for React to call to get all projects and their stats.
app.get("/api/projects", async (req, res) => {
    const projectsArray = await projects.find({}).toArray();
    res.json(projectsArray);
});

// API route for React to call to get all sessions for projects.
app.get("/api/sessions", async (req, res) => {
    const sessionsArray = await sessions.find({}).toArray();
    res.json(sessionsArray);
});

// groups every session by project and week, and adds up the minutes in each group
app.get("/api/stats/weekly", async (req, res) => {
    // .aggregate asks to calculate the list and collects the results in an array .toArray()
    // grouped by _id
    // $dateTrunc rounds each date to the start of the week
    // $sort sorts weeks oldest first
    // $project makes projectId and week sit at the top level of _id
    // _id: 0 hides leftover _id (1 would mean to keep it)
    const weeklyArray = await sessions.aggregate([{ $group: {_id: {projectId: "$projectId", week: {$dateTrunc: {date: "$date", unit: "week" } } }, minutes: { $sum: "$minutes" }, sessionCount: {$sum: 1 }}}, { $sort: { "_id.week": 1} }, { $project: {_id: 0, projectId: "$_id.projectId", week: "$_id.week", minutes: 1, sessionCount: 1} } ]).toArray();

    res.json(weeklyArray);

});

app.post("/api/sessions", async (req, res) => {
    const newSession = {
        projectId: new ObjectId(req.body.projectId), // Convert string to ObjectId
        date: new Date(req.body.date),
        minutes: Number(req.body.minutes),
        location: req.body.location,
        partsWorkedOn: req.body.partsWorkedOn,
        partsFinished: req.body.partsFinished,
        notes: req.body.notes,
        mood: req.body.mood
    };
    const result = await sessions.insertOne(newSession); // add a session to MongoDB

    await projects.updateOne({ _id: newSession.projectId }, { $set: { lastWorkedOn: newSession.date } }); // update the lastWorkedOn date for the project in MongoDB

    // loop goes through every part of a session's project marked as worked on
    // changes status to "in progress" if it was "not started" before
    for (const section of newSession.partsWorkedOn){
         // $elemMatch: both conditions must be true for the same part
        await projects.updateOne({_id: newSession.projectId, parts: {$elemMatch: {section: section, status: "not started" } } }, { $set: { "parts.$.status": "in progress" } }); // set that one matched part to "in progress"
    }

    // loop goes through every part of a session's project marked as finished
    // changes status to "complete" if it was "in progress" before
    for (const section of newSession.partsFinished){
        await projects.updateOne({ _id: newSession.projectId, "parts.section": section }, { $set: {"parts.$.status": "complete" }});
    }

    newSession._id = result.insertedId; // add the _id to the newSession object

    res.json(newSession); 
});

app.use(express.static("public"));

// Render port or my computer, 3000
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log("Server running on http://localhost:" + port);
});