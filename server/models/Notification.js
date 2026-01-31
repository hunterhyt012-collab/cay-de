// Notification model
class Notification {
    constructor(id, userId, message, isRead, createdAt) {
        this.id = id;
        this.userId = userId;
        this.message = message;
        this.isRead = isRead;
        this.createdAt = createdAt;
    }
}

module.exports = Notification;
