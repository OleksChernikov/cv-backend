const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

app.use(cors({
    origin: 'http://localhost:4200'
}));

app.use(bodyParser.json());

let savedCVData = null; 

app.post('/api/save-cv', (req, res) => {
    const cvData = req.body;

    if (!cvData || !cvData.allElements) {
        return res.status(400).send({ message: 'Недійсний формат даних CV.' });
    }

    savedCVData = cvData;
    console.log('Дані CV успішно збережено:', savedCVData);
    
    res.status(200).send({ 
        message: 'Дані CV успішно збережено!', 
        id: new Date().getTime()
    });
});

app.get('/api/cv', (req, res) => {
    if (savedCVData) {
        res.status(200).json(savedCVData);
    } else {
        res.status(404).send({ message: 'Дані CV не знайдено.' });
    }
});

app.listen(port, () => {
    console.log(`Backend-сервер запущено на http://localhost:${port}`);
});
