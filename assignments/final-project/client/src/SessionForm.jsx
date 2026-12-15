// Form with 1 input for each session feild
// Builds a new session from input values
import { useState } from "react";

const sections = ["Swatching", "Cast On", "Neck", "Yoke", "Body", "Right Sleeve", "Left Sleeve", "Cast Off", "Seaming", "Blocking"];

function SessionForm({ projects, onAddSession }) { // function as a prop
    const [projectId, setProjectId] = useState("");
    const [date, setDate] = useState("");
    const [minutes, setMinutes] = useState("");
    const [location, setLocation] = useState("");
    const [partsWorkedOn, setPartsWorkedOn] = useState([]);
    const [partsFinished, setPartsFinished] = useState([]);
    const [notes, setNotes] = useState("");
    const [mood, setMood] = useState("");

    // const selectedProject = projects.find((project) => project._id === projectId); // finds the selected project object from the projects array
    function togglePart(list, setList, section){
        if (list.includes(section)) {
            setList(list.filter((part) => part !== section)); // remove section if already in list
        } else {
            setList([...list, section]); // add section if not in list
        }
    }

    function handleSubmit(event) {
        event.preventDefault(); // prevent page reload

        const newSession = {
            projectId,
            date,
            minutes,
            location,
            mood,
            notes,
            partsWorkedOn: partsWorkedOn,
            partsFinished: partsFinished
        };

        onAddSession(newSession); // hand session to App, sends to server

        setProjectId("");
        setDate("");
        setMinutes("");
        setLocation("");
        setPartsWorkedOn([]);
        setPartsFinished([]);
        setNotes("");
        setMood("");
    }

    return (
        <form className="sessionForm" onSubmit={handleSubmit}>
            <select value={projectId} onChange={(event) => { // checkboxes untick when a different project is selected
                setProjectId(event.target.value);
                setPartsWorkedOn([]);
                setPartsFinished([]);
            }} required>
                <option value="">Choose a project</option>
                {projects.map((project) => (
                    <option key={project._id} value={project._id}>
                        {project.name}
                    </option>
                ))}
            </select>

            <input type="date" value={date} onChange={(event) => setDate(event.target.value)} placeholder="Date (YYYY-MM-DD)" required />

            <input type="number" value={minutes} onChange={(event) => setMinutes(event.target.value)} placeholder="Minutes" min="1" required />

            <input type="text" value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Location" />

            <details>
                <summary>Parts worked on</summary>
                {sections.map((section) => (
                <label key={section}><input type="checkbox" checked={partsWorkedOn.includes(section)} onChange={() => togglePart(partsWorkedOn, setPartsWorkedOn, section)}/>{section}</label>
                ))}
            </details>

            <details>
            <summary>Parts finished</summary>
            {sections.map((section) => (
                <label key={section}><input type="checkbox" checked={partsFinished.includes(section)} onChange={() => togglePart(partsFinished, setPartsFinished, section)}/>{section}</label>
            ))}
            </details>

            <select value={mood} onChange={(event) => setMood(event.target.value)} placeholder="Mood" required>
                <option value="">Choose below</option>
                <option value="Sluggish">Sluggish</option>
                <option value="Relaxing">Relaxing</option>
                <option value="Exciting">Exciting</option>
                <option value="Productive">Productive</option>
                <option value="Focused">Focused</option>
                <option value="Frustrating">Frustrating</option>
                <option value="Disastrous">Disastrous</option>
            </select>

            <textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Notes" />

            <button type="submit">Log session</button>
        </form>
    );
}

export default SessionForm;