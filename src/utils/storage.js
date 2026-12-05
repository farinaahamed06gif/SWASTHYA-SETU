import { SCHEMES } from '../data/mockData';

const KEYS = {
  AUTH: 'swasthya_setu_auth',
  PATIENT: 'swasthya_setu_patient',
  BOOKINGS: 'swasthya_setu_bookings',
  DISPATCHES: 'swasthya_setu_dispatches',
  READ_SCHEMES: 'swasthya_setu_read_schemes',
  AI_HISTORY: 'swasthya_setu_ai_history',
};

export function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function getStoredAuth() {
  return loadFromStorage(KEYS.AUTH, null);
}

export function setStoredAuth(auth) {
  if (!auth) {
    localStorage.removeItem(KEYS.AUTH);
  } else {
    saveToStorage(KEYS.AUTH, auth);
  }
}

export function getStoredPatient() {
  return loadFromStorage(KEYS.PATIENT, null);
}

export function setStoredPatient(patient) {
  saveToStorage(KEYS.PATIENT, patient);
}

export function getStoredBookings() {
  return loadFromStorage(KEYS.BOOKINGS, []);
}

export function setStoredBookings(bookings) {
  saveToStorage(KEYS.BOOKINGS, bookings);
}

export function getStoredDispatches() {
  return loadFromStorage(KEYS.DISPATCHES, []);
}

export function setStoredDispatches(dispatches) {
  saveToStorage(KEYS.DISPATCHES, dispatches);
}

export function getStoredReadSchemeIds() {
  const defaultRead = SCHEMES.filter((s) => !s.isUnreadDefault).map((s) => s.id);
  return loadFromStorage(KEYS.READ_SCHEMES, defaultRead);
}

export function setStoredReadSchemeIds(ids) {
  saveToStorage(KEYS.READ_SCHEMES, ids);
}

export function getStoredAiHistory() {
  return loadFromStorage(KEYS.AI_HISTORY, []);
}

export function setStoredAiHistory(messages) {
  saveToStorage(KEYS.AI_HISTORY, messages);
}

export function compileMedicalRecordSheet({ patient, hospital, booking }) {
  const safePatient = patient || {};
  const conditions = [
    ...(safePatient.selectedConditions || []),
    safePatient.customConditions || '',
  ]
    .filter(Boolean)
    .join(', ');

  const reportNames = (safePatient.reports || []).map((r) => r.name).join(', ');

  return [
    '========================================',
    'SWASTHYA SETU — PATIENT MEDICAL RECORD SHEET',
    '========================================',
    `Booking ID       : ${booking.id}`,
    `Patient Name     : ${safePatient.fullName || 'Not provided'}`,
    `Phone Number     : ${safePatient.phone || 'Not provided'}`,
    `Blood Group      : ${safePatient.bloodGroup || 'O+'}`,
    `Town Location    : ${safePatient.location || 'Chakpachuria, West Bengal'}`,
    '----------------------------------------',
    'CLINICAL & MEDICAL PROFILE',
    `Conditions       : ${conditions || 'None reported'}`,
    `Allergies        : ${safePatient.allergies || 'None reported'}`,
    `Current Meds     : ${safePatient.medications || 'None reported'}`,
    `Emergency Contact: ${safePatient.emergencyContact || 'Not provided'}`,
    `Attached Reports : ${reportNames || 'None attached'}`,
    '----------------------------------------',
    'APPOINTMENT DETAILS',
    `Hospital         : ${hospital.name}`,
    `Facility Address : ${hospital.location}`,
    `Department/Doctor: ${booking.department}`,
    `Date & Slot      : ${booking.date} at ${booking.timeSlot}`,
    `Reason for Visit : ${booking.reason || 'General consultation'}`,
    `Reception Desk   : ${hospital.receptionistPhone}`,
    `Counsellor       : ${hospital.counsellorName} (${hospital.counsellorPhone})`,
    '========================================',
    'Dispatched automatically via Swasthya Setu',
  ].join('\n');
}

export async function apiRequest(path, options = {}) {
  try {
    const res = await fetch(path, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch {
    return null;
  }
}
