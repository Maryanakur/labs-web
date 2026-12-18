module.exports = (err, req, res, next) => {
    console.error(err);

    if (err.code === '23503') {
        return res.status(400).json({ error: 'Нарушение внешнего ключа: связанная запись не найдена' });
    }
    if (err.code === '23505') {
        return res.status(409).json({ error: 'Запись с такими уникальными данными уже существует' });
    }
    if (err.code === 'ECONNREFUSED') {
        return res.status(503).json({ error: 'Нет подключения к базе данных PostgreSQL' });
    }

    const status = err.status || 500;
    res.status(status).json({ error: err.message || 'Внутренняя ошибка сервера' });
};