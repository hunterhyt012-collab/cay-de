const express = require('express');
const router = express.Router();

// Example: Get all ratings (mock)
router.get('/', (req, res) => {
    res.json([
        { id: 1, userId: 1, flashcardId: 1, examId: null, rating: 5 },
        { id: 2, userId: 2, flashcardId: null, examId: 2, rating: 4 }
    ]);
});

// ...other rating routes (create, update)...

module.exports = router;
