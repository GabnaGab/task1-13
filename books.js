const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const dbPath = path.join(__dirname, '..', 'data', 'books.json');
function readDB(){ return JSON.parse(fs.readFileSync(dbPath)); }

// Task 1: Get all books
router.get('/', (req, res) => {
  const books = readDB();
  res.json(books);
});

// Task 2: Get book by ISBN
router.get('/isbn/:isbn', (req, res) => {
  const books = readDB();
  const book = books.find(b => b.isbn === req.params.isbn);
  if(!book) return res.status(404).json({error: 'Book not found'});
  res.json(book);
});

// Task 3: Get books by author
router.get('/author/:author', (req, res) => {
  const books = readDB();
  const result = books.filter(b => b.author.toLowerCase() === req.params.author.toLowerCase());
  res.json(result);
});

// Task 4: Get books by title (partial match)
router.get('/title/:title', (req, res) => {
  const books = readDB();
  const q = req.params.title.toLowerCase();
  const result = books.filter(b => b.title.toLowerCase().includes(q));
  res.json(result);
});

// Task 5: Get book reviews
router.get('/:isbn/reviews', (req, res) => {
  const books = readDB();
  const book = books.find(b => b.isbn === req.params.isbn);
  if(!book) return res.status(404).json({error:'Book not found'});
  res.json(book.reviews || {});
});

module.exports = router;
