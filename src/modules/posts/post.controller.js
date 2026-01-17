import { Router } from "express";
import {
    createPost,
    deletePost,
    getPostsWithDetails,
    commentCountPerPost,
} from "./post.service.js";

const router = Router();

router.post("/", createPost);
router.delete("/:postId", deletePost);
router.get("/details", getPostsWithDetails);
router.get("/comment-count", commentCountPerPost);

export default router;