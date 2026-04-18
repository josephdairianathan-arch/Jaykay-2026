const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// ✅ MIDDLEWARE FIRST
app.use(cors());
app.use(express.json());   // 👈 VERY IMPORTANT

// ✅ ROUTES AFTER
const authRoutes = require('./routes/authRoutes');
const jobRoutes = require('./routes/jobRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);

// ✅ STATIC LAST
app.use(express.static(path.join(__dirname, 'frontend')));

// Test route
app.get('/', (req, res) => {
    res.send('API Running...');
});

app.listen(5000, () => console.log("Server running on port 5000"));
// ✅ VERY IMPORTANT: manual headers (fixes all CORS issues)
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");

    // ✅ handle preflight request
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }

    next();
});


// Test Route
app.get('/', (req, res) => {
    res.send('API Running...');
});

// Server Start
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

async function applyJob(jobId) {
    const email = prompt("Enter your email to apply:");

    if (!email) return;

    try {
        const res = await fetch("http://localhost:5000/api/jobs/apply", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                job_id: jobId,
                user_email: email
            })
        });

        const result = await res.json();
        alert(result.message);

    } catch (error) {
        console.error(error);
        alert("Error applying job");
    }
}
function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}