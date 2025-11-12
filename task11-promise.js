// Task 11: Get book by ISBN using Promise
const http = require('http');

function getBookByISBN(isbn){
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:3000/api/books/isbn/${isbn}`, res =>{
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if(res.statusCode >= 400) return reject(JSON.parse(data));
        resolve(JSON.parse(data));
      });
    }).on('error', reject);
  });
}

getBookByISBN('9780143127550')
  .then(book => console.log('Book (promise):', book))
  .catch(err => console.error('Error (promise):', err));
