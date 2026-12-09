import express from 'express';
import { darslar, kunBoyicha, haftalikSoat } from './jadval.js';

const app = express();
const PORT = process.env.PORT || 4100;

app.get('/api/jadval', (req, res) => {
  const royxat = req.query.kun ? kunBoyicha(darslar, req.query.kun) : darslar;
  res.json({ darslar: royxat, haftalikSoat: Number(haftalikSoat(darslar).toFixed(1)) });
});

app.get('/api/holat', (req, res) => {
  res.json({ muhit: process.env.NODE_ENV || 'development', versiya: process.env.VERSIYA || 'dev', pid: process.pid, uptime: Math.round(process.uptime()) });
});

app.listen(PORT, () => console.log(`API ${PORT}-portda (${process.env.NODE_ENV || 'development'})`));
