const db = require('../models/database');
const dotenv = require('dotenv');
dotenv.config();
const es=require('express-session');
const sqlitestore=require('better-sqlite3-session-store')(es);
const secret=process.env.SESSION_SECRET || 'development-only-session-secret';
const sessionMiddleware=es({
    store: new sqlitestore({client:db}),
    secret:secret,
    resave:false,
    saveUninitialized:false,
    cookie:{maxAge:86400000}
});
module.exports=sessionMiddleware
