import React from 'react';
import {
  MapPin,
  PhoneCall,
  Building2,
  ShieldCheck,
  CalendarCheck2,
  ChevronRight,
  Clock,
  Sparkles,
} from 'lucide-react';
import { RobotMascot } from '../components/Logo';

export function HomeScreen({
  patient,
  hospitals,
  bookings,
  unreadSchemeCount,
  onNavigateTab,
  onSelectHospital,
  onOpenAi,
  onOpenSchemes,
}) {
  const nearest24x7 = hospitals.find((h) => h.is24x7) || hospitals[0];
  const latestBooking = bookings[0];

  return (
    <div className="screen-scroll" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Greeting & Chakpachuria Town Card */}
      <div
        className="clinical-card"
        style={{
          background: 'linear-gradient(135deg, #1967D2 0%, #2563EB 100%)',
          color: '#FFFFFF',
          border: 'none',
          padding: '20px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
          <div>
            <div style={{ fontSize: '12px', fontWeight: 600, opacity: 0.9 }}>
              Small-Town Care Network
            </div>
            <h1 style={{ margin: '4px 0 6px', fontSize: '21px', fontWeight: 800 }}>
              Namaste, {patient?.fullName?.split(' ')[0] || 'Resident'}
            </h1>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12.5px', opacity: 0.95 }}>
              <MapPin size={14} />
              <span>{patient?.location || 'Chakpachuria, West Bengal'}</span>
            </div>
          </div>

          <span
            style={{
              background: '#B8E8C8',
              color: '#14532D',
              borderRadius: '999px',
              padding: '5px 12px',
              fontSize: '12.5px',
              fontWeight: 800,
              flexShrink: 0,
            }}
          >
            {patient?.bloodGroup || 'O+'}
          </span>
        </div>

        <div
          style={{
            marginTop: '16px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '10px',
          }}
        >
          <button
            type="button"
            onClick={() => onNavigateTab('hospitals')}
            style={{
              border: 'none',
              background: '#FFFFFF',
              color: '#1967D2',
              borderRadius: '14px',
              padding: '10px 12px',
              fontSize: '13px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              cursor: 'pointer',
            }}
          >
            <Building2 size={16} />
            <span>Nearby Hospitals</span>
          </button>

          <a
            href={`tel:${nearest24x7.receptionistPhone.replace(/[^+\d]/g, '')}`}
            style={{
              textDecoration: 'none',
              background: '#B8E8C8',
              color: '#14532D',
              borderRadius: '14px',
              padding: '10px 12px',
              fontSize: '13px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
            }}
          >
            <PhoneCall size={15} />
            <span>24/7 Helpdesk</span>
          </a>
        </div>
      </div>

      {/* AI Health Assistant Entry Card */}
      <div
        className="clinical-card"
        onClick={onOpenAi}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onOpenAi()}
        style={{
          background: 'linear-gradient(135deg, #EAF4FF 0%, #FFFFFF 100%)',
          border: '1.5px solid #BFDBFE',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          padding: '14px 16px',
        }}
      >
        <div style={{ flexShrink: 0 }}>
          <RobotMascot size={66} />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '11px',
              fontWeight: 800,
              color: '#1967D2',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}
          >
            <Sparkles size={13} />
            <span>AI Health Assistant</span>
          </div>
          <div style={{ fontSize: '15.5px', fontWeight: 800, color: '#0F172A', marginTop: '2px' }}>
            Not sure which hospital to visit?
          </div>
          <div style={{ fontSize: '12.5px', color: '#475569', marginTop: '2px' }}>
            Tell our AI your symptoms to match the best small-town facility near Chakpachuria.
          </div>
        </div>
        <ChevronRight size={20} color="#1967D2" />
      </div>

      {/* Government Healthcare Schemes Banner */}
      <div
        className="clinical-card"
        onClick={onOpenSchemes}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onOpenSchemes()}
        style={{
          background: '#F2FBF5',
          border: '1.5px solid #B8E8C8',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          padding: '15px 16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '14px',
              background: '#B8E8C8',
              color: '#14532D',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <ShieldCheck size={22} />
          </div>
          <div>
            <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#0F172A' }}>
              Govt. Healthcare Schemes
            </div>
            <div style={{ fontSize: '12.5px', color: '#2E7D32', fontWeight: 600 }}>
              {unreadSchemeCount > 0
                ? `${unreadSchemeCount} new local scheme alerts in Chakpachuria`
                : 'Swasthya Sathi, Maternal & Free Medicine updates'}
            </div>
          </div>
        </div>
        <span
          style={{
            background: unreadSchemeCount > 0 ? '#1967D2' : '#FFFFFF',
            color: unreadSchemeCount > 0 ? '#FFFFFF' : '#1967D2',
            border: '1px solid #BFDBFE',
            borderRadius: '999px',
            padding: '5px 10px',
            fontSize: '12px',
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          View
        </span>
      </div>

      {/* Upcoming Booking or Nearest Hospital Card */}
      {latestBooking ? (
        <div className="clinical-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '15px' }}>
              <CalendarCheck2 size={18} color="#1967D2" />
              <span>Latest Appointment</span>
            </div>
            <span className="scheme-chip">Record Dispatched</span>
          </div>
          <div style={{ fontSize: '15px', fontWeight: 700, color: '#0F172A' }}>
            {latestBooking.hospitalName}
          </div>
          <div style={{ fontSize: '13px', color: '#475569', marginTop: '3px' }}>
            {latestBooking.department} • {latestBooking.date} at {latestBooking.timeSlot}
          </div>
          <button
            type="button"
            className="btn-outline"
            style={{ width: '100%', marginTop: '12px' }}
            onClick={() => onNavigateTab('bookings')}
          >
            Open Bookings &amp; Medical Sheet
          </button>
        </div>
      ) : null}

      {/* Nearest Facilities Quick List */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 800, color: '#0F172A' }}>
            Closest to Chakpachuria
          </h2>
          <button
            type="button"
            onClick={() => onNavigateTab('hospitals')}
            style={{
              border: 'none',
              background: 'transparent',
              color: '#1967D2',
              fontWeight: 700,
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            See all {hospitals.length}
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {hospitals.slice(0, 3).map((h) => (
            <div
              key={h.id}
              className="clinical-card"
              onClick={() => onSelectHospital(h)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onSelectHospital(h)}
              style={{
                padding: '14px 16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#0F172A' }}>
                  {h.name}
                </div>
                <div style={{ fontSize: '12.5px', color: '#475569', marginTop: '2px' }}>
                  {h.specialtiesSummary}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
                  <span className="pill-distance" style={{ fontSize: '11.5px', padding: '3px 9px' }}>
                    {h.distanceLabel}
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '11.5px',
                      color: h.is24x7 ? '#2E7D32' : '#64748B',
                      fontWeight: 600,
                    }}
                  >
                    <Clock size={12} /> {h.workingHoursShort}
                  </span>
                </div>
              </div>
              <ChevronRight size={19} color="#64748B" style={{ flexShrink: 0 }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
