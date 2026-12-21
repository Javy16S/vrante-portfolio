import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const staticDir = 'E:\\Proyecto Pagina Poli\\referencia\\.vercel\\output\\static';
const port = 5566;

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/' || reqPath === '') reqPath = '/index.html';
  let filePath = path.join(staticDir, reqPath);

  if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
    filePath = filePath + '.html';
  } else if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404);
    res.end('Not found: ' + reqPath);
  }
});

server.listen(port, () => {
  console.log(`Static server running on http://localhost:${port}`);
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const outDesktop = 'E:\\Portfolio\\public\\assets\\projects\\ir-studio\\ir_studio_homepage.png';
  const outMobile = 'E:\\Portfolio\\public\\assets\\projects\\ir-studio\\ir_studio_mobile.png';

  try {
    console.log('Capturing desktop screenshot...');
    execSync(`"${chromePath}" --headless --hide-scrollbars --screenshot="${outDesktop}" --window-size=1440,900 --virtual-time-budget=3000 http://localhost:${port}/`, { stdio: 'inherit' });
    console.log('Desktop captured: ' + outDesktop);

    console.log('Capturing mobile screenshot...');
    execSync(`"${chromePath}" --headless --hide-scrollbars --screenshot="${outMobile}" --window-size=390,844 --virtual-time-budget=3000 http://localhost:${port}/`, { stdio: 'inherit' });
    console.log('Mobile captured: ' + outMobile);
  } catch (err) {
    console.error('Error capturing screenshot:', err);
  } finally {
    server.close();
    process.exit(0);
  }
});
