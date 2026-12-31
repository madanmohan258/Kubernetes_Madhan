const express = require("express");

const app = express();
const PORT = 3000;

// Docker backend connection
const BACKEND_URL = process.env.BACKEND_URL || "http://flask-backend:5000";

app.get("/", (req, res) => {
    res.send(`
        <html>
        <head>
            <title>AWS Docker Deployment</title>
        </head>
        <body style="font-family:Arial;text-align:center;margin-top:100px">
            <h1>AWS Docker Deployment</h1>
            <h2>Express Frontend Container</h2>
            <p id="result">Checking Flask backend...</p>

            <script>
                fetch('/api/hello')
                    .then(response => response.json())
                    .then(data => {
                        document.getElementById('result').innerText = data.message;
                    })
                    .catch(() => {
                        document.getElementById('result').innerText = 'Backend connection failed';
                    });
            </script>
        </body>
        </html>
    `);
});

app.get("/api/hello", async (req, res) => {
    try {
        const response = await fetch(`${BACKEND_URL}/api/hello`);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error(error.message);
        res.status(502).json({
            error: "Backend unavailable"
        });
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express running on port ${PORT}`);
});

