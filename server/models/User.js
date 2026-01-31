// User model (for demonstration, using JS object, later can use ORM)
class User {
    constructor(id, name, email, avatar, oauthProvider, oauthId) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.avatar = avatar;
        this.oauthProvider = oauthProvider;
        this.oauthId = oauthId;
    }
}

module.exports = User;
