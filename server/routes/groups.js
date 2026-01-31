const express = require('express');
const router = express.Router();

// Example: Get all groups (mock)
router.get('/', (req, res) => {
    res.json([
        { id: 1, name: 'Nhóm Toán', ownerId: 1 },
        { id: 2, name: 'Nhóm Anh', ownerId: 2 }
    ]);
});

// ...other group routes (create, add member, update)...

module.exports = router;
