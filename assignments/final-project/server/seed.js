import "dotenv/config";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();

// Get a reference to the "projects" and "sessions" collections in the "final" database
const projects = client.db("final").collection("projects"); // Collection of projects and their stats
const sessions = client.db("final").collection("sessions"); // Collection of session productivity data for each project

// Avoids adding duplicate data when running the seed script multiple times
await projects.deleteMany({});

const projectResult = await projects.insertMany([
    { name: "Striped Sweater",yarn: { brand: "DROPS Nepal", colors: ["0506 Dark Grey", "8930 Grey Whisper"]}, parts: [{ section: "Body", status: "complete" }, {section: "Neck", status: "complete"}, {section: "Right Sleeve", status: "in progress"}, {section: "Left Sleeve", status: "in progress"}, {section: "Seaming", status: "not started"}], startDate: new Date("2026-11-01"), lastWorkedOn: new Date("2026-11-15") },

    { name: "Cabled Sweater",yarn: { brand: "DROPS Soft Tweed", colors: ["16 Guacamole"]}, parts: [{ section: "Body", status: "in progress" }, {section: "Neck", status: "not started"}, {section: "Right Sleeve", status: "not started"}, {section: "Left Sleeve", status: "not started"}, {section: "Seaming", status: "not started"}], startDate: new Date("2026-12-09"), lastWorkedOn: new Date("2026-12-12") }
]);

// Avoids adding duplicate data when running the seed script multiple times
await sessions.deleteMany({});

await sessions.insertMany([
    { projectId: projectResult.insertedIds[0], date: new Date("2026-11-06"), minutes: 120, location: "Park", partsWorkedOn: ["Neck","Body"], partsFinished: ["Neck"], notes: "Neckline done in 1 sitting! Body is cast", mood: "Productive"},

    { projectId: projectResult.insertedIds[0], date: new Date("2026-11-06"), minutes: 360, location: "Dog-sitting Job", partsWorkedOn: ["Body"], partsFinished: [], notes: "Half of the body done in 6 hours", mood: "Productive"},

    { projectId: projectResult.insertedIds[0], date: new Date("2026-11-07"), minutes: 150, location: "Road Trip", partsWorkedOn: ["Body"], partsFinished: [], notes: "5 inches left until cast off", mood: "Relaxing" },

    { projectId: projectResult.insertedIds[0], date: new Date("2026-11-09"), minutes: 220, location: "Bed", partsWorkedOn: ["Body"], partsFinished: ["Body"], notes: "Cast off the body!", mood: "Exciting" },

    { projectId: projectResult.insertedIds[0], date: new Date("2026-11-10"), minutes: 150, location: "Bed", partsWorkedOn: ["Right Sleeve", "Left Sleeve"], partsFinished: [], notes: "Cast on both sleeves", mood: "Exciting" },

    { projectId: projectResult.insertedIds[0], date: new Date("2026-11-15"), minutes: 200, location: "Couch", partsWorkedOn: ["Right Sleeve", "Left Sleeve"], partsFinished: [], notes: "10 inches of progress in both sleeves", mood: "Relaxing" },

    { projectId: projectResult.insertedIds[1], date: new Date("2026-12-09"), minutes: 120, location: "The Dav", partsWorkedOn: ["Body"], partsFinished: [], notes: "Left off on row 20 of the body, the 4th increase row", mood: "Sluggish" },

    { projectId: projectResult.insertedIds[1], date: new Date("2026-12-12"), minutes: 90, location: "Library", partsWorkedOn: ["Body"], partsFinished: [], notes: "5 cable repeats completed", mood: "Focused" }
]);


console.log("Database filled");
await client.close();