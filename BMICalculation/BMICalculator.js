const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('BMI Calculator Service');
})

app.listen(3000, () => {
    console.log('BMI Calculator service is running on port 3000');
});