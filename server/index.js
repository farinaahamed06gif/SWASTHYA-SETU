import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { HOSPITALS } from './data/hospitals.js';
import { SCHEMES } from './data/schemes.js';
import { matchHospitalsForCondition } from './services/aiMatcher.js';
import { readDb, writeDb } from './services/store.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '5mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'Swasthya Setu', town: 'Chakpachuria, West Bengal' });
});

app.get('/api/hospitals', (req, res) => {
  const { q = '', filter = 'All' } = req.query;
  const search = String(q).toLowerCase().trim();

  let list = [...HOSPITALS];
  if (filter === '24/7') {
    list = list.filter((h) => h.is24x7);
  } else if (filter === 'Free/Scheme') {
    list = list.filter((h) => h.schemes.length >= 2);
  } else if (filter === 'General & Medicine') {
    list = list.filter((h) =>
      h.specialties.some((s) => s.toLowerCase().includes('general') || s.toLowerCase().includes('medicine'))
    );
  } else if (filter === 'Maternal & Child') {
    list = list.filter((h) =>
      h.specialties.some(
        (s) =>
          s.toLowerCase().includes('maternal') ||
          s.toLowerCase().includes('pediatric') ||
          s.toLowerCase().includes('gynecology')
      )
    );
  }

  if (search) {
    list = list.filter(
      (h) =>
        h.name.toLowerCase().includes(search) ||
        h.specialties.some((s) => s.toLowerCase().includes(search)) ||
        h.schemes.some((s) => s.toLowerCase().includes(search)) ||
        h.location.toLowerCase().includes(search)
    );
  }

  res.json({ hospitals: list });
});

app.get('/api/hospitals/:id', (req, res) => {
  const hospital = HOSPITALS.find((h) => h.id === req.params.id);
  if (!hospital) {
    return res.status(404).json({ error: 'Hospital not found' });
  }
  return res.json({ hospital });
});

app.get('/api/schemes', (_req, res) => {
  const db = readDb();
  const schemes = SCHEMES.map((s) => ({
    ...s,
    isRead: db.readSchemeIds.includes(s.id),
  }));
  res.json({ schemes });
});

app.post('/api/schemes/:id/read', (req, res) => {
  const db = readDb();
  if (!db.readSchemeIds.includes(req.params.id)) {
    db.readSchemeIds.push(req.params.id);
    writeDb(db);
  }
  res.json({ ok: true, readSchemeIds: db.readSchemeIds });
});

app.post('/api/schemes/read-all', (_req, res) => {
  const db = readDb();
  db.readSchemeIds = SCHEMES.map((s) => s.id);
  writeDb(db);
  res.json({ ok: true, readSchemeIds: db.readSchemeIds });
});

app.post('/api/patients', (req, res) => {
  const db = readDb();
  const profile = {
    ...req.body,
    updatedAt: new Date().toISOString(),
  };
  const existingIdx = db.patients.findIndex(
    (p) => p.phone && profile.phone && p.phone === profile.phone
  );
  if (existingIdx >= 0) {
    db.patients[existingIdx] = profile;
  } else {
    db.patients.push(profile);
  }
  writeDb(db);
  res.json({ ok: true, patient: profile });
});

app.get('/api/bookings', (_req, res) => {
  const db = readDb();
  res.json({ bookings: db.bookings, dispatches: db.dispatches });
});

app.post('/api/bookings', (req, res) => {
  const db = readDb();
  const { booking, recordSheet } = req.body;
  if (!booking || !booking.hospitalId) {
    return res.status(400).json({ error: 'Missing booking details' });
  }

  const hospital = HOSPITALS.find((h) => h.id === booking.hospitalId);
  if (!hospital) {
    return res.status(404).json({ error: 'Selected hospital not found' });
  }

  const bookingRecord = {
    ...booking,
    id: booking.id || `BK-${Date.now().toString().slice(-6)}`,
    status: 'Confirmed',
    createdAt: new Date().toISOString(),
  };

  const dispatchRecord = {
    id: `DSP-${Date.now().toString().slice(-6)}`,
    bookingId: bookingRecord.id,
    hospitalId: hospital.id,
    hospitalName: hospital.name,
    whatsappTarget: hospital.whatsappDisplay,
    whatsappNumber: hospital.whatsappNumber,
    emailTarget: hospital.receptionEmail,
    whatsappStatus: 'Sent',
    emailStatus: 'Sent',
    dispatchedAt: new Date().toISOString(),
    sheetText: recordSheet || '',
  };

  db.bookings.unshift(bookingRecord);
  db.dispatches.unshift(dispatchRecord);
  writeDb(db);

  return res.json({
    ok: true,
    booking: bookingRecord,
    dispatch: dispatchRecord,
  });
});

app.post('/api/ai/recommend', (req, res) => {
  const { query = '', patientConditions = [] } = req.body || {};
  const result = matchHospitalsForCondition(query, patientConditions);
  res.json(result);
});

const distPath = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Swasthya Setu API listening on http://localhost:${PORT}`);
});
