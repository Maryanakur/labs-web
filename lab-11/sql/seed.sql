TRUNCATE TABLE results, questions, categories, users RESTART IDENTITY CASCADE;

INSERT INTO users (username, email, password_hash) VALUES
('Anna_P', 'anna@example.com', 'hash_anna'),
('Ivan_K', 'ivan@example.com', 'hash_ivan'),
('Maria_S', 'maria@example.com', 'hash_maria');

INSERT INTO categories (name, description, icon) VALUES
('География', 'Вопросы о странах, столицах и континентах', 'globe'),
('Веб-разработка', 'HTML, CSS, JavaScript, Node.js и PostgreSQL', 'code');

INSERT INTO questions (category_id, question_text, option_a, option_b, option_c, option_d, correct_option, difficulty) VALUES
(1, 'Какой из этих городов является столицей Канады?', 'Торонто', 'Оттава', 'Ванкувер', 'Монреаль', 'B', 'easy'),
(1, 'Какая река является самой длинной в мире?', 'Амазонка', 'Нил', 'Янцзы', 'Миссисипи', 'B', 'medium'),
(2, 'Какой HTTP-метод используется для создания нового ресурса в REST API?', 'GET', 'PUT', 'POST', 'DELETE', 'C', 'easy'),
(2, 'Какое ограничение в PostgreSQL обеспечивает ссылочную целостность?', 'PRIMARY KEY', 'UNIQUE', 'FOREIGN KEY', 'NOT NULL', 'C', 'medium');

INSERT INTO results (user_id, category_id, score, total_questions) VALUES
(1, 1, 1250, 10),
(2, 1, 980, 10),
(3, 2, 860, 10);