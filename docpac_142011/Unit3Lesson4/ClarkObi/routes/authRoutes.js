const userModel=require('../models/userModel')
const express=require('express')
const routesAuthenication=express.Router()
routesAuthenication.get('/register',(req,res)=>{
    if(req.session.userId){return res.redirect('/account')}
    res.render('register',{title:'Register',errorMessage:null})});
routesAuthenication.post('/register',(req,res)=>{
    const username=(req.body.username || '').trim();
    const email=(req.body.email || '').trim();
    const password=req.body.password || '';
    const repassword=req.body.repassword || '';
    const displayName=(req.body.displayName || '').trim();
    const renderError=(message)=>res.status(400).render('register',{
        title:'Register',
        errorMessage:message
    });

    if(!username || !email || !password || !repassword){
        return renderError('Every account field is required.');
    }
    if(username.length < 3 || username.length > 30){
        return renderError('Username must be between 3 and 30 characters.');
    }
    if(email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
        return renderError('Enter a valid email address.');
    }
    if(password.length < 8){
        return renderError('Password must be at least 8 characters.');
    }
    if(password !== repassword){
        return renderError("Passwords don't match.");
    }
    if(userModel.findUserByUsername(username)){
        return renderError('That username is already registered.');
    }
    if(userModel.findUserByEmail(email)){
        return renderError('That email address is already registered.');
    }

    try{
        const user=userModel.createUser(username,email,password,displayName);
        req.session.userId=user.id;
        req.session.save((error)=>{
            if(error){
                console.error('Unable to save registration session:',error);
                return res.status(500).render('error',{
                    errorMessage:'The account was created, but login could not be completed.'
                });
            }
            res.redirect('/account');
        });
    }catch(error){
        console.error('User registration failed:',error);
        return renderError('The account could not be created.');
    }
});
routesAuthenication.get('/login',(req,res)=>{
    if(req.session.userId){return res.redirect('/account')}
    res.render('login',{title:'Login',errorMessage:null})});
routesAuthenication.post('/login',(req,res)=>{
    const identifier=(req.body.username || '').trim();
    const userpassword=req.body.password || '';
    if(!identifier||!userpassword){return res.status(400).render('login',{title:'Login',errorMessage:"Enter both a username or email and password."})};
    const user=userModel.findUserByIdentifier(identifier);
    if(!user){return res.status(400).render('login',{title:'Login',errorMessage:"The account does not exist."})};
    if(userpassword!==user.password){return res.status(400).render('login',{title:'Login',errorMessage:"Invalid password."})};
    req.session.userId=user.id;
    req.session.save((error)=>{
        if(error){return res.status(500).render('error',{errorMessage:'Unable to save login session.'})}
        res.redirect('/account');
    });
});
routesAuthenication.post('/logout',(req,res)=>{
    req.session.destroy((error)=>{
        if(error){
            console.error('Session destruction failed:',error);
            return res.status(500).render('error',{errorMessage:'Unable to log out.'});
        }
        res.redirect('/login');
    });
});
routesAuthenication.get('/account',(req,res)=>{
    if(!req.session.userId){return res.redirect('/login')};
    const user=userModel.findUserById(req.session.userId)
    if(!user){
        return req.session.destroy(()=>res.redirect('/login'));
    }
    res.render('account',{title:'Account',user:user})});
module.exports=routesAuthenication;