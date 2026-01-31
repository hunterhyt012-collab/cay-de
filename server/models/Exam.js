// Exam model
class Exam {
    constructor(id, userId, title, questions, isPublic) {
        this.id = id;
        this.userId = userId;
        this.title = title;
        this.questions = questions;
        this.isPublic = isPublic;
    }
}

module.exports = Exam;
