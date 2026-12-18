const db = require('../config/db');

exports.register = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ error: 'Заполните username, email и password' });
        }
        const result = await db.query(
            'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email, created_at',
            [username.trim(), email.trim(), password]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        next(err);
    }
};

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Укажите email и password' });
        }
        const result = await db.query(
            'SELECT id, username, email FROM users WHERE email = $1 AND password_hash = $2',
            [email.trim(), password]
        );
        if (result.rows.length === 0) {
            return res.status(401).json({ error: 'Неверный email или пароль' });
        }
        res.json({ message: 'Вход выполнен', user: result.rows[0] });
    } catch (err) {
        next(err);
    }
};