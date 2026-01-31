const express = require('express');
const router = express.Router();

// Example: Get all users (mock)
router.get('/', (req, res) => {
    res.json([
        { id: 1, name: 'User 1', email: 'user1@example.com' },
        { id: 2, name: 'User 2', email: 'user2@example.com' }
    ]);
});

// ...other user routes (register, login, profile)...

module.exports = router;
