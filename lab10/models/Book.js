const { Schema, model } = require("mongoose");

const bookSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    genre: { type: String, required: true, enum: ["Fiction", "Science", "History", "Technology"] },
    year: { type: Number, required: true, min: 1450 },
    totalCopies: { type: Number, required: true, min: 1 },
    borrowed: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

module.exports = model("Book", bookSchema);
