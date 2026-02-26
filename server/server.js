// server.js
const express = require('express');
const cors = require('cors');
const db = require('./db'); // Import database connection

const app = express();

// Middleware
app.use(cors());          // Allow requests from React frontend
app.use(express.json());  // Parse JSON request bodies

//  Root route (homepage for backend)
app.get('/', (req, res) => {
    res.send("Backend is running! ");
});

//  Diagnostic route to check database status
app.get('/debug', (req, res) => {
    const status = {
        server: "Running",
        database_connection: "Checking...",
        bookings_table: "Checking...",
        errors: []
    };

    db.query("SELECT 1", (err) => {
        if (err) {
            status.database_connection = "FAILED";
            status.errors.push(`Connection error: ${err.message}`);
        } else {
            status.database_connection = "OK";
        }

        db.query("SHOW COLUMNS FROM bookings", (err, results) => {
            if (err) {
                status.bookings_table = "NOT FOUND or ERROR";
                status.errors.push(`Table error: ${err.message}`);
            } else {
                const columns = results.map(c => c.Field);
                status.bookings_table = "FOUND";
                status.detected_columns = columns;
                const required = ['name', 'email', 'eventType', 'eventDate', 'eventTime', 'investment_level', 'guest_capacity'];
                status.missing_columns = required.filter(col => !columns.includes(col));
                if (status.missing_columns.length > 0) {
                    status.errors.push(`Missing columns: ${status.missing_columns.join(', ')}`);
                }
            }
            res.json(status);
        });
    });
});

//  Route to save a booking
app.post('/book-event', (req, res) => {
    const { name, email, eventType, eventDate, eventTime, investment_level, guest_capacity } = req.body;
    console.log("Received booking request:", { name, email, eventType, investment_level, guest_capacity });

    const sql = "INSERT INTO bookings (name, email, eventType, eventDate, eventTime, investment_level, guest_capacity) VALUES (?, ?, ?, ?, ?, ?, ?)";
    db.query(sql, [name, email, eventType, eventDate, eventTime, investment_level, guest_capacity], (err, result) => {
        if (err) {
            console.error("!!! DATABASE ERROR (Insert):", err);
            // Return full error details to help the user identify the problem
            return res.status(500).json({
                error: "Database Error",
                message: err.message,
                code: err.code,
                sqlMessage: err.sqlMessage
            });
        }
        res.send(" Booking saved successfully!");
    });
});

//  Route to fetch all bookings
app.get('/bookings', (req, res) => {
    // We try to select all, if created_at fails, we fall back to a safer query
    const sql = "SELECT * FROM bookings";
    db.query(sql, (err, results) => {
        if (err) {
            console.error("!!! DATABASE ERROR (Fetch):", err.message);
            return res.status(500).send(`Database error: ${err.message}`);
        }
        res.json(results);
    });
});


// Start the server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(` Server running on http://localhost:${PORT}`);

    // Schema Check on Startup
    db.query("SHOW COLUMNS FROM bookings", (err, results) => {
        if (err) {
            console.error("!!! DATABASE ERROR: 'bookings' table not found or error accessing it.");
        } else {
            const columns = results.map(c => c.Field);
            const required = ['name', 'email', 'eventType', 'eventDate', 'eventTime', 'investment_level', 'guest_capacity'];
            const missing = required.filter(col => !columns.includes(col));
            if (missing.length > 0) {
                console.warn(`!!! DATABASE WARNING: Missing columns in 'bookings' table: ${missing.join(', ')}`);
            } else {
                console.log(" Database schema for 'bookings' looks good!");
            }
        }
    });
});
