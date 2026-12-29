module.exports=function(db){
    db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            email TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL,
            display_name TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    `);

    const columns = db.prepare('PRAGMA table_info(users)').all();
    const columnNames = new Set(columns.map(column => column.name));

    if (!columnNames.has('password')) {
        db.exec('ALTER TABLE users ADD COLUMN password TEXT NOT NULL DEFAULT \'\'');
    }
    if (!columnNames.has('display_name')) {
        db.exec('ALTER TABLE users ADD COLUMN display_name TEXT');
    }
    if (!columnNames.has('created_at')) {
        db.exec('ALTER TABLE users ADD COLUMN created_at TEXT DEFAULT CURRENT_TIMESTAMP');
    }

    db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username ON users(username)');
    db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email ON users(email)');
}