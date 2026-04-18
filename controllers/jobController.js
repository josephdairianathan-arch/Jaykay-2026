const db = require('../config/db');

exports.createJob = (req, res) => {
    const { title, company, location, salary, description } = req.body;

    const sql = "INSERT INTO jobs (title, company, location, salary, description) VALUES (?, ?, ?, ?, ?)";

    db.query(sql, [title, company, location, salary, description], (err, result) => {
        if (err) {
            console.log(err);
            return res.json({ message: "Error posting job" });
        }

        res.json({ message: "Job posted successfully" });
    });
};
exports.getJobs = (req, res) => {
    const { search, location } = req.query;

    let sql = "SELECT * FROM jobs WHERE 1=1";
    let values = [];

    if (search) {
        sql += " AND title LIKE ?";
        values.push(`%${search}%`);
    }

    if (location) {
        sql += " AND location LIKE ?";
        values.push(`%${location}%`);
    }

    sql += " ORDER BY created_at DESC";

    db.query(sql, values, (err, results) => {
        if (err) {
            console.log(err);
            return res.json({ message: "Error fetching jobs" });
        }

        res.json(results);
    });
};
exports.applyJob = (req, res) => {
    const { job_id, user_email } = req.body;

    const sql = "INSERT INTO applications (job_id, user_email) VALUES (?, ?)";

    db.query(sql, [job_id, user_email], (err, result) => {
        if (err) {
            console.log(err);
            return res.json({ message: "Error applying job" });
        }

        res.json({ message: "Applied successfully" });
    });
};
exports.getApplications = (req, res) => {
    const sql = `
        SELECT a.id, a.user_email, a.created_at,
               j.title, j.company, j.location
        FROM applications a
        JOIN jobs j ON a.job_id = j.id
        ORDER BY a.created_at DESC
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.log(err);
            return res.json({ message: "Error fetching applications" });
        }

        res.json(results);
    });
};