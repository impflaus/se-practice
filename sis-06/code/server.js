
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const files = {
  '/': ['index.html', 'text/html'],
  '/styles.css': ['styles.css', 'text/css'],
  '/app.js': ['app.js', 'text/javascript'],
  '/logic.js': ['logic.js', 'text/javascript'],
  '/validation.js': ['validation.js', 'text/javascript']
};

const server = createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  const file = files[path];

  if (req.method !== 'GET' || !file) {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }

  try {
    const content = await readFile(
      new URL(file[0], import.meta.url)
    );

    res.writeHead(200, { 'Content-Type': file[1] });
    res.end(content);
  } catch {
    res.writeHead(500);
    res.end('Server Error');
  }
});

server.listen(3000, '127.0.0.1', () => {
  console.log('Server: http://127.0.0.1:3000');
});
