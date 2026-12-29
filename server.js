const http = require('http');
const fs = require('fs');

const read = () => fs.existsSync('students.json')
  ? JSON.parse(fs.readFileSync('students.json')) : [];
const safe = t => String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');

http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/add') {
    let body = '';
    req.on('data', c => body += c);
    req.on('end', () => {
      const students = read();
      students.push(Object.fromEntries(new URLSearchParams(body)));
      fs.writeFileSync('students.json', JSON.stringify(students, null, 2));
      res.writeHead(302, { Location: '/' });
      res.end();
    });
  } else {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(fs.readFileSync('index.html'));
  }
}).listen(3000, () => console.log('Open http://localhost:3000'));