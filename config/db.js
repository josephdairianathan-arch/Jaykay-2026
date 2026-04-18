const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Win@win#123', // your mysql password
    database: 'manpower_db'
});

db.connect((err) => {
    if (err) {
        console.error('DB Connection Failed:', err);
    } else {
        console.log('MySQL Connected...');
    }
});

module.exports = db;