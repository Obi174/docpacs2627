require("dotenv").config();
const PORT= process.env.PORT
const http=require("http");
const express=require("express");
const sessions=require("express-session");
const socket=require("socket.io");
const app=express();
const server=http.createServer(app);
const socketServer=new socket.Server(server);
server.listen(PORT);
app.use(sessions);
app.get();