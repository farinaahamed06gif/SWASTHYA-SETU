import React from 'react';
import {
  ArrowLeft,
  Pill,
  Phone,
  Clock,
  MapPin,
  Headphones,
  ShieldCheck,
  CalendarPlus,
} from 'lucide-react';
import { CaringHandsBadge, HospitalBannerArt, SmallCrossBadge } from '../components/Logo';

export function HospitalDetailScreen({ hospital, onBack, onBookAppointment }) {
  if (!hospital) return null;

  return (
    <div className="screen-scroll">
      {/* Header matching Reference Image 3 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '14px',
        }}
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to hospitals"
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
            flexShrink: 0,
          }}
        >
          <ArrowLeft size={19} />
        </button>
        <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 800, color: '#0F172A' }}>
          Hospitals available near me
        </h1>
      </div>

      {/* Main Blue-Framed Card matching Reference Image 3 */}
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-card)',
          border: '3px solid #1967D2',
        }}
      >
        {/* Top Blue Framed Banner */}
        <div style={{ position: 'relative', background: '#1967D2', padding: '10px 10px 0' }}>
          <div style={{ borderRadius: '14px 14px 0 0', overflow: 'hidden', position: 'relative' }}>
            <HospitalBannerArt
              variant={hospital.bannerVariant}
              imageUrl={hospital.imageUrl}
              alt={hospital.name}
              height={138}
            />

            {/* Overlapping White Hospital Title Card */}
            <div
              style={{
                position: 'absolute',
                left: '10px',
                top: '12px',
                bottom: '12px',
                width: '48%',
                minWidth: '150px',
                background: '#FFFFFF',
                borderRadius: '14px',
                padding: '12px',
                boxShadow: '0 8px 20px rgba(15, 23, 42, 0.16)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                {hospital.badgeType === 'hands' ? (
                  <CaringHandsBadge size={34} />
                ) : (
                  <SmallCrossBadge size={34} />
                )}
              </div>
              <div
                style={{
                  fontSize: '14.5px',
                  fontWeight: 800,
                  color: '#0F172A',
                  lineHeight: 1.2,
                }}
              >
                {hospital.name}
              </div>
            </div>
          </div>
        </div>

        {/* Details List */}
        <div style={{ padding: '18px 16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Details of what it treats */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div className="icon-badge">
                <Pill size={18} />
              </div>
              <div>
                <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#0F172A' }}>
                  Details of what it treats
                </div>
                <div style={{ fontSize: '13.5px', color: '#334155', marginTop: '2px' }}>
                  {hospital.treatsDetails}
                </div>
              </div>
            </div>

            {/* Receptionist-contact */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div className="icon-badge">
                <Phone size={18} />
              </div>
              <div>
                <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#0F172A' }}>
                  Receptionist-contact
                </div>
                <div style={{ fontSize: '13.5px', color: '#334155', marginTop: '2px' }}>
                  {hospital.receptionistPhone}
                </div>
                <div style={{ fontSize: '12px', color: '#64748B' }}>
                  Email: {hospital.receptionEmail}
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div className="icon-badge">
                <Clock size={18} />
              </div>
              <div>
                <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#0F172A' }}>
                  Working Hours
                </div>
                <div style={{ fontSize: '13.5px', color: '#334155', marginTop: '2px', whiteSpace: 'pre-line' }}>
                  {hospital.workingHours}
                </div>
              </div>
            </div>

            {/* Distance from your location */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div className="icon-badge">
                <MapPin size={18} />
              </div>
              <div>
                <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#0F172A' }}>
                  Distance from your location
                </div>
                <div style={{ fontSize: '13.5px', color: '#334155', marginTop: '2px' }}>
                  {hospital.distanceLabel} away from your location ({hospital.location})
                </div>
              </div>
            </div>

            {/* Counsellor number */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div className="icon-badge">
                <Headphones size={18} />
              </div>
              <div>
                <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#0F172A' }}>
                  Counsellor number
                </div>
                <div style={{ fontSize: '13.5px', color: '#334155', marginTop: '2px' }}>
                  Counsellor ({hospital.counsellorName}): {hospital.counsellorPhone}
                </div>
              </div>
            </div>

            {/* Government Schemes Available */}
            <div
              style={{
                background: '#F4FBF6',
                border: '1px solid #B8E8C8',
                borderRadius: '16px',
                padding: '12px 14px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '13px',
                  fontWeight: 800,
                  color: '#14532D',
                  marginBottom: '8px',
                }}
              >
                <ShieldCheck size={16} />
                <span>Small-Town Govt. Schemes Accepted</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {hospital.schemes.map((sch) => (
                  <span key={sch} className="scheme-chip" style={{ background: '#FFFFFF' }}>
                    {sch}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Dual-Tone Distance & Travel Time Pill (matching Reference Image 3) */}
          <div
            style={{
              marginTop: '18px',
              display: 'flex',
              alignItems: 'center',
              background: '#B8E8C8',
              borderRadius: '999px',
              padding: '4px',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)',
            }}
          >
            <div
              style={{
                flex: '0 0 42%',
                textAlign: 'center',
                fontWeight: 800,
                fontSize: '16px',
                color: '#0F172A',
                padding: '8px 10px',
              }}
            >
              {hospital.distanceLabel} •
            </div>
            <div
              style={{
                flex: 1,
                background: '#1967D2',
                color: '#FFFFFF',
                borderRadius: '999px',
                textAlign: 'center',
                fontWeight: 700,
                fontSize: '15.5px',
                padding: '9px 14px',
              }}
            >
              {hospital.driveTime}
            </div>
          </div>

          {/* Action Buttons */}
          <div
            style={{
              marginTop: '14px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '10px',
            }}
          >
            <a
              href={`tel:${hospital.receptionistPhone.replace(/[^+\d]/g, '')}`}
              className="btn-outline"
              style={{ textDecoration: 'none' }}
            >
              <Phone size={16} color="#1967D2" />
              <span>Call Reception</span>
            </a>

            <a
              href={`tel:${hospital.counsellorPhone.replace(/[^+\d]/g, '')}`}
              className="btn-outline"
              style={{ textDecoration: 'none' }}
            >
              <Headphones size={16} color="#2E7D32" />
              <span>Call Counsellor</span>
            </a>
          </div>

          <button
            type="button"
            className="btn-primary"
            style={{ marginTop: '12px' }}
            onClick={() => onBookAppointment(hospital)}
          >
            <CalendarPlus size={18} />
            <span>Book Appointment</span>
          </button>
        </div>
      </div>
    </div>
  );
}
