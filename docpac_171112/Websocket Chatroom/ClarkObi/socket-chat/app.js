const http=require("http")
const express=require("express")
const sessions=require("express-session");
const socket=require("socket.io")
const app=express();
const server=http.createServer(app);
const socketServer=(server,socket)