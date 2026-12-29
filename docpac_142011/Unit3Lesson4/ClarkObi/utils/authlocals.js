const userModel = require('../models/userModel');

module.exports = function authLocals(req, res, next) {
    res.locals.currentUser = null;
    res.locals.isAuthenticated = false;

    if (req.session && req.session.userId) {
        const user = userModel.findUserById(req.session.userId);
        if (user) {
            res.locals.currentUser = {
                id: user.id,
                username: user.username,
                email: user.email,
                display_name: user.display_name
            };
            res.locals.isAuthenticated = true;
        }
    }

    next();
};