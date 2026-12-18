exports.validateQuestion = (req, res, next) => {
    const {
        category_id,
        question_text,
        option_a,
        option_b,
        option_c,
        option_d,
        correct_option,
        difficulty,
    } = req.body;

    if (!category_id || Number.isNaN(Number(category_id))) {
        return res.status(400).json({ error: 'Некорректный или отсутствующий category_id' });
    }
    if (!question_text || typeof question_text !== 'string' || !question_text.trim()) {
        return res.status(400).json({ error: 'Текст вопроса обязателен' });
    }
    if (!option_a || !option_b || !option_c || !option_d) {
        return res.status(400).json({ error: 'Необходимо заполнить все 4 варианта ответа (A, B, C, D)' });
    }
    if (!['A', 'B', 'C', 'D'].includes(String(correct_option).toUpperCase())) {
        return res.status(400).json({ error: 'Поле correct_option должно быть A, B, C или D' });
    }
    if (difficulty && !['easy', 'medium', 'hard'].includes(difficulty)) {
        return res.status(400).json({ error: 'Сложность должна быть easy, medium или hard' });
    }

    req.body.correct_option = String(correct_option).toUpperCase();
    next();
};

exports.validateCategory = (req, res, next) => {
    const { name } = req.body;
    if (!name || typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({ error: 'Название категории обязательно' });
    }
    next();
};