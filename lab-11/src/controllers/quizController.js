const db = require('../config/db');
const quizService = require('../services/quizService');

// Получение вопросов БЕЗ передачи правильного ответа клиенту (п. 5 задания)
exports.getQuestions = async (req, res, next) => {
    try {
        const { category, difficulty } = req.query;
        let query = `
            SELECT q.id, q.category_id, c.name AS category_name, q.question_text,
                   q.option_a, q.option_b, q.option_c, q.option_d, q.difficulty
            FROM questions q
            LEFT JOIN categories c ON q.category_id = c.id
            WHERE 1=1
        `;
        const params = [];

        if (category) {
            params.push(category);
            query += ` AND q.category_id = $${params.length}`;
        }
        if (difficulty) {
            params.push(difficulty);
            query += ` AND q.difficulty = $${params.length}`;
        }

        query += ' ORDER BY q.id ASC';
        const result = await db.query(query, params);
        res.json(result.rows);
    } catch (err) {
        next(err);
    }
};

exports.getQuestionById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await db.query(
            `SELECT id, category_id, question_text, option_a, option_b, option_c, option_d, difficulty
             FROM questions WHERE id = $1`,
            [id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Вопрос не найден' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        next(err);
    }
};

exports.createQuestion = async (req, res, next) => {
    try {
        const {
            category_id,
            question_text,
            option_a,
            option_b,
            option_c,
            option_d,
            correct_option,
            difficulty = 'medium',
        } = req.body;

        const result = await db.query(
            `INSERT INTO questions
             (category_id, question_text, option_a, option_b, option_c, option_d, correct_option, difficulty)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
             RETURNING *`,
            [category_id, question_text.trim(), option_a, option_b, option_c, option_d, correct_option, difficulty]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        next(err);
    }
};

exports.updateQuestion = async (req, res, next) => {
    try {
        const { id } = req.params;
        const {
            category_id,
            question_text,
            option_a,
            option_b,
            option_c,
            option_d,
            correct_option,
            difficulty = 'medium',
        } = req.body;

        const result = await db.query(
            `UPDATE questions
             SET category_id = $1, question_text = $2, option_a = $3, option_b = $4,
                 option_c = $5, option_d = $6, correct_option = $7, difficulty = $8
             WHERE id = $9
             RETURNING *`,
            [category_id, question_text.trim(), option_a, option_b, option_c, option_d, correct_option, difficulty, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Вопрос не найден' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        next(err);
    }
};

exports.deleteQuestion = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await db.query('DELETE FROM questions WHERE id = $1 RETURNING *', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Вопрос не найден' });
        }
        res.json({ message: 'Вопрос удалён', deleted: result.rows[0] });
    } catch (err) {
        next(err);
    }
};

// Проверка одного ответа на сервере
exports.answerQuestion = async (req, res, next) => {
    try {
        const { questionId, selectedOption } = req.body;
        if (!questionId || !selectedOption) {
            return res.status(400).json({ error: 'Передайте questionId и selectedOption (A, B, C или D)' });
        }
        const checkResult = await quizService.checkAnswer(questionId, selectedOption);
        res.json(checkResult);
    } catch (err) {
        next(err);
    }
};

// Завершение викторины, подсчёт статистики и сохранение в results
exports.finishQuiz = async (req, res, next) => {
    try {
        const { userId = 1, categoryId = null, answers = [] } = req.body;
        if (!Array.isArray(answers) || answers.length === 0) {
            return res.status(400).json({ error: 'Массив answers не должен быть пустым' });
        }

        let correctCount = 0;
        let totalScore = 0;

        for (const item of answers) {
            const check = await quizService.checkAnswer(item.questionId, item.selectedOption);
            if (check.isCorrect) correctCount += 1;
            totalScore += check.points;
        }

        const totalQuestions = answers.length;
        const accuracy = Math.round((correctCount / totalQuestions) * 100);

        const saved = await db.query(
            `INSERT INTO results (user_id, category_id, score, total_questions)
             VALUES ($1, $2, $3, $4) RETURNING *`,
            [userId, categoryId, totalScore, totalQuestions]
        );

        res.status(201).json({
            result: saved.rows[0],
            correctCount,
            totalQuestions,
            accuracy,
        });
    } catch (err) {
        next(err);
    }
};

exports.getMyResults = async (req, res, next) => {
    try {
        const userId = req.query.userId || 1;
        const result = await db.query(
            `SELECT r.id, r.score, r.total_questions, r.created_at, c.name AS category_name
             FROM results r
             LEFT JOIN categories c ON r.category_id = c.id
             WHERE r.user_id = $1
             ORDER BY r.created_at DESC`,
            [userId]
        );
        res.json(result.rows);
    } catch (err) {
        next(err);
    }
};

exports.getLeaderboard = async (req, res, next) => {
    try {
        const result = await db.query(
            `SELECT u.id, u.username, COALESCE(SUM(r.score), 0)::int AS total_score,
                    COUNT(r.id)::int AS games_played
             FROM users u
             LEFT JOIN results r ON u.id = r.user_id
             GROUP BY u.id, u.username
             ORDER BY total_score DESC
             LIMIT 10`
        );
        res.json(result.rows);
    } catch (err) {
        next(err);
    }
};
exports.hintFiftyFifty = async (req, res, next) => {
    try {
        const { questionId } = req.body;
        if (!questionId) {
            return res.status(400).json({ error: 'Передайте questionId' });
        }
        const data = await quizService.getFiftyFifty(questionId);
        res.json(data);
    } catch (err) {
        next(err);
    }
};