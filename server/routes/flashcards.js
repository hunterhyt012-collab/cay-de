const express = require('express');
const router = express.Router();

// Example: Get all flashcards (mock)
router.get('/', (req, res) => {
    res.json([
        { id: 1, title: 'Flashcard 1', content: 'Nội dung 1', userId: 1 },
        { id: 2, title: 'Flashcard 2', content: 'Nội dung 2', userId: 2 }
    ]);
});

// ...other flashcard routes (create, update, delete)...

module.exports = router;
