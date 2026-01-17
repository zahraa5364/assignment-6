import { Router } from "express";
import {
    bulkComments,
    updateComment,
    findOrCreateComment,
    searchComments,
    newestComments,
    commentDetails,
} from "./comment.service.js";

const router = Router();

router.post("/", bulkComments);
router.patch("/:commentId", updateComment);
router.post("/find-or-create", findOrCreateComment);
router.get("/search", searchComments);
router.get("/newest/:postId", newestComments);
router.get("/details/:id", commentDetails);

export default router;