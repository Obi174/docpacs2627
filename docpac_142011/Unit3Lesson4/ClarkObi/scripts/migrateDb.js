const path = require('path');
const db = require('../models/database');
const fs=require('fs');
const migrationsDirectory = path.join(__dirname, '..', 'migrations');
const migration=fs.readdirSync(migrationsDirectory).filter(filename => filename.endsWith('.js'));
const sortedMigration=migration.sort();
db.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
        migration_name TEXT NOT NULL PRIMARY KEY,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
`);
const completeMigration=db.prepare('SELECT migration_name FROM schema_migrations').all();
const pending=sortedMigration.filter(filename=>{
    const found=completeMigration.find(row=>row.migration_name===filename)
    return !found;
});
for(const filename of pending){
    console.log('Running migration',filename);
    const migrationFunction=require(path.join(migrationsDirectory, filename));
    migrationFunction(db);
    db.prepare('INSERT INTO schema_migrations (migration_name) VALUES (?)').run(filename);
}
