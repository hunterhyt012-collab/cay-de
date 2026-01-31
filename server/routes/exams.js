const express = require('express');
const router = express.Router();

// Example: Get all exams (mock)
router.get('/', (req, res) => {
    res.json([
        { id: 1, title: 'Đề thi 1', questions: [], userId: 1 },
        { id: 2, title: 'Đề thi 2', questions: [], userId: 2 }
    ]);
});

// ...other exam routes (create, update, delete)...

module.exports = router;
