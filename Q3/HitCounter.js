const express = require('express');
const fs = require('fs');
const app = express();

app.get('/', (req, res) => {
    
    // Read the current counter value from counter.txt
    fs.readFile('counter.txt', 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading file:', err);
            return res.status(500).send('Error reading counter');
        }
        
        // Parse the counter value and increment by 1
        let counter = parseInt(data) || 0;
        counter++;
        
        // Write the updated counter back to counter.txt
        fs.writeFile('counter.txt', counter.toString(), (err) => {
            if (err) {
                console.error('Error writing file:', err);
                return res.status(500).send('Error updating counter');
            }
            
            // Send response based on counter value
            if (counter === 1) {
                res.send(`<h1>Welcome to my webpage! It is your first time visiting</h1>`);
            } else {
                res.send(`<h1>This page has ${counter} hits!</h1>`);
            }
        });
    });
});

app.listen(3000, () => {
    console.log('Hit Counter server is running on port 3000');
    console.log('Visit http://localhost:3000');
});