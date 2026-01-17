import express from "express"
import { checkConnection } from "./DB/connectionDB.js";
import { checkSyncDB } from './DB/connectionDB.js'

import userRouter from "./modules/users/user.controller.js";
import postRouter from "./modules/posts/post.controller.js";
import commentRouter from "./modules/comments/comment.controller.js";

const app = express()
const port = 5000;

const bootstrap = () => {
    app.use(express.json())
     checkConnection()
     checkSyncDB()

    app.get("/",(req,res)=> res.status(200).json({message : "hello on my app...."}))

    app.use("/posts", postRouter);
    app.use("/comments", commentRouter);
    app.use("/users", userRouter);

    app.use("{/*demo}",(req,res,next) =>{
        res.status(404).json({message : `404 url ${req.originalUrl} not found`})
    })
    app.listen(port,() => console.log(`app is running on port ${port}`))
}

export default bootstrap