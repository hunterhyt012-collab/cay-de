const express = require('express');
const router = express.Router();

// Example: Get all notifications (mock)
router.get('/', (req, res) => {
    res.json([
        { id: 1, userId: 1, message: 'Ôn lại flashcard 1', isRead: false },
        { id: 2, userId: 2, message: 'Có đề thi mới', isRead: true }
    ]);
});

// ...other notification routes (mark as read, create)...

module.exports = router;
