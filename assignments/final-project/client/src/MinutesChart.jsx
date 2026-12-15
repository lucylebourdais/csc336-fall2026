// this component takes a sweater's weeks and turns them into Chart.js bar chart
// hovering the mouse over a bar shows a tooltip like "Week of Dec 7: 200 mins over 3 sessions"
import {Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Title} from "chart.js";
import {Bar} from "react-chartjs-2";
import { chartColors, darkColors } from "./colors";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Title)

function MinutesChart({ weeks, selectedWeek, onSelectWeek, colorIndex }){
    if (weeks.length === 0){
        return <p>No sessions logged yet</p>
    }

    const labels = weeks.map((week) => {
        return new Date(week.week).toLocaleDateString(undefined, { month: "short", day: "numeric", timeZone: "UTC"}) // formats each week's start date as "Nov 2"
    });

    // each dataset is 1 set of bars
    const data = { 
        labels: labels, 
        datasets: [{label: "Minutes knit", data: weeks.map((week) => week.minutes), 
        backgroundColor: weeks.map((week) => 
            selectedWeek && selectedWeek.projectId === week.projectId && selectedWeek.week === week.week ?darkColors[colorIndex] :chartColors[colorIndex]),
        borderRadius: 4
    }]} // labels are x positions

    // responsive: chart fills its container width
    // beginAtZero makes bars start at 0 so that small weeks don't look empty
    const options = {responsive: true, onClick: (event, elements) => {
        if (elements.length > 0) {
            onSelectWeek(weeks[elements[0].index]);}},
        onHover: (event, elements) => {
        if (elements.length > 0) {
            event.native.target.style.cursor ="pointer";
        } else{
            event.native.target.style.cursor ="default";
        }},   
        plugins: { legend: {display: false} , title: {display: true, text: "Minutes per week"}, tooltip: {callbacks: { title: (items) => "Week of " + items[0].label, label: (item) => {
        const week = weeks[item.dataIndex];
        return week.minutes + " mins over " + week.sessionCount + " sessions"
    }}}}, scales: { y: { beginAtZero: true, title: {display: true, text: "Mins"}}}};

    return <Bar data={data} options={options} />
};

export default MinutesChart;