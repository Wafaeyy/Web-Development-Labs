require("dotenv").config();
const mongoose = require("mongoose");
const Book = require("./models/Book");

const books = [
  { title: "Dune", author: "Frank Herbert", genre: "Fiction", year: 1965, totalCopies: 4 },
  { title: "A Brief History of Time", author: "Stephen Hawking", genre: "Science", year: 1988, totalCopies: 2 },
  { title: "Clean Code", author: "Robert C. Martin", genre: "Technology", year: 2008, totalCopies: 3 },
  { title: "Sapiens", author: "Yuval Noah Harari", genre: "History", year: 2011, totalCopies: 5 },
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Book.deleteMany({});
  await Book.insertMany(books);
  console.log(`Seeded ${books.length} books`);
  await mongoose.disconnect();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
