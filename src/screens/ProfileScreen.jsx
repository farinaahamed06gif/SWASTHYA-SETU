import React from 'react';
import {
  UserRound,
  Phone,
  MapPin,
  HeartPulse,
  AlertTriangle,
  Pill,
  PhoneCall,
  FileText,
  Edit3,
  LogOut,
  FileCheck2,
} from 'lucide-react';

export function ProfileScreen({
  patient,
  bookingsCount,
  dispatchesCount,
  onEditRegistration,
  onSignOut,
}) {
  const conditions = [
    ...(patient?.selectedConditions || []),
    patient?.customConditions || '',
  ].filter(Boolean);

  return (
    <div className="screen-scroll" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 800, color: '#0F172A' }}>
          Patient Profile
        </h1>
        <button
          type="button"
          onClick={onEditRegistration}
          style={{
            border: '1px solid #BFDBFE',
            background: '#EAF4FF',
            color: '#1967D2',
            borderRadius: '999px',
            padding: '7px 13px',
            fontSize: '12.5px',
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            cursor: 'pointer',
          }}
        >
          <Edit3 size={14} />
          <span>Edit</span>
        </button>
      </div>

      {/* Patient Identity Card */}
      <div className="clinical-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="icon-badge" style={{ width: '50px', height: '50px' }}>
              <UserRound size={24} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 800, color: '#0F172A' }}>
                {patient?.fullName || 'Chakpachuria Resident'}
              </div>
              <div style={{ fontSize: '13px', color: '#475569', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Phone size={13} /> {patient?.phone || 'No phone saved'}
              </div>
            </div>
          </div>
          <span className="pill-distance" style={{ fontSize: '14px', padding: '6px 13px' }}>
            {patient?.bloodGroup || 'O+'}
          </span>
        </div>

        <div
          style={{
            background: '#F4F7FA',
            borderRadius: '14px',
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '13px',
            color: '#1E293B',
            fontWeight: 600,
          }}
        >
          <MapPin size={16} color="#2E7D32" />
          <span>{patient?.location || 'Chakpachuria, West Bengal'}</span>
        </div>

        <div
          style={{
            marginTop: '12px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '10px',
          }}
        >
          <div style={{ background: '#EAF4FF', borderRadius: '12px', padding: '10px', textAlign: 'center' }}>
            <div style={{ fontSize: '18px', fontWeight: 800, color: '#1967D2' }}>{bookingsCount}</div>
            <div style={{ fontSize: '11.5px', fontWeight: 600, color: '#334155' }}>Appointments</div>
          </div>
          <div style={{ background: '#DCF5E5', borderRadius: '12px', padding: '10px', textAlign: 'center' }}>
            <div style={{ fontSize: '18px', fontWeight: 800, color: '#2E7D32' }}>{dispatchesCount}</div>
            <div style={{ fontSize: '11.5px', fontWeight: 600, color: '#334155' }}>Records Sent</div>
          </div>
        </div>
      </div>

      {/* Medical Summary Card */}
      <div className="clinical-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 800, color: '#0F172A' }}>
          Saved Medical Records
        </h2>

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
          <div className="icon-badge-sm">
            <HeartPulse size={16} />
          </div>
          <div>
            <div style={{ fontSize: '13px', fontWeight: 700 }}>Existing Medical Conditions</div>
            <div style={{ fontSize: '13px', color: '#475569' }}>
              {conditions.length > 0 ? conditions.join(', ') : 'None recorded'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
          <div className="icon-badge-sm">
            <AlertTriangle size={16} />
          </div>
          <div>
            <div style={{ fontSize: '13px', fontWeight: 700 }}>Allergies</div>
            <div style={{ fontSize: '13px', color: '#475569' }}>
              {patient?.allergies || 'None recorded'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
          <div className="icon-badge-sm">
            <Pill size={16} />
          </div>
          <div>
            <div style={{ fontSize: '13px', fontWeight: 700 }}>Current Medications</div>
            <div style={{ fontSize: '13px', color: '#475569' }}>
              {patient?.medications || 'None recorded'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
          <div className="icon-badge-sm">
            <PhoneCall size={16} />
          </div>
          <div>
            <div style={{ fontSize: '13px', fontWeight: 700 }}>Emergency Contact</div>
            <div style={{ fontSize: '13px', color: '#475569' }}>
              {patient?.emergencyContact || 'Not set'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
          <div className="icon-badge-sm">
            <FileCheck2 size={16} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '13px', fontWeight: 700 }}>
              Attached Reports ({patient?.reports?.length || 0})
            </div>
            {(patient?.reports || []).length === 0 ? (
              <div style={{ fontSize: '13px', color: '#475569' }}>No reports uploaded yet</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '6px' }}>
                {patient.reports.map((rep) => (
                  <div
                    key={rep.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      borderRadius: '10px',
                      padding: '6px 10px',
                      fontSize: '12.5px',
                    }}
                  >
                    <FileText size={14} color="#1967D2" />
                    <span style={{ fontWeight: 600 }}>{rep.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <button type="button" className="btn-outline" onClick={onSignOut} style={{ color: '#B91C1C', borderColor: '#FECACA' }}>
        <LogOut size={16} />
        <span>Sign Out</span>
      </button>
    </div>
  );
}
