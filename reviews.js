const express = require('express');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const auth = require('../middleware/auth');

const router = express.Router();
const dbPath = path.join(__dirname, '..', 'data', 'books.json');
function readDB(){ return JSON.parse(fs.readFileSync(dbPath)); }
function writeDB(d){ fs.writeFileSync(dbPath, JSON.stringify(d, null, 2)); }

// Task 8: Add or modify review
router.post('/:isbn', auth, (req, res) => {
  const { rating, comment } = req.body;
  const username = req.user.username;
  const books = readDB();
  const book = books.find(b => b.isbn === req.params.isbn);
  if(!book) return res.status(404).json({error:'Book not found'});
  const reviewId = uuidv4();
  book.reviews = book.reviews || {};
  book.reviews[username] = { reviewId, rating, comment };
  writeDB(books);
  res.json({ message: 'Review added/updated', review: book.reviews[username] });
});

// Task 9: Delete review
router.delete('/:isbn', auth, (req, res) => {
  const username = req.user.username;
  const books = readDB();
  const book = books.find(b => b.isbn === req.params.isbn);
  if(!book) return res.status(404).json({error:'Book not found'});
  if(!book.reviews || !book.reviews[username]) return res.status(404).json({error:'Review not found'});
  delete book.reviews[username];
  writeDB(books);
  res.json({ message: 'Review deleted' });
});

module.exports = router;
