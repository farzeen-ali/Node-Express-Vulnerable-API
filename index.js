const express = require('express');
const app = express();

app.get('/calculate', (req, res) => {
    const formula = req.query.formula;
    const result = eval(formula); 
    res.send(`Result: ${result}`);
});

app.listen(3000, () => console.log('Server running on port 3000'));
