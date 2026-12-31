const router = require("express").Router();
const { isValidObjectId } = require("mongoose");
const Book = require("../models/Book");

// Reject bad ids once, for every route that has :id
router.param("id", (req, res, next, id) =>
  isValidObjectId(id) ? next() : res.status(400).json({ error: "Invalid book id" })
);

// Wrap async handlers so errors reach the error middleware in app.js
const wrap = (fn) => (req, res, next) => fn(req, res).catch(next);
const send = (res, book) => (book ? res.json(book) : res.status(404).json({ error: "Book not found" }));
const pick = ({ title, author, genre, year, totalCopies }) => ({ title, author, genre, year, totalCopies });
const clean = (obj) => Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));

router.get("/", wrap(async (req, res) => {
  const { genre, search } = req.query;
  const filter = {};
  if (genre) filter.genre = String(genre);
  if (search) {
    const safe = String(search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.title = { $regex: safe, $options: "i" };
  }
  res.json(await Book.find(filter).sort({ title: 1 }));
}));

router.get("/:id", wrap(async (req, res) => send(res, await Book.findById(req.params.id))));

router.post("/", wrap(async (req, res) => {
  res.status(201).json(await Book.create(pick(req.body || {})));
}));

router.put("/:id", wrap(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return send(res, null);
  book.set(clean(pick(req.body || {})));
  if (book.totalCopies < book.borrowed) {
    return res.status(409).json({ error: "Total copies cannot be less than borrowed copies" });
  }
  res.json(await book.save());
}));

// Borrow and return are single atomic updates, so the count cannot go out of range
const move = (step, condition, message) => wrap(async (req, res) => {
  const { id } = req.params;
  const book = await Book.findOneAndUpdate(
    { _id: id, ...condition }, { $inc: { borrowed: step } }, { new: true }
  );
  if (book) return res.json(book);
  if (!(await Book.exists({ _id: id }))) return send(res, null);
  res.status(409).json({ error: message });
});

router.patch("/:id/borrow", move(1, { $expr: { $lt: ["$borrowed", "$totalCopies"] } }, "No copies left"));
router.patch("/:id/return", move(-1, { borrowed: { $gt: 0 } }, "No borrowed copies to return"));

router.delete("/:id", wrap(async (req, res) => send(res, await Book.findByIdAndDelete(req.params.id))));

module.exports = router;
