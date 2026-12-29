const db = require('../models/database');
function findUserById(id) {
    return db.prepare('SELECT * FROM users WHERE id = ?').get(id);
}
function findUserByEmail(email) {
    return db.prepare('SELECT * FROM users WHERE email = ?').get(email);
}
function findUserByUsername(username) {
    return db.prepare('SELECT * FROM users WHERE username = ?').get(username);
}
function findUserByIdentifier(identifier) {
    return db.prepare(
        'SELECT * FROM users WHERE username = ? OR email = ?'
    ).get(identifier, identifier);
}
function createUser(username, email, password, displayName) {
    const result = db.prepare(`
        INSERT INTO users (username, email, password, display_name)
        VALUES (?, ?, ?, ?)
    `).run(username, email, password, displayName || null);

    return findUserById(result.lastInsertRowid);
}
module.exports={
    findUserById,
    findUserByEmail,
    findUserByUsername,
    findUserByIdentifier,
    createUser
};