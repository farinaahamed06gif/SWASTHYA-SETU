import React, { useMemo, useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { HOSPITAL_FILTERS } from '../data/mockData';
import { CaringHandsBadge, HospitalBannerArt, SmallCrossBadge } from '../components/Logo';

export function HospitalsScreen({ hospitals, patientLocation, onSelectHospital }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredHospitals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return hospitals.filter((h) => {
      if (activeFilter === '24/7' && !h.is24x7) return false;
      if (activeFilter === 'Free/Scheme' && h.schemes.length < 2) return false;
      if (
        activeFilter === 'General & Medicine' &&
        !h.specialties.some(
          (s) => s.toLowerCase().includes('general') || s.toLowerCase().includes('medicine')
        )
      ) {
        return false;
      }
      if (
        activeFilter === 'Maternal & Child' &&
        !h.specialties.some(
          (s) =>
            s.toLowerCase().includes('maternal') ||
            s.toLowerCase().includes('pediatric') ||
            s.toLowerCase().includes('gynecology')
        )
      ) {
        return false;
      }

      if (!q) return true;
      return (
        h.name.toLowerCase().includes(q) ||
        h.specialties.some((s) => s.toLowerCase().includes(q)) ||
        h.schemes.some((s) => s.toLowerCase().includes(q)) ||
        h.location.toLowerCase().includes(q)
      );
    });
  }, [hospitals, searchQuery, activeFilter]);

  return (
    <div className="screen-scroll">
      {/* Header matching Reference Image 5 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '10px',
          marginBottom: '12px',
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: '23px',
              fontWeight: 800,
              color: '#0F172A',
              lineHeight: 1.2,
            }}
          >
            Hospitals available near me
          </h1>
          <div style={{ fontSize: '12.5px', color: '#475569', marginTop: '3px' }}>
            Showing {filteredHospitals.length} facilities around{' '}
            <strong>{patientLocation || 'Chakpachuria, West Bengal'}</strong>
          </div>
        </div>
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: '#D8EAFD',
            color: '#1967D2',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
          title={patientLocation || 'Chakpachuria, West Bengal'}
        >
          <MapPin size={18} />
        </div>
      </div>

      {/* Search Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          background: '#FFFFFF',
          border: '1px solid #E2E8F0',
          borderRadius: '14px',
          padding: '10px 14px',
          boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)',
          marginBottom: '12px',
        }}
      >
        <Search size={18} color="#64748B" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search hospitals, specialties, schemes..."
          style={{
            border: 'none',
            outline: 'none',
            width: '100%',
            fontSize: '14.5px',
            color: '#0F172A',
            background: 'transparent',
          }}
        />
      </div>

      {/* Quick Filter Chips */}
      <div className="chips-row" style={{ marginBottom: '16px' }}>
        {HOSPITAL_FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`filter-chip ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Scrollable Small-Town Hospital Cards (matching Reference Image 5) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {filteredHospitals.length === 0 ? (
          <div className="clinical-card" style={{ textAlign: 'center', padding: '28px 18px' }}>
            <div style={{ fontSize: '16px', fontWeight: 700, color: '#0F172A' }}>
              No matching town hospitals found
            </div>
            <p style={{ fontSize: '13px', color: '#64748B', margin: '6px 0 14px' }}>
              Try clearing your search or switching back to the &quot;All&quot; filter.
            </p>
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('All');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredHospitals.map((hospital) => (
            <article
              key={hospital.id}
              className="clinical-card"
              onClick={() => onSelectHospital(hospital)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onSelectHospital(hospital)}
              style={{
                padding: 0,
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 0.15s ease',
              }}
            >
              {/* Top Banner + Overlapping Logo Badge + Mint Distance Pill */}
              <div style={{ position: 'relative' }}>
                <HospitalBannerArt
                  variant={hospital.bannerVariant}
                  imageUrl={hospital.imageUrl}
                  alt={hospital.name}
                  height={120}
                />

                <div
                  style={{
                    position: 'absolute',
                    left: '14px',
                    bottom: '-18px',
                    width: '56px',
                    height: '56px',
                    borderRadius: '14px',
                    background: '#FFFFFF',
                    boxShadow: '0 6px 16px rgba(15, 23, 42, 0.14)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid #E2E8F0',
                  }}
                >
                  {hospital.badgeType === 'hands' ? (
                    <CaringHandsBadge size={36} />
                  ) : (
                    <SmallCrossBadge size={34} />
                  )}
                </div>

                <span
                  className="pill-distance"
                  style={{
                    position: 'absolute',
                    right: '12px',
                    bottom: '10px',
                  }}
                >
                  {hospital.distanceLabel}
                </span>
              </div>

              {/* Card Body */}
              <div style={{ padding: '24px 16px 16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                  <h2
                    style={{
                      margin: '0 0 10px',
                      fontSize: '17.5px',
                      fontWeight: 800,
                      color: '#0F172A',
                      lineHeight: 1.25,
                    }}
                  >
                    {hospital.name}
                  </h2>
                </div>

                {/* 2-Column Info Table matching Reference Image 5 */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '106px 1fr',
                    rowGap: '6px',
                    columnGap: '10px',
                    fontSize: '13px',
                  }}
                >
                  <div style={{ fontWeight: 700, color: '#1E293B' }}>Specialties</div>
                  <div style={{ color: '#334155' }}>{hospital.specialtiesSummary}</div>

                  <div style={{ fontWeight: 700, color: '#1E293B' }}>Receptionist</div>
                  <div style={{ color: '#334155' }}>{hospital.receptionistPhone}</div>

                  <div style={{ fontWeight: 700, color: '#1E293B' }}>Working Hours</div>
                  <div
                    style={{
                      color: hospital.is24x7 ? '#2E7D32' : '#334155',
                      fontWeight: hospital.is24x7 ? 700 : 500,
                    }}
                  >
                    {hospital.workingHoursShort}
                  </div>

                  <div style={{ fontWeight: 700, color: '#1E293B' }}>Counsellor</div>
                  <div style={{ color: '#334155' }}>{hospital.counsellorPhone}</div>
                </div>

                {/* Scheme tags + Tap cue */}
                <div
                  style={{
                    marginTop: '12px',
                    paddingTop: '10px',
                    borderTop: '1px solid #F1F5F9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {hospital.schemes.slice(0, 2).map((sch) => (
                      <span key={sch} className="scheme-chip">
                        {sch}
                      </span>
                    ))}
                  </div>
                  <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#1967D2' }}>
                    View &amp; Book →
                  </span>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
