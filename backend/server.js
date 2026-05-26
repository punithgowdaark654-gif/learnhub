const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

/* ====================================
   MIDDLEWARE
==================================== */

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

/* ====================================
   STATIC FRONTEND FILES
==================================== */

app.use(express.static(path.join(__dirname, "../frontend")));

/* ====================================
   ROUTES
==================================== */

/* ROOT PAGE */

app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "../frontend/login.html"));

});

/* LOGIN PAGE */

app.get("/login", (req, res) => {

    res.sendFile(path.join(__dirname, "../frontend/login.html"));

});

/* REGISTER PAGE */

app.get("/register", (req, res) => {

    res.sendFile(path.join(__dirname, "../frontend/register.html"));

});

/* HOME PAGE */

app.get("/home", (req, res) => {

    res.sendFile(path.join(__dirname, "../frontend/index.html"));

});

/* COURSES PAGE */

app.get("/courses", (req, res) => {

    res.sendFile(path.join(__dirname, "../frontend/courses.html"));

});

/* ABOUT PAGE */

app.get("/about", (req, res) => {

    res.sendFile(path.join(__dirname, "../frontend/about.html"));

});

/* CONTACT PAGE */

app.get("/contact", (req, res) => {

    res.sendFile(path.join(__dirname, "../frontend/contact.html"));

});

/* ENROLL PAGE */

app.get("/enroll", (req, res) => {

    res.sendFile(path.join(__dirname, "../frontend/enroll.html"));

});

/* DASHBOARD PAGE */

app.get("/dashboard", (req, res) => {

    res.sendFile(path.join(__dirname, "../frontend/dashboard.html"));

});

/* COURSE VIDEO PAGE */

app.get("/course-video", (req, res) => {

    res.sendFile(path.join(__dirname, "../frontend/course-video.html"));

});

/* MENTORS PAGE */

app.get("/mentors", (req, res) => {

    res.sendFile(path.join(__dirname, "../frontend/mentors.html"));

});

/* PROJECTS PAGE */

app.get("/projects", (req, res) => {

    res.sendFile(path.join(__dirname, "../frontend/projects.html"));

});

/* CERTIFICATES PAGE */

app.get("/certificates", (req, res) => {

    res.sendFile(path.join(__dirname, "../frontend/certificates.html"));

});

/* ====================================
   MONGODB CONNECTION
==================================== */

mongoose.connect("mongodb://127.0.0.1:27017/online-learning")

.then(() => {

    console.log("✅ MongoDB Connected Successfully");

})

.catch((err) => {

    console.log("❌ MongoDB Connection Error");

    console.log(err);

});

/* ====================================
   404 ERROR PAGE
==================================== */

app.use((req, res) => {

    res.status(404).send(`

    <!DOCTYPE html>

    <html lang="en">

    <head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>404 Page Not Found</title>

    <style>

    body{
        margin:0;
        padding:0;
        display:flex;
        justify-content:center;
        align-items:center;
        height:100vh;
        background:#f5f7fb;
        font-family:Poppins,sans-serif;
    }

    .error-box{
        text-align:center;
    }

    .error-box h1{
        font-size:100px;
        color:#4a00e0;
        margin-bottom:10px;
    }

    .error-box h2{
        font-size:35px;
        margin-bottom:15px;
        color:#222;
    }

    .error-box p{
        color:#666;
        margin-bottom:30px;
        font-size:18px;
    }

    .error-box a{
        display:inline-block;
        padding:14px 26px;
        background:#4a00e0;
        color:#fff;
        text-decoration:none;
        border-radius:10px;
        font-weight:600;
    }

    .error-box a:hover{
        background:#3700b3;
    }

    </style>

    </head>

    <body>

    <div class="error-box">

        <h1>404</h1>

        <h2>Page Not Found</h2>

        <p>
            The page you are looking for does not exist.
        </p>

        <a href="/home">
            Back to Home
        </a>

    </div>

    </body>

    </html>

    `);

});

/* ====================================
   SERVER
==================================== */

const PORT = 5000;

app.listen(PORT, () => {

    console.log(`🚀 Server Running on http://localhost:${PORT}`);

});