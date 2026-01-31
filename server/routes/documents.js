const express = require('express');
const router = express.Router();

// Example: Get all documents (mock)
router.get('/', (req, res) => {
    res.json([
        { id: 1, title: 'Tài liệu 1', fileUrl: '/files/doc1.pdf', type: 'PDF', userId: 1 },
        { id: 2, title: 'Tài liệu 2', fileUrl: '/files/doc2.docx', type: 'DOCX', userId: 2 }
    ]);
});

// ...other document routes (upload, update, delete)...

module.exports = router;
