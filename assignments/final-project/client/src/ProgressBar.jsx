// The progress bar is a visual representation of how much of a project has been completed
// Complete parts of a project are displayed as one color in the progress bar, with in-progress parts displayed as another color. 
function ProgressBar({ parts }) {
    const completedParts = parts.filter(part => part.status === "complete").length; 
    const inProgressParts = parts.filter(part => part.status === "in progress").length;

    const totalParts = parts.length;

    // Calculate the percentage of completed, in-progress, and incomplete parts
    // 2 inner bars get their widths from these percentages
    const completedPercentage = (completedParts / totalParts) * 100;
    const inProgressPercentage = (inProgressParts / totalParts) * 100;

    return (
        <div>
            {/* Outer bar */}
            <div className="progressTrack" style={{ display: "flex", height: "20px", width: "500px", backgroundColor: "#cccccc", borderRadius: "5px", overflow: "hidden" }}>
                <div className="completed" style={{ width: `${completedPercentage}%`, backgroundColor: "#6aa84f" }}></div>
                <div className="in-progress" style={{ width: `${inProgressPercentage}%`, backgroundColor: "#a1b897" }}></div>
            </div>
            <p className="caption">{completedParts} of {totalParts} sections completed</p>
        </div>
    );
}

export default ProgressBar;