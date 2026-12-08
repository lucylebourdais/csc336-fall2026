// Basic skeleton of an express server that serves static files from the public directory.
// import express from 'express';

// const app = express();

// app.use(express.static('public'));

// app.listen(3000)


import express from 'express';

const app = express();

app.use(express.static('public'));

app.get("/count", (req, res) => {
    console.log("hello");
    count ++;

    res.json({ count }); //return something from server
});

app.listen(3000)