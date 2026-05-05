
const express = require('express');
const { produce } = require('./kafka/producer');

const app = express();
app.use(express.json());

// structured logging with request id
app.use((req,res,next)=>{
  const id = Math.random().toString(36).substring(7);
  req.id = id;
  const start = Date.now();

  res.on('finish', ()=>{
    console.log(JSON.stringify({
      requestId: id,
      route: req.url,
      latency: Date.now()-start,
      status: res.statusCode
    }));
  });
  next();
});

app.post('/call/start', async (req,res)=>{
  await produce('calls', {type:'START', data:req.body});
  res.status(202).send();
});

app.post('/call/end', async (req,res)=>{
  await produce('calls', {type:'END', data:req.body});
  res.status(202).send();
});

app.listen(3000);
