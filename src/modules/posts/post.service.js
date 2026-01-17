import { Post } from "../../DB/models/post.model.js";
import { Comment } from "../../DB/models/comment.model.js";
import { User } from "../../DB/models/user.model.js";
import { sequelize } from "../../DB/connectionDB.js";

export const createPost = async (req, res,next) => {
    try {
        const post = new Post(req.body);
        await post.save();
        res.status(201).json(post);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

export const deletePost = async (req, res,next) => {
    const { postId } = req.params;
    const { userId } = req.body;

    const post = await Post.findByPk(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    if (post.userId !== userId)
        return res.status(403).json({ message: "Not allowed" });

    await post.destroy();
    res.json({ message: "Deleted" });
};

export const getPostsWithDetails = async (req, res,next) => {
    const posts = await Post.findAll({
        attributes: ["id", "title"],
        include: [
            { model: User, attributes: ["id", "name"] },
            { model: Comment, attributes: ["id", "content"] },
        ],
    });
    res.json(posts);
};

export const commentCountPerPost = async (req, res) => {
    const posts = await Post.findAll({
        attributes: [
           "id",
           "title",
           [sequelize.fn("COUNT", sequelize.col("Comments.id")), "commentsCount"],
        ],
        include: [{ model: Comment, attributes: [] }],
        group: ["Post.id"],
    });

  res.json(posts);
};