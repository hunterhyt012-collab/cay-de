const express = require('express');
const router = express.Router();

// Example: Get all progress (mock)
router.get('/', (req, res) => {
    res.json([
        { id: 1, userId: 1, flashcardId: 1, examId: null, score: 80, lastReview: '2026-01-30', repetitionCount: 2 },
        { id: 2, userId: 2, flashcardId: null, examId: 2, score: 90, lastReview: '2026-01-29', repetitionCount: 1 }
    ]);
});

// ...other progress routes (update, stats)...

module.exports = router;
