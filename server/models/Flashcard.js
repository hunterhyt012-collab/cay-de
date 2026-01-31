// Flashcard model
class Flashcard {
    constructor(id, userId, title, content, tags, isPublic) {
        this.id = id;
        this.userId = userId;
        this.title = title;
        this.content = content;
        this.tags = tags;
        this.isPublic = isPublic;
    }
}

module.exports = Flashcard;
