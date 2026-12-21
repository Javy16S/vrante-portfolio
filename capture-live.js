import fs from 'node:fs';

async function testCapture() {
  const newTabRes = await fetch('http://127.0.0.1:9222/json/new?about:blank', { method: 'PUT' });
  const tab = await newTabRes.json();
  console.log('Created fresh page tab:', tab.id);
  const ws = new WebSocket(tab.webSocketDebuggerUrl);

  const send = (method, params = {}) => new Promise((resolve) => {
    const id = Math.floor(Math.random() * 100000);
    const handler = (event) => {
      const data = JSON.parse(event.data);
      if (data.id === id) {
        ws.removeEventListener('message', handler);
        resolve(data.result);
      }
    };
    ws.addEventListener('message', handler);
    ws.send(JSON.stringify({ id, method, params }));
  });

  await new Promise((resolve) => {
    ws.onopen = resolve;
  });

  await send('Page.enable');
  await send('Runtime.enable');

  // 1. Desktop capture of IR Studio
  console.log('Setting Desktop 1440x900...');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });
  await send('Page.navigate', { url: 'https://isru-three.vercel.app/' });
  await new Promise(r => setTimeout(r, 3000));
  await send('Runtime.evaluate', {
    expression: `
      localStorage.setItem('ir_cookie_consent', 'accepted');
      localStorage.setItem('isru_cookie_consent', 'accepted');
      const b = document.getElementById('cookie-banner');
      if (b) b.remove();
    `
  });
  await new Promise(r => setTimeout(r, 500));
  let snap = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.writeFileSync('public/assets/projects/ir-studio/ir_studio_homepage.png', Buffer.from(snap.data, 'base64'));

  // 2. Mobile Full Page capture of IR Studio
  console.log('Capturing IR Studio Mobile Full...');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await new Promise(r => setTimeout(r, 1500));
  await send('Runtime.evaluate', {
    expression: `const b = document.getElementById('cookie-banner'); if (b) b.remove();`
  });
  await new Promise(r => setTimeout(r, 500));
  let snapMobile = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
  fs.writeFileSync('public/assets/projects/ir-studio/ir_studio_mobile_full.png', Buffer.from(snapMobile.data, 'base64'));
  console.log('Saved public/assets/projects/ir-studio/ir_studio_mobile_full.png!');

  // 3. Mobile Full Page capture of Nou Raco
  console.log('Capturing Nou Raco Mobile Full...');
  await send('Page.navigate', { url: 'https://nou-raco-monovar.vercel.app/' });
  await new Promise(r => setTimeout(r, 2500));
  let snapNouMobile = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
  fs.writeFileSync('public/assets/projects/nou-raco/nou_raco_mobile_full.png', Buffer.from(snapNouMobile.data, 'base64'));
  console.log('Saved public/assets/projects/nou-raco/nou_raco_mobile_full.png!');

  // 4. Desktop Nou Raco capture
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });
  await send('Page.navigate', { url: 'https://nou-raco-monovar.vercel.app/' });
  await new Promise(r => setTimeout(r, 2000));
  let snapNouDesktop = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.writeFileSync('public/assets/projects/nou-raco/nou_raco_desktop.png', Buffer.from(snapNouDesktop.data, 'base64'));
  console.log('Saved public/assets/projects/nou-raco/nou_raco_desktop.png!');

  await fetch(`http://127.0.0.1:9222/json/close/${tab.id}`);
  ws.close();
  console.log('All full screenshots captured successfully!');
  process.exit(0);
}

testCapture().catch(console.error);
