module.exports = function(db) {
    db.exec(`
        CREATE TABLE IF NOT EXISTS schema_migrations (
            migration_name TEXT NOT NULL PRIMARY KEY,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    `);
};