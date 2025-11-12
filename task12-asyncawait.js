// Task 12: Search by author using async/await
const fetch = require('node-fetch');

async function searchByAuthor(author){
  const res = await fetch(`http://localhost:3000/api/books/author/${encodeURIComponent(author)}`);
  return res.json();
}

(async ()=>{
  const books = await searchByAuthor('Harper Lee');
  console.log('Books (async/await):', books);
})();
