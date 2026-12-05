import { HOSPITALS } from '../data/mockData';
import { apiRequest } from './storage';

const URGENCY_KEYWORDS = [
  'chest pain', 'breathing', 'shortness of breath', 'unconscious', 'stroke', 'paralysis',
  'severe', 'accident', 'bleeding', 'snakebite', 'seizure', 'high fever', 'emergency',
];

export function localMatchHospitals(query = '', patientConditions = []) {
  const normalizedQuery = String(query || '').toLowerCase().trim();
  const normalizedConditions = Array.isArray(patientConditions)
    ? patientConditions.map((c) => String(c).toLowerCase().trim()).filter(Boolean)
    : [];

  const combinedTerms = `${normalizedQuery} ${normalizedConditions.join(' ')}`.trim();
  const tokens = combinedTerms
    .split(/[\s,;./-]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);

  const isUrgent = URGENCY_KEYWORDS.some((kw) => combinedTerms.includes(kw));

  const scored = HOSPITALS.map((hospital) => {
    let score = 0;
    const matchedKeywords = [];

    for (const kw of hospital.keywords) {
      if (combinedTerms.includes(kw)) {
        score += kw.includes(' ') ? 18 : 12;
        matchedKeywords.push(kw);
      } else if (tokens.some((tok) => kw.includes(tok) || tok.includes(kw))) {
        score += 6;
        matchedKeywords.push(kw);
      }
    }

    for (const spec of hospital.specialties) {
      const specLower = spec.toLowerCase();
      if (tokens.some((tok) => specLower.includes(tok))) {
        score += 10;
      }
    }

    score += Math.max(0, 10 - hospital.distanceKm * 0.5);

    if (isUrgent && hospital.is24x7) score += 16;
    else if (hospital.is24x7) score += 3;
    if (hospital.schemes.length >= 3) score += 2;

    const reasons = [];
    if (matchedKeywords.length > 0) {
      const uniqueMatches = [...new Set(matchedKeywords)].slice(0, 3);
      reasons.push(`Matches "${uniqueMatches.join(', ')}" care`);
    } else {
      reasons.push(`Offers ${hospital.specialties.slice(0, 2).join(' & ')}`);
    }

    reasons.push(`Only ${hospital.distanceLabel} (${hospital.driveTime}) from Chakpachuria`);
    if (hospital.is24x7) reasons.push('Open 24/7 for immediate small-town access');
    if (hospital.schemes.length > 0) reasons.push(`Accepts ${hospital.schemes[0]}`);
    reasons.push(`Counsellor support (${hospital.counsellorName}) available`);

    return { hospital, score, reasons };
  });

  scored.sort((a, b) => b.score - a.score || a.hospital.distanceKm - b.hospital.distanceKm);
  const top = scored.slice(0, 3);

  const introSummary = isUrgent
    ? 'Your message mentions symptoms that may need prompt attention. Here are the best nearby 24/7 and specialty facilities around Chakpachuria—please call reception or emergency right away if symptoms are severe.'
    : combinedTerms
      ? `Based on "${query || patientConditions.join(', ')}", here are the top nearby small-town facilities around Chakpachuria ranked by specialty fit, short travel distance, and active government scheme support:`
      : 'Here are the nearest trusted small-town healthcare facilities around Chakpachuria, West Bengal:';

  return {
    isUrgent,
    introSummary,
    disclaimer:
      'Guidance Only (Non-Diagnostic): Swasthya Setu AI helps you locate suitable nearby hospitals and departments. It does not diagnose medical conditions or replace a licensed doctor.',
    recommendations: top.map(({ hospital, reasons }) => ({
      hospitalId: hospital.id,
      name: hospital.name,
      distanceLabel: hospital.distanceLabel,
      driveTime: hospital.driveTime,
      workingHoursShort: hospital.workingHoursShort,
      is24x7: hospital.is24x7,
      receptionistPhone: hospital.receptionistPhone,
      counsellorPhone: hospital.counsellorPhone,
      schemes: hospital.schemes,
      specialties: hospital.specialties,
      reasons,
    })),
  };
}

export async function getAiRecommendations(query, patientConditions) {
  const apiResult = await apiRequest('/api/ai/recommend', {
    method: 'POST',
    body: JSON.stringify({ query, patientConditions }),
  });
  if (apiResult && Array.isArray(apiResult.recommendations)) {
    return apiResult;
  }
  return localMatchHospitals(query, patientConditions);
}
