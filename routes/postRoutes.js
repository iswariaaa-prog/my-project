const express = require("express");
const router = express.Router();
const Post = require("../models/Post");


// CREATE post
router.post("/", async (req, res) => {
  const { title, content } = req.body;
  const post = new Post({ title, content });
  await post.save();
  res.json(post);
});

// READ all posts
router.get("/", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

// UPDATE post
router.put("/:id", async (req, res) => {
  const updated = await Post.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE post
router.delete("/:id", async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: "Post Deleted" });
});

module.exports = router;
