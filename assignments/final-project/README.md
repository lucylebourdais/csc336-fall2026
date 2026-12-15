https://knittingtracker.onrender.com 

I created a knitting tracker for sweater projects. It shows you your projects with progress bars tracking progress, allows you to log knitting sessions using a form, lists your sessions, and charts how much you've worked on each project.

I chose to dive deep on using libraries. I used Chart.js with react-chartjs-2
1. there are 2 kinds of charts: bar graphs that display weekly time spent on each project, and a doughnut graph of total time spent across projects, both built with MongoDB data
2. they update when you log a session
3. I utilized custom tooltip callbacks
4. Clicking a bar under a project filters the sessions by week
5. used a time-range filter to change the display of the doughnut graph
6. I also used $group $dateTrunc and $sort to implement an aggregation route

Look at:
1. client/src/MinutesChart.jsx
2. client/src/TotalsChart.jsx
3. client/src/App.jsx
4. server/server.js