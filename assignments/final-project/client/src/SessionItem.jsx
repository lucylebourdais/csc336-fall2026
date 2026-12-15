// Shows a single session item in the list of sessions for a project: when, which project, how long, where, what parts worked on, notes, and mood.
function SessionItem({ session, projectName }) {
     const startDate = new Date(session.date).toLocaleDateString(undefined, { timeZone: "UTC" }); // built in prop that formats the date so calendar dates are consistent across time zones

     return (
         <div className="sessionItem">
             <h3>{startDate} - {projectName}</h3>
             <p>Date: {startDate}</p>
             <p>Mood: {session.mood}</p>
             <p>Duration: {session.minutes} minutes at {session.location}</p>
             <p>Parts Worked On: {session.partsWorkedOn.join(", ")}</p>
             {session.partsFinished.length > 0 && <p>Finished: {session.partsFinished.join(", ")}</p>} {/* && shows nothing if array is empty*/}
             <p>Notes: {session.notes}</p>
         </div>
     )
}
export default SessionItem;