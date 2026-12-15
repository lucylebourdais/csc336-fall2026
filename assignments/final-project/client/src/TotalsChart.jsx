// dougnut chart that displays how knitting time is split between projects
// one color slice per project
import {Chart as ChartJS, Tooltip, Title, ArcElement, Legend} from "chart.js";
import {Doughnut} from "react-chartjs-2";

import { chartColors } from "./colors";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

function TotalsChart({ projects, weeklyStats}) {
    const labels = projects.map((project) => project.name);
    const totals = projects.map((project) => 
        weeklyStats.filter((week) => week.projectId === project._id).reduce((sum, week) => sum + week.minutes, 0) // .reduce() walks the array carrying a running total
    );

    const allMinutes = totals.reduce((sum, minutes) => sum + minutes, 0); // adds sweaters' totals together for % in the tooltip

    if (allMinutes === 0){
        return <p>No knitting time logged yet</p>
    }

    const data = {
        labels: labels,
        datasets: [
            {label: "Minutes", data: totals, backgroundColor: chartColors}
        ]}

    const options = {
        plugins: {
            title: {display: true, text: "Time spent knitting"}, 
            legend: { position: "bottom"}, 
            tooltip: {
                callbacks: {
                    label: (item) => {
                    const hours = (item.raw / 60).toFixed(1);
                    const percent = Math.round((item.raw / allMinutes) * 100)
                    return hours + " hours (" + percent + "%)"
    }}}}}

    return <Doughnut data={data} options={options} />

}

export default TotalsChart;