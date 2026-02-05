// Include the nodejs File system into your program
const fs = require('fs');

let january = "48,42,68\n";
january += "48,42,69\n";
january += "49,42,69\n";
january += "49,42,61\n";
january += "49,42,65\n";
january += "49,42,62\n";
january += "49,42,62\n";

// Write the january temperature data to sfjanaverages.txt
fs.writeFile('sfjanaverages.txt', january, (err) => {
    if (err) {
        console.error('Error writing file:', err);
        return;
    }
    console.log('sfjanaverages.txt has been created successfully!');
    console.log('\nContents of the file:');
    console.log(january);
    
    // Read the file and split into array
    fs.readFile('sfjanaverages.txt', 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading file:', err);
            return;
        }
        
        console.log('--- Reading and splitting file contents ---\n');
        
        // Split by newline to create array
        const lines = data.split('\n');
        
        // Display each line in the array
        lines.forEach((line, index) => {
            if (line) {
                const temps = line.split(',');
                const mean = temps[0];
                const low = temps[1];
                const high = temps[2];
                
                console.log(`Day${index + 1}`);
                console.log(`Mean:${mean}`);
                console.log(`Low:${low}`);
                console.log(`High:${high}`);
                console.log('');
            }
        });
    });
});