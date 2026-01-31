// Rating model
class Rating {
    constructor(id, userId, flashcardId, examId, rating, createdAt) {
        this.id = id;
        this.userId = userId;
        this.flashcardId = flashcardId;
        this.examId = examId;
        this.rating = rating;
        this.createdAt = createdAt;
    }
}

module.exports = Rating;
