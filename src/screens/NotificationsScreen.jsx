import React from 'react';
import { ArrowLeft, ShieldCheck, CheckCheck, Building2, FileBadge2, BellRing } from 'lucide-react';

export function NotificationsScreen({
  schemes,
  hospitals,
  readSchemeIds,
  onMarkRead,
  onMarkAllRead,
  onSelectHospital,
  onBack,
}) {
  const unreadCount = schemes.filter((s) => !readSchemeIds.includes(s.id)).length;

  return (
    <div className="screen-scroll">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          marginBottom: '14px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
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
            <h1 style={{ margin: 0, fontSize: '19px', fontWeight: 800, color: '#0F172A' }}>
              Govt. Healthcare Schemes
            </h1>
            <div style={{ fontSize: '12px', color: '#475569' }}>
              {unreadCount > 0 ? `${unreadCount} unread Chakpachuria alerts` : 'All scheme updates read'}
            </div>
          </div>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={onMarkAllRead}
            style={{
              border: '1px solid #BFDBFE',
              background: '#EAF4FF',
              color: '#1967D2',
              borderRadius: '999px',
              padding: '6px 11px',
              fontSize: '12px',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <CheckCheck size={14} />
            <span>Mark all</span>
          </button>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {schemes.map((scheme) => {
          const isRead = readSchemeIds.includes(scheme.id);
          const participatingHospitals = hospitals.filter((h) =>
            scheme.hospitalIds.includes(h.id)
          );

          return (
            <div
              key={scheme.id}
              className="clinical-card"
              onClick={() => !isRead && onMarkRead(scheme.id)}
              style={{
                border: isRead ? '1px solid #E2E8F0' : '1.5px solid #1967D2',
                background: isRead ? '#FFFFFF' : '#F8FBFF',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                  <span className="scheme-chip">
                    <ShieldCheck size={12} /> {scheme.category}
                  </span>
                  <span
                    style={{
                      background: '#EAF4FF',
                      color: '#1967D2',
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '3px 9px',
                      borderRadius: '999px',
                    }}
                  >
                    {scheme.badge}
                  </span>
                </div>

                {!isRead && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      background: '#1967D2',
                      color: '#FFFFFF',
                      fontSize: '10.5px',
                      fontWeight: 800,
                      padding: '3px 8px',
                      borderRadius: '999px',
                      flexShrink: 0,
                    }}
                  >
                    <BellRing size={10} /> NEW
                  </span>
                )}
              </div>

              <h2 style={{ margin: '10px 0 6px', fontSize: '16px', fontWeight: 800, color: '#0F172A' }}>
                {scheme.title}
              </h2>

              <div style={{ fontSize: '11.5px', color: '#64748B', marginBottom: '8px' }}>
                {scheme.issuedDate}
              </div>

              <p style={{ margin: '0 0 10px', fontSize: '13.5px', color: '#334155', lineHeight: 1.45 }}>
                {scheme.summary}
              </p>

              <div
                style={{
                  background: '#F4F7FA',
                  borderRadius: '12px',
                  padding: '10px 12px',
                  fontSize: '12.5px',
                  color: '#334155',
                  marginBottom: '12px',
                }}
              >
                <div style={{ marginBottom: '4px' }}>
                  <strong>Eligibility:</strong> {scheme.eligibility}
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '5px' }}>
                  <FileBadge2 size={14} color="#2E7D32" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>
                    <strong>Documents:</strong> {scheme.documentsNeeded}
                  </span>
                </div>
              </div>

              <div>
                <div style={{ fontSize: '12px', fontWeight: 800, color: '#1E293B', marginBottom: '6px' }}>
                  Participating Hospitals Near Chakpachuria ({participatingHospitals.length}):
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {participatingHospitals.map((hosp) => (
                    <button
                      key={hosp.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onMarkRead(scheme.id);
                        onSelectHospital(hosp);
                      }}
                      style={{
                        border: '1px solid #D8EAFD',
                        background: '#FFFFFF',
                        borderRadius: '12px',
                        padding: '8px 11px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '7px',
                          fontSize: '12.5px',
                          fontWeight: 700,
                          color: '#1967D2',
                        }}
                      >
                        <Building2 size={14} />
                        <span>{hosp.name}</span>
                      </span>
                      <span className="pill-distance" style={{ fontSize: '11px', padding: '2px 8px' }}>
                        {hosp.distanceLabel}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
