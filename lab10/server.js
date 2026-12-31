require("dotenv").config();
const mongoose = require("mongoose");
const app = require("./app");

const { MONGO_URI, PORT = 3000 } = process.env;

async function start() {
  if (!MONGO_URI) throw new Error("MONGO_URI is not set");
  await mongoose.connect(MONGO_URI);
  app.listen(PORT, "0.0.0.0", () => console.log(`Library API on port ${PORT}`));
}

start().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
