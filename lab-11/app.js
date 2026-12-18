const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const categoryRoutes = require('./src/routes/categoryRoutes');
const quizRoutes = require('./src/routes/quizRoutes');
const authRoutes = require('./src/routes/authRoutes');
const errorHandler = require('./src/middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/categories', categoryRoutes);
app.use('/api/auth', authRoutes);
app.use('/api', quizRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});