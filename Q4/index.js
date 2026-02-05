const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.post('/', (req, res) => {
    const firstName = req.body.first_name;
    const lastName = req.body.last_name;
    
    if (!firstName || !lastName || firstName.trim() === '' || lastName.trim() === '') {
        return res.send('You must enter both your first name and last name!');
    }
    
    const guestData = `${firstName},${lastName}\n`;
    
    fs.appendFile('guest.txt', guestData, (err) => {
        if (err) {
            console.error('Error writing to file:', err);
            return res.status(500).send('Error saving guest information');
        }
        
        res.sendFile(__dirname + '/thankyou.html');
    });
});

app.get('/guestbook', (req, res) => {
    fs.readFile('guest.txt', 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading file:', err);
            return res.status(500).send('Error reading guest book');
        }
        
        res.setHeader("Content-Type", "text/html");

        const guests = data.trim().split('\n').filter(line => line);
        
        // Write HTML response
        res.write('<h1>The number of guests is ' + guests.length + '.</h1>');
        res.write('<br/>');
        
        // Display each guest
        guests.forEach((guest, index) => {
            const [firstName, lastName] = guest.split(',');
            res.write(`<p><strong>No: ${index + 1}</strong><br/>`);
            res.write(`Fist name: ${firstName}<br/>`);
            res.write(`Last name: ${lastName}</p>`);
        });
        
        res.end();
    });
});

app.listen(3000, () => {
    console.log('Guest Book server is running on port 3000');
    console.log('Visit http://localhost:3000');
});