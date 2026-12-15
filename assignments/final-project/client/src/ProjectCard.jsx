// A card that holds all of a project's information: name, yarn, dates, and progress bar
import ProgressBar from "./ProgressBar.jsx";
import MinutesChart from "./MinutesChart.jsx";

function ProjectCard({ project, weeks, selectedWeek, onSelectWeek, colorIndex }) {
    const startDate = new Date(project.startDate).toLocaleDateString(undefined, { timeZone: "UTC" }); // built in prop that formats the date so calendar dates are consistent across time zones

    return (
        <div className="projectCard">
            <h2>{project.name}</h2>
            <p>Yarn: {project.yarn.brand} - {project.yarn.colors.join(", ")}</p>
            <p>Started: {startDate}</p>
            <ProgressBar parts={project.parts} />
            <ul>
                {project.parts.map((part) => ( // .map() turns each part into a <li>
                    <li key={part.section}>{part.section}: {part.status}</li>
                ))}
            </ul>
            <div className="chartBox">
                <MinutesChart colorIndex={colorIndex} weeks={weeks} selectedWeek={selectedWeek} onSelectWeek={onSelectWeek} />
            </div>
        </div>

    )
}
export default ProjectCard;