const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });
app.use(express.json());

app.get('/api/health', (req, res) => res.json({status: 'ok'}));
app.get('/api/signals', (req, res) => {
  res.json([{symbol:'BTC', signal:'HOLD', confidence:0.5}]);
});

wss.on('connection', ws => {
  console.log('ws connected');
  // send a heartbeat every 5s for demo
  const iv = setInterval(()=> {
    if (ws.readyState === ws.OPEN) {
      ws.send(JSON.stringify({type:'heartbeat', ts: Date.now()}));
    }
  }, 5000);
  ws.on('close', ()=> clearInterval(iv));
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, ()=> console.log('Backend listening on', PORT));
