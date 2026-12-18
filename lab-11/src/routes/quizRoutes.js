const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');
const { validateQuestion } = require('../middleware/validateQuiz');

router.get('/questions', quizController.getQuestions);
router.get('/questions/:id', quizController.getQuestionById);
router.post('/questions', validateQuestion, quizController.createQuestion);
router.put('/questions/:id', validateQuestion, quizController.updateQuestion);
router.delete('/questions/:id', quizController.deleteQuestion);

router.post('/quiz/hint-5050', quizController.hintFiftyFifty);
router.post('/quiz/answer', quizController.answerQuestion);
router.post('/quiz/finish', quizController.finishQuiz);
router.get('/results/me', quizController.getMyResults);
router.get('/leaderboard', quizController.getLeaderboard);

module.exports = router;
