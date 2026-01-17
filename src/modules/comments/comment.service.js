import { Comment } from "../../DB/models/comment.model.js";
import { Post } from "../../DB/models/post.model.js";
import { User } from "../../DB/models/user.model.js";
import { Op } from "sequelize";

export const bulkComments = async (req, res) => {
  const comments = await Comment.bulkCreate(req.body);
  res.status(201).json(comments);
};

export const updateComment = async (req, res) => {
  const { commentId } = req.params;
  const { userId, content } = req.body;

  const comment = await Comment.findByPk(commentId);
  if (!comment) return res.status(404).json({ message: "Not found" });

  if (comment.userId !== userId)
    return res.status(403).json({ message: "Not allowed" });

  comment.content = content;
  await comment.save();
  res.json(comment);
};

export const findOrCreateComment = async (req, res) => {
  const { postId, userId, content } = req.body;

  const [comment] = await Comment.findOrCreate({
    where: { postId, userId, content },
    defaults: { postId, userId, content },
  });

  res.json(comment);
};

export const searchComments = async (req, res) => {
  const word = req.query.word;

  const result = await Comment.findAndCountAll({
    where: { content: { [Op.like]: `%${word}%` } },
  });

  res.json(result);
};

export const newestComments = async (req, res) => {
  const comments = await Comment.findAll({
    where: { postId: req.params.postId },
    order: [["createdAt", "DESC"]],
    limit: 3,
  });

  res.json(comments);
};

export const commentDetails = async (req, res) => {
  const comment = await Comment.findByPk(req.params.id, {
    include: [User, Post],
  });

  res.json(comment);
};