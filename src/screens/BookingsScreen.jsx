import React, { useState } from 'react';
import {
  Calendar,
  FileText,
  CheckCircle2,
  MessageCircle,
  Mail,
  Building2,
  ChevronDown,
  ChevronUp,
  Printer,
} from 'lucide-react';

export function BookingsScreen({ bookings, dispatches, onBrowseHospitals }) {
  const [expandedId, setExpandedId] = useState(bookings[0]?.id || null);

  return (
    <div className="screen-scroll">
      <div style={{ marginBottom: '14px' }}>
        <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 800, color: '#0F172A' }}>
          My Bookings &amp; Records
        </h1>
        <p style={{ margin: '3px 0 0', fontSize: '13px', color: '#475569' }}>
          Confirmed small-town appointments and dispatched medical record sheets
        </p>
      </div>

      {bookings.length === 0 ? (
        <div className="clinical-card" style={{ textAlign: 'center', padding: '30px 18px' }}>
          <div
            className="icon-badge"
            style={{ width: '54px', height: '54px', margin: '0 auto 12px' }}
          >
            <Calendar size={24} />
          </div>
          <h2 style={{ margin: '0 0 6px', fontSize: '17px', fontWeight: 800, color: '#0F172A' }}>
            No appointments booked yet
          </h2>
          <p style={{ margin: '0 0 18px', fontSize: '13.5px', color: '#64748B' }}>
            Choose a nearby hospital in Chakpachuria to book an OPD slot and auto-send your medical record sheet.
          </p>
          <button type="button" className="btn-primary" onClick={onBrowseHospitals}>
            <Building2 size={18} />
            <span>Browse Nearby Hospitals</span>
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {bookings.map((bk) => {
            const dispatch = dispatches.find((d) => d.bookingId === bk.id);
            const isExpanded = expandedId === bk.id;

            return (
              <div key={bk.id} className="clinical-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                  <div>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        background: '#DCF5E5',
                        color: '#14532D',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        padding: '3px 9px',
                        borderRadius: '999px',
                        marginBottom: '6px',
                      }}
                    >
                      <CheckCircle2 size={12} />
                      <span>{bk.status || 'Confirmed'} • {bk.id}</span>
                    </span>
                    <h2 style={{ margin: 0, fontSize: '16.5px', fontWeight: 800, color: '#0F172A' }}>
                      {bk.hospitalName}
                    </h2>
                  </div>
                </div>

                <div style={{ fontSize: '13px', color: '#334155', marginTop: '8px', lineHeight: 1.5 }}>
                  <div><strong>Department:</strong> {bk.department}</div>
                  <div><strong>Date &amp; Slot:</strong> {bk.date} at {bk.timeSlot}</div>
                  <div><strong>Reason:</strong> {bk.reason}</div>
                </div>

                {dispatch && (
                  <div
                    style={{
                      marginTop: '10px',
                      paddingTop: '10px',
                      borderTop: '1px solid #F1F5F9',
                    }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
                      <span className="scheme-chip">
                        <MessageCircle size={12} /> WhatsApp Sent: {dispatch.whatsappTarget}
                      </span>
                      <span
                        className="scheme-chip"
                        style={{ background: '#EAF4FF', color: '#1967D2', borderColor: '#BFDBFE' }}
                      >
                        <Mail size={12} /> Email Sent: {dispatch.emailTarget}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="btn-outline"
                      style={{ width: '100%', minHeight: '38px', fontSize: '13px' }}
                      onClick={() => setExpandedId(isExpanded ? null : bk.id)}
                    >
                      <FileText size={15} color="#1967D2" />
                      <span>{isExpanded ? 'Hide Medical Record Sheet' : 'View Dispatched Medical Record Sheet'}</span>
                      {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </button>

                    {isExpanded && (
                      <div className="printable-record-sheet" style={{ marginTop: '10px' }}>
                        <pre
                          style={{
                            margin: 0,
                            background: '#F8FAFC',
                            border: '1px solid #E2E8F0',
                            borderRadius: '12px',
                            padding: '10px',
                            fontSize: '11px',
                            lineHeight: 1.45,
                            whiteSpace: 'pre-wrap',
                            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                          }}
                        >
                          {dispatch.sheetText}
                        </pre>
                        <button
                          type="button"
                          className="btn-outline no-print"
                          style={{ marginTop: '8px', minHeight: '36px', fontSize: '12.5px' }}
                          onClick={() => window.print()}
                        >
                          <Printer size={14} />
                          <span>Print Record Sheet</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
