// Task 13: Search by title using async/await
const fetch = require('node-fetch');

async function searchByTitle(title){
  const res = await fetch(`http://localhost:3000/api/books/title/${encodeURIComponent(title)}`);
  return res.json();
}

(async ()=>{
  const books = await searchByTitle('Dune');
  console.log('Books (search by title):', books);
})();
