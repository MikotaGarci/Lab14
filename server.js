const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware для статичних файлів
app.use(express.static(path.join(__dirname)));

// Роути для сторінок
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/task1', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/task2', (req, res) => {
    res.sendFile(path.join(__dirname, 'layout.html'));
});

app.get('/api/info', (req, res) => {
    res.json({
        project: 'Адаптивний веб-сайт з Bootstrap',
        tasks: ['Завдання 1 - Адаптивна розмітка', 'Завдання 2 - Адаптивний макет'],
        technologies: ['HTML5', 'Bootstrap 5', 'CSS3', 'Node.js', 'Express.js'],
        author: 'Студент',
        date: new Date().toISOString().split('T')[0]
    });
});

