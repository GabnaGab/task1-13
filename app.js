const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const booksRouter = require('./routes/books');
const authRouter = require('./routes/auth');
const reviewsRouter = require('./routes/reviews');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/books', booksRouter);
app.use('/api/auth', authRouter);
app.use('/api/reviews', reviewsRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`📚 Bookshop API running on port ${PORT}`));
