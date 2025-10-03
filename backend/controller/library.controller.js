import { Book } from "../model/AdminModels.js";

export async function createBook(req, res) {
  try {
    const { title, author, isbn, stock = 0 } = req.body;
    const doc = await Book.create({ title, author, isbn, stock, borrowed: 0 });
    return res.status(201).json(doc);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}

export async function borrowBook(req, res) {
  const { isbn } = req.body || {};
  const book = await Book.findOne({ isbn });
  if (!book) return res.status(404).json({ error: "Not found" });
  if (book.borrowed >= book.stock)
    return res.status(400).json({ error: "No stock available" });
  book.borrowed += 1;
  await book.save();
  return res.json(book);
}

export async function returnBook(req, res) {
  const { isbn } = req.body || {};
  const book = await Book.findOne({ isbn });
  if (!book) return res.status(404).json({ error: "Not found" });
  book.borrowed = Math.max(0, book.borrowed - 1);
  await book.save();
  return res.json(book);
}
