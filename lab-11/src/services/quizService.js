const db = require('../config/db');

exports.checkAnswer = async (questionId, selectedOption) => {
    const result = await db.query(
        'SELECT correct_option, difficulty FROM questions WHERE id = $1',
        [questionId]
    );

    if (result.rows.length === 0) {
        const err = new Error('Вопрос не найден');
        err.status = 404;
        throw err;
    }

    const { correct_option, difficulty } = result.rows[0];
    const normalized = String(selectedOption || '').toUpperCase();
    const isCorrect = normalized === correct_option;

    const pointsMap = { hard: 30, medium: 20, easy: 10 };
    const points = isCorrect ? (pointsMap[difficulty] || 10) : 0;

    return {
        isCorrect,
        correctOption: correct_option,
        points,
    };
};
exports.getFiftyFifty = async (questionId) => {
    const result = await db.query(
        'SELECT correct_option FROM questions WHERE id = $1',
        [questionId]
    );

    if (result.rows.length === 0) {
        const err = new Error('Вопрос не найден');
        err.status = 404;
        throw err;
    }

    const correct = result.rows[0].correct_option;
    const wrongOptions = ['A', 'B', 'C', 'D'].filter((opt) => opt !== correct);

    // Перемешиваем неверные варианты и берём два
    for (let i = wrongOptions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [wrongOptions[i], wrongOptions[j]] = [wrongOptions[j], wrongOptions[i]];
    }

    return { eliminate: wrongOptions.slice(0, 2) };
};