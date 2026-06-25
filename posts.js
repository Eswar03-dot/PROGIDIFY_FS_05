const express = require("express");
const Post = require("../models/Post");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { userId, username, content } = req.body;

    const post = new Post({
      userId,
      username,
      content
    });

    await post.save();

    res.status(201).json({
      message: "Post Created Successfully",
      post
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

router.get("/", async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

// Like Post
router.put("/:id/like", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    post.likes += 1;

    await post.save();

    res.json({
      message: "Post Liked",
      likes: post.likes
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Add Comment
router.post("/:id/comment", async (req, res) => {
  try {
    const { user, text } = req.body;

    const post = await Post.findById(req.params.id);

    post.comments.push({
      user,
      text
    });

    await post.save();

    res.json({
      message: "Comment Added",
      comments: post.comments
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;

