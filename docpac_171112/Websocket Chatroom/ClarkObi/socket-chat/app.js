const dotenv=require("dotenv")
const http=require('http')
const express =require('express')
const app=express();
const greeter=http.createsever(app);
greeter.listen(PORT)