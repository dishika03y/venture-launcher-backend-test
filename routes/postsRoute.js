const express = require("express");
const router = express.Router();

const { getPosts, createPost } = require("../controller/postsController");

router.route(`/`).get(getPosts).post(createPost);

module.exports = router;
