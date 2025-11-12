// Task 10: Get all books using callback
const http = require('http');

function getAllBooksCallback(cb){
  http.get('http://localhost:3000/api/books', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => cb(null, JSON.parse(data)));
  }).on('error', err => cb(err));
}

getAllBooksCallback((err, books) => {
  if(err) return console.error('Error:', err);
  console.log('Books (callback):', books);
});
