const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// 1. THE SUBMIT ROUTE (What the traveler sees)
app.post('/submit-trip', (req, res) => {
    const { name, date, destination, travelers } = req.body;
    const entry = `${name},${date},${destination},${travelers}\n`;

    fs.appendFile('bookings.txt', entry, (err) => {
        if (err) return res.status(500).send("Save Error");
        
        // Premium Success Message
        res.send(`
            <div style="text-align:center; padding:100px; font-family:'Segoe UI', sans-serif; background:#f4f7f6; height:100vh;">
                <div style="background:white; padding:50px; display:inline-block; border-radius:20px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
                    <h1 style="color:#2d6a4f;">✓ Inquiry Sent!</h1>
                    <p style="color:#555;">Namaste ${name}, our Himachal experts will contact you shortly.</p>
                    <a href="/" style="text-decoration:none; background:#2d6a4f; color:white; padding:12px 25px; border-radius:30px; display:inline-block; margin-top:20px;">Return Home</a>
                </div>
            </div>
        `);
    });
});

// 2. THE ADMIN DASHBOARD (The "Secret" Owner Link)
app.get('/owner-dashboard', (req, res) => {
    fs.readFile('bookings.txt', 'utf8', (err, data) => {
        if (err) return res.send("No bookings found yet.");

        const rows = data.trim().split('\n').map(line => line.split(','));
        
        let tableRows = rows.map(row => `
            <tr>
                <td style="padding:12px; border-bottom:1px solid #ddd;">${row[0]}</td>
                <td style="padding:12px; border-bottom:1px solid #ddd;">${row[1]}</td>
                <td style="padding:12px; border-bottom:1px solid #ddd;">${row[2]}</td>
                <td style="padding:12px; border-bottom:1px solid #ddd;">${row[3]}</td>
            </tr>
        `).join('');

        res.send(`
            <div style="font-family:sans-serif; padding:40px; background:#f0f2f5; min-height:100vh;">
                <h2 style="color:#1a365d;">Himachal Travels - Owner Dashboard</h2>
                <table style="width:100%; background:white; border-collapse: collapse; border-radius:10px; overflow:hidden; box-shadow:0 4px 6px rgba(0,0,0,0.1);">
                    <thead style="background:#1a365d; color:white;">
                        <tr>
                            <th style="padding:15px; text-align:left;">Client Name</th>
                            <th style="padding:15px; text-align:left;">Travel Date</th>
                            <th style="padding:15px; text-align:left;">Destination</th>
                            <th style="padding:15px; text-align:left;">Travelers</th>
                        </tr>
                    </thead>
                    <tbody>${tableRows}</tbody>
                </table>
                <p style="margin-top:20px; color:#666;">Note: This is a private page for the owner only.</p>
            </div>
        `);
    });
});

app.listen(PORT, () => {
    console.log(`Panda Server running at http://localhost:${PORT}`);
});