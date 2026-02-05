const bodyParser = require('body-parser');
const express = require('express');
const app = express();
app.use(bodyParser.json());

app.get('/', (req, res) => {
res.sendFile(__dirname + '/index.html');
})

app.post('/calculate-bmi', (req, res) => {
    const { weight, height } = req.body;
    if (!weight || !height || weight <= 0 || height <= 0) {
        return res.status(400).json({ error: 'Invalid weight or height' });
    }
    const bmi = weight / ((height / 100) ** 2);
    let category = '';
    if (bmi < 18.5) {
        category = 'Underweight';
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = 'Normal weight';
    } else if (bmi >= 25 && bmi < 29.9) {
        category = 'Overweight';
    } else {
        category = 'Obesity';
    }
    res.json({ bmi: bmi.toFixed(2), category });
});
app.listen(3000, () => {
    console.log('BMI Calculator service is running on port 3000');
}); 