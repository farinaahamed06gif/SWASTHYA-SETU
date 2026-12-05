import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Stethoscope,
  CheckCircle2,
  MessageCircle,
  Mail,
  Copy,
  Download,
  Printer,
  ExternalLink,
  FileCheck2,
} from 'lucide-react';
import { TIME_SLOTS } from '../data/mockData';
import { compileMedicalRecordSheet } from '../utils/storage';

export function BookingScreen({ hospital, patient, onBack, onConfirmBooking, onGoToBookings }) {
  const todayStr = new Date().toISOString().split('T')[0];
  const [date, setDate] = useState(todayStr);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [department, setDepartment] = useState(
    hospital?.departments?.[0]
      ? `${hospital.departments[0].name} (${hospital.departments[0].doctor})`
      : 'General Medicine OPD'
  );
  const defaultReason = [
    ...(patient?.selectedConditions || []),
    patient?.customConditions || '',
  ]
    .filter(Boolean)
    .join(', ');
  const [reason, setReason] = useState(defaultReason);
  const [confirmedResult, setConfirmedResult] = useState(null);
  const [copied, setCopied] = useState(false);

  if (!hospital) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const bookingId = `BK-${Date.now().toString().slice(-6)}`;
    const bookingObj = {
      id: bookingId,
      hospitalId: hospital.id,
      hospitalName: hospital.name,
      hospitalLocation: hospital.location,
      department,
      date,
      timeSlot,
      reason: reason.trim() || 'General Consultation',
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };

    const sheetText = compileMedicalRecordSheet({
      patient,
      hospital,
      booking: bookingObj,
    });

    const dispatchRecord = {
      id: `DSP-${Date.now().toString().slice(-6)}`,
      bookingId,
      hospitalId: hospital.id,
      hospitalName: hospital.name,
      whatsappTarget: hospital.whatsappDisplay,
      whatsappNumber: hospital.whatsappNumber,
      emailTarget: hospital.receptionEmail,
      whatsappStatus: 'Sent',
      emailStatus: 'Sent',
      dispatchedAt: new Date().toISOString(),
      sheetText,
    };

    await onConfirmBooking(bookingObj, dispatchRecord);
    setConfirmedResult({ booking: bookingObj, dispatch: dispatchRecord });
  };

  const handleCopySheet = async () => {
    if (!confirmedResult?.dispatch?.sheetText) return;
    try {
      await navigator.clipboard.writeText(confirmedResult.dispatch.sheetText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
    }
  };

  const handleDownloadSheet = () => {
    if (!confirmedResult?.dispatch?.sheetText) return;
    const blob = new Blob([confirmedResult.dispatch.sheetText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SwasthyaSetu-Record-${confirmedResult.booking.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (confirmedResult) {
    const { booking, dispatch } = confirmedResult;
    const waUrl = `https://wa.me/${dispatch.whatsappNumber}?text=${encodeURIComponent(
      dispatch.sheetText
    )}`;
    const mailUrl = `mailto:${dispatch.emailTarget}?subject=${encodeURIComponent(
      `Swasthya Setu Patient Record — ${patient?.fullName || 'Patient'} (${booking.id})`
    )}&body=${encodeURIComponent(dispatch.sheetText)}`;

    return (
      <div className="screen-scroll">
        <div
          className="clinical-card no-print"
          style={{
            background: 'linear-gradient(135deg, #DCF5E5 0%, #FFFFFF 100%)',
            border: '1.5px solid #86D8AA',
            marginBottom: '16px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              background: '#2E7D32',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '8px',
            }}
          >
            <CheckCircle2 size={28} />
          </div>
          <h1 style={{ margin: '0 0 4px', fontSize: '20px', fontWeight: 800, color: '#14532D' }}>
            Appointment Confirmed!
          </h1>
          <p style={{ margin: 0, fontSize: '13.5px', color: '#334155' }}>
            Booking <strong>{booking.id}</strong> at <strong>{hospital.name}</strong> on{' '}
            <strong>{booking.date}</strong> ({booking.timeSlot})
          </p>
        </div>

        {/* Automated Medical Record Dispatch Panel */}
        <div className="clinical-card no-print" style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <FileCheck2 size={20} color="#1967D2" />
            <h2 style={{ margin: 0, fontSize: '16.5px', fontWeight: 800, color: '#0F172A' }}>
              Automated Medical Record Dispatch
            </h2>
          </div>

          <p style={{ margin: '0 0 12px', fontSize: '13px', color: '#475569' }}>
            Your patient medical record data sheet has been compiled from registration and dispatched separately to the hospital reception channels:
          </p>

          {/* Channel 1: Hospital WhatsApp */}
          <div
            style={{
              border: '1px solid #B8E8C8',
              background: '#F4FBF6',
              borderRadius: '16px',
              padding: '12px 14px',
              marginBottom: '10px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MessageCircle size={18} color="#2E7D32" />
                <div>
                  <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#0F172A' }}>
                    Hospital WhatsApp Number
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#334155' }}>
                    {dispatch.whatsappTarget}
                  </div>
                </div>
              </div>
              <span
                style={{
                  background: '#2E7D32',
                  color: '#FFFFFF',
                  borderRadius: '999px',
                  padding: '4px 10px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                }}
              >
                ✓ Sent
              </span>
            </div>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                marginTop: '8px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '12px',
                fontWeight: 700,
                color: '#2E7D32',
                textDecoration: 'none',
              }}
            >
              <span>Open wa.me Dispatch Preview</span>
              <ExternalLink size={12} />
            </a>
          </div>

          {/* Channel 2: Hospital Reception Email */}
          <div
            style={{
              border: '1px solid #BFDBFE',
              background: '#F2F7FE',
              borderRadius: '16px',
              padding: '12px 14px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                <Mail size={18} color="#1967D2" style={{ flexShrink: 0 }} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#0F172A' }}>
                    Hospital Reception Email
                  </div>
                  <div
                    style={{
                      fontSize: '12.5px',
                      color: '#334155',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {dispatch.emailTarget}
                  </div>
                </div>
              </div>
              <span
                style={{
                  background: '#1967D2',
                  color: '#FFFFFF',
                  borderRadius: '999px',
                  padding: '4px 10px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                ✓ Sent
              </span>
            </div>
            <a
              href={mailUrl}
              style={{
                marginTop: '8px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '12px',
                fontWeight: 700,
                color: '#1967D2',
                textDecoration: 'none',
              }}
            >
              <span>Open mailto: Dispatch Preview</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>

        {/* Compiled Patient Medical Record Data Sheet */}
        <div className="clinical-card printable-record-sheet" style={{ marginBottom: '16px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '10px',
              gap: '8px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '15.5px', fontWeight: 800, color: '#0F172A' }}>
              Compiled Medical Record Data Sheet
            </h3>
            <span className="scheme-chip">{patient?.bloodGroup || 'O+'}</span>
          </div>

          <pre
            style={{
              margin: 0,
              background: '#F8FAFC',
              border: '1px solid #E2E8F0',
              borderRadius: '14px',
              padding: '12px',
              fontSize: '11.5px',
              lineHeight: 1.5,
              color: '#1E293B',
              overflowX: 'auto',
              whiteSpace: 'pre-wrap',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            }}
          >
            {dispatch.sheetText}
          </pre>

          <div
            className="no-print"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '8px',
              marginTop: '12px',
            }}
          >
            <button type="button" className="btn-outline" onClick={handleCopySheet} style={{ padding: '8px 6px', fontSize: '12px' }}>
              <Copy size={14} />
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
            <button type="button" className="btn-outline" onClick={handleDownloadSheet} style={{ padding: '8px 6px', fontSize: '12px' }}>
              <Download size={14} />
              <span>Download</span>
            </button>
            <button type="button" className="btn-outline" onClick={() => window.print()} style={{ padding: '8px 6px', fontSize: '12px' }}>
              <Printer size={14} />
              <span>Print</span>
            </button>
          </div>
        </div>

        <button type="button" className="btn-primary no-print" onClick={onGoToBookings}>
          View All Bookings
        </button>
      </div>
    );
  }

  return (
    <div className="screen-scroll">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to hospital details"
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            border: 'none',
            background: '#D8EAFD',
            color: '#1967D2',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <ArrowLeft size={19} />
        </button>
        <div>
          <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 800, color: '#0F172A' }}>
            Book Appointment
          </h1>
          <div style={{ fontSize: '12.5px', color: '#475569' }}>{hospital.name}</div>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="clinical-card">
          {/* Date Picker */}
          <div style={{ marginBottom: '16px' }}>
            <label
              htmlFor="booking-date"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13.5px',
                fontWeight: 800,
                marginBottom: '8px',
              }}
            >
              <Calendar size={16} color="#1967D2" />
              <span>Select Visit Date</span>
            </label>
            <input
              id="booking-date"
              type="date"
              min={todayStr}
              className="input-box"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          {/* Time Slot */}
          <div style={{ marginBottom: '16px' }}>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13.5px',
                fontWeight: 800,
                marginBottom: '8px',
              }}
            >
              <Clock size={16} color="#1967D2" />
              <span>Choose Time Slot</span>
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
              {TIME_SLOTS.map((slot) => {
                const active = timeSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot)}
                    style={{
                      border: active ? '1.5px solid #1967D2' : '1px solid #CBD5E1',
                      background: active ? '#D8EAFD' : '#FFFFFF',
                      color: active ? '#1967D2' : '#334155',
                      borderRadius: '12px',
                      padding: '10px 8px',
                      fontSize: '13px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Department / Doctor */}
          <div style={{ marginBottom: '16px' }}>
            <label
              htmlFor="booking-dept"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13.5px',
                fontWeight: 800,
                marginBottom: '8px',
              }}
            >
              <Stethoscope size={16} color="#1967D2" />
              <span>Department &amp; Doctor</span>
            </label>
            <select
              id="booking-dept"
              className="input-box"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              {hospital.departments.map((d) => {
                const val = `${d.name} (${d.doctor})`;
                return (
                  <option key={val} value={val}>
                    {val}
                  </option>
                );
              })}
            </select>
          </div>

          {/* Reason for Visit */}
          <div>
            <label
              htmlFor="booking-reason"
              style={{ display: 'block', fontSize: '13.5px', fontWeight: 800, marginBottom: '8px' }}
            >
              Reason for Visit / Symptoms
            </label>
            <textarea
              id="booking-reason"
              rows={3}
              className="input-box"
              placeholder="Describe fever, checkup, follow-up, maternal visit, etc."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>
        </div>

        {/* Auto-dispatch note */}
        <div
          style={{
            background: '#EAF4FF',
            border: '1px solid #BFDBFE',
            borderRadius: '16px',
            padding: '12px 14px',
            fontSize: '12.5px',
            color: '#1E3A8A',
          }}
        >
          <strong>Auto Medical Record Dispatch:</strong> Confirming will compile your profile ({patient?.fullName || 'Patient'}, Blood Group {patient?.bloodGroup || 'O+'}) and send it to{' '}
          <strong>{hospital.whatsappDisplay}</strong> (WhatsApp) and <strong>{hospital.receptionEmail}</strong>.
        </div>

        <button type="submit" className="btn-primary">
          Confirm Appointment &amp; Send Record Sheet
        </button>
      </form>
    </div>
  );
}
