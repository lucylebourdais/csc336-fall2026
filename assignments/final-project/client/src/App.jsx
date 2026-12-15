import { useState } from "react";
import { useEffect } from "react";

import ProjectCard from "./ProjectCard.jsx";
import SessionItem from "./SessionItem.jsx";


function App() {
  const [projects, setProjects] = useState([]);
  const [sessions, setSessions] = useState([]);

  // Fetch projects once after the initial render.
  useEffect(() => {
    async function getProjects() {
      const projectsResponse = await fetch("/api/projects").then((res) =>
        res.json()
      );
      setProjects(projectsResponse);
    }

    getProjects();
  }, []);

  // Fetch sessions once after the initial render.
  useEffect(() => {
    async function getSessions() {
      const sessionsResponse = await fetch("/api/sessions").then((res) =>
        res.json()
      );
      setSessions(sessionsResponse);
    }

    getSessions();
  }, []);

  return (
    <div>

      <h1>Knit Sweater Tracker</h1>

      <h2>Projects</h2>
      {projects.map((project) => ( // goes through projects array and renders a ProjectCard for each project
        <ProjectCard key={project._id} project={project} />
      ))}

      <h2>Knitting Sessions</h2>

      {sessions.map((session) => { // goes through each session
      const matchingProject = projects.find(
        (project) => project._id === session.projectId // matches the session to the project it belongs to
      );
      const projectName = matchingProject
        ? matchingProject.name // if the project is found, use its name
        : "Untitled Project"; // if not, it displays "Untitled Project" instead of crashing the app
        return <SessionItem key={session._id} session={session} projectName={projectName} />;
      })}


    </div>
  );
}

export default App;