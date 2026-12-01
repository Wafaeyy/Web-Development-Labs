const express = require("express");
const app = express();

app.use(express.json());

const posts = [];
const comments = [];

let nextPostId = 1;
let nextCommentId = 1;

// 1. GET /posts - Get all posts
app.get("/posts", (req, res) => {
  res.status(200).json(posts);
});

// 2. GET /posts/:id - Get a single post by ID
app.get("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  res.status(200).json(post);
});

// 3. POST /posts - Create a new post
app.post("/posts", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: "title and content are required" });
  }

  const post = {
    id: nextPostId++,
    title,
    content,
  };

  console.log(`Adding this new post ${JSON.stringify(post)}`);
  posts.push(post);
  console.log(`Posts: ${JSON.stringify(posts)}`);

  res.status(201).json(post);
});

// 4. PUT /posts/:id - Update a post by ID
app.put("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const { title, content } = req.body;
  if (title === undefined && content === undefined) {
    return res.status(400).json({ error: "Provide title or content to update" });
  }

  if (title !== undefined) post.title = title;
  if (content !== undefined) post.content = content;

  res.status(200).json(post);
});

// 5. DELETE /posts/:id - Delete a post by ID
app.delete("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Post not found" });
  }

  const deletedPost = posts.splice(index, 1)[0];

  // Also remove comments belonging to the deleted post
  for (let i = comments.length - 1; i >= 0; i--) {
    if (comments[i].postId === id) {
      comments.splice(i, 1);
    }
  }

  res.status(200).json(deletedPost);
});

// 6. GET /posts/:id/comments - Get all comments for a post
app.get("/posts/:id/comments", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const postComments = comments.filter((c) => c.postId === postId);
  res.status(200).json(postComments);
});

// 7. POST /posts/:id/comments - Add a comment to a post
app.post("/posts/:id/comments", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  // Accepts "content", "text", or "comment" depending on your Postman body
  const content = req.body.content ?? req.body.text ?? req.body.comment;

  if (!content) {
    return res.status(400).json({ error: "Comment content is required" });
  }

  const newComment = {
    id: nextCommentId++,
    postId,
    content,
    ...(req.body.author !== undefined && { author: req.body.author }),
  };

  comments.push(newComment);
  res.status(201).json(newComment);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});