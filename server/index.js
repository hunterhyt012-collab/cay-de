// Basic Express server setup for backend API
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
    res.send('Cày Đề Cấp Tốc API is running');
});

// API routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/flashcards', require('./routes/flashcards'));
app.use('/api/exams', require('./routes/exams'));
app.use('/api/documents', require('./routes/documents'));
app.use('/api/progress', require('./routes/progress'));
app.use('/api/notifications', require('./routes/notifications'));
app.use('/api/ratings', require('./routes/ratings'));
app.use('/api/groups', require('./routes/groups'));

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
