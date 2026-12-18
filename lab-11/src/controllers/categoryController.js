const db = require('../config/db');

exports.getCategories = async (req, res, next) => {
    try {
        const result = await db.query('SELECT * FROM categories ORDER BY id ASC');
        res.json(result.rows);
    } catch (err) {
        next(err);
    }
};

exports.createCategory = async (req, res, next) => {
    try {
        const { name, description = '', icon = 'folder' } = req.body;
        const result = await db.query(
            'INSERT INTO categories (name, description, icon) VALUES ($1, $2, $3) RETURNING *',
            [name.trim(), description, icon]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        next(err);
    }
};

exports.updateCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, description = '', icon = 'folder' } = req.body;
        const result = await db.query(
            'UPDATE categories SET name = $1, description = $2, icon = $3 WHERE id = $4 RETURNING *',
            [name.trim(), description, icon, id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Категория не найдена' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        next(err);
    }
};

exports.deleteCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await db.query('DELETE FROM categories WHERE id = $1 RETURNING *', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Категория не найдена' });
        }
        res.json({ message: 'Категория удалена', deleted: result.rows[0] });
    } catch (err) {
        next(err);
    }
};