import { useState } from "react";
import { useEffect } from "react";

import ProjectCard from "./ProjectCard.jsx";
import SessionItem from "./SessionItem.jsx";
import SessionForm from "./SessionForm.jsx";
import TotalsChart from "./TotalsChart.jsx";



function App() {
  const [projects, setProjects] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [weeklyStats, setWeeklyStats] = useState([]);
  const [selectedWeek, setSelectedWeek] = useState(null); // holds clicked week's object from weeklyStats
  const [range, setRange] = useState("all");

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

  // loads the totals when the page opens
  useEffect(() => {
    loadWeeklyStats();
  }, []);

  // call when page opens and after adding
  async function loadWeeklyStats(){
    const statsResponse = await fetch("/api/stats/weekly");
    const statsArray = await statsResponse.json();
    
    setWeeklyStats(statsArray);
  }

  // clicking an already selected bar turns off selection
  // clicking another one selects that one

  function selectWeek(week) {
    if (selectedWeek && selectedWeek.projectId === week.projectId && selectedWeek.week === week.week){
      setSelectedWeek(null);
    } else{
      setSelectedWeek(week);
    }
  }

  // form calls this function to add a new session to the sessions array and update the state
  // sends session to POST route 
  // returns saved copy with _id and adds to sessions state array
  async function addSession(newSession) { // newSession is the session object passed from the SessionForm component
    const response = await fetch("/api/sessions", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(newSession)});

    const savedSession = await response.json();
    setSessions([...sessions, savedSession]); // adds the new session to copied array of session

    // when the server saves a session and status is updated, the page will ask for projects again and then cards and progress bars are redrawn with new statuses
    const projectsResponse = await fetch("/api/projects");
    const updatedProjects = await projectsResponse.json();
    setProjects(updatedProjects);

    await loadWeeklyStats();

  }

  const sortedSessions = [...sessions].sort((a, b) => new Date(b.date) - new Date(a.date)); // sorts sessions so that the most recent are at the top

  const visibleSessions = selectedWeek ? sortedSessions.filter((session) => {
    const weekStart = new Date(selectedWeek.week);
    const weekEnd = new Date(weekStart.getTime() + 7 * 24 * 60 * 60 * 1000); // getTime() turns a date into milliseconds
    const sessionDate = new Date(session.date);
    // keeps every week of all time
    // otherwise only weeks that start on or after the cutoff

    // session stays if it belongs to the clicked sweater and falls Sun-Sat
    if (session.projectId === selectedWeek.projectId && sessionDate >= weekStart && sessionDate < weekEnd){
      return true;
    }
  }) : sortedSessions;

  const cutoff = new Date(Date.now() - Number(range) * 7 * 24 * 60 * 60 * 1000); // subtracting range gives the earliest date to keep
  const filteredStats = range === "all" ? weeklyStats : weeklyStats.filter((week) => new Date(week.week) >= cutoff);
    
  return (
    <div>

      <h1>Knit Sweater Tracker</h1>

      <h2>Projects</h2>

      <label className="rangeFilter">Show:
        <select value={range} onChange={(event) => {
          setRange(event.target.value); 
          setSelectedWeek(null);
        }}>
          <option value="all">All time</option>
          <option value="4">Last 4 weeks</option>
          <option value="8">Last 8 weeks</option>
        </select>
      </label>

      <div className="totalsBox"><TotalsChart projects={projects} weeklyStats={filteredStats}/></div>

      {projects.map((project, index) => ( // goes through projects array and renders a ProjectCard for each project
        <ProjectCard key={project._id} project={project} colorIndex={index} selectedWeek={selectedWeek} onSelectWeek={selectWeek} weeks={filteredStats.filter((week) => week.projectId === project._id)} /> // .filter keeps only a sweater's weeks
      ))}

      <h2>Knitting Sessions</h2>
      <SessionForm projects={projects} onAddSession={addSession} /> {/* draws the form and passes the projects props for the select */}

      {/* only appears when a week is selected */}
      {/* buttons clears the selection, visibleSessions shows everything and highlighted bar becomes normal */}
      {selectedWeek && (
        <p className="banner">Showing sessions from the week of {new Date(selectedWeek.week).toLocaleDateString(undefined, { timeZone: "UTC" })} <button onClick={() => setSelectedWeek(null)}>Show all sessions</button> </p>
      )}

      {visibleSessions.map((session) => { // goes through each session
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