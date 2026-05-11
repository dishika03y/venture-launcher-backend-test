const { posts, founders } = require("../utils/store");
const getPosts = (req, res) => {
  try {
    const { founderId } = req.query;
    if (founderId) {
      const filteredPosts = posts.filter(
        (post) => post.founderId === founderId,
      );
      return res.status(200).json({
        posts: filteredPosts,
        message: "Posts retrieved successfully",
      });
    }
    res.status(200).json({ posts, message: "Posts retrieved successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};
const createPost = (req, res) => {
  try {
    const { founderId, content } = req.body;
    if (!founderId) {
      return res.status(400).json({ message: "Founder ID is required" });
    }
    const founderExists = founders.find((founder) => founder.id === founderId);
    if (!founderExists) {
      return res.status(404).json({ message: "Founder does not exist" });
    }
    if (!content || content.trim() === "") {
      return res.status(400).json({ message: "Content is required" });
    }
    const newPost = {
      id: Date.now().toString(),
      founderId,
      content,
      createdAt: new Date(),
    };
    posts.push(newPost);
    res
      .status(201)
      .json({ post: newPost, message: "Post created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  getPosts,
  createPost,
};
