// Progress model
class Progress {
    constructor(id, userId, flashcardId, examId, score, lastReview, repetitionCount) {
        this.id = id;
        this.userId = userId;
        this.flashcardId = flashcardId;
        this.examId = examId;
        this.score = score;
        this.lastReview = lastReview;
        this.repetitionCount = repetitionCount;
    }
}

module.exports = Progress;
