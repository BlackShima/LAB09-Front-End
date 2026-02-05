const bodyParser = require('body-parser');
const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
res.sendFile(__dirname + '/index.html');
})

app.post('/', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);
    const bmi = weight / ((height / 100) ** 2);
    res.send(`Your BMI is ${bmi}`);
});
app.listen(3000, () => {
    console.log('BMI Calculator service is running on port 3000');
}); 