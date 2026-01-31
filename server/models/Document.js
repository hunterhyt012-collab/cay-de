// Document model
class Document {
    constructor(id, userId, title, fileUrl, type, isPublic) {
        this.id = id;
        this.userId = userId;
        this.title = title;
        this.fileUrl = fileUrl;
        this.type = type;
        this.isPublic = isPublic;
    }
}

module.exports = Document;
