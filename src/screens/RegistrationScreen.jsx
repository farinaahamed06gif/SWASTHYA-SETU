import React, { useState } from 'react';
import {
  ArrowLeft,
  UserRound,
  Phone,
  MapPin,
  Compass,
  HeartPulse,
  AlertTriangle,
  Pill,
  PhoneCall,
  Paperclip,
  Upload,
  X,
  ChevronDown,
  FileText,
} from 'lucide-react';
import { SmallCrossBadge } from '../components/Logo';
import {
  BLOOD_GROUPS_PRIMARY,
  BLOOD_GROUPS_ALL,
  COMMON_CONDITIONS,
} from '../data/mockData';

export function RegistrationScreen({ initialData, authUser, onBack, onComplete }) {
  const [fullName, setFullName] = useState(
    initialData?.fullName || authUser?.fullName || ''
  );
  const [phone, setPhone] = useState(
    initialData?.phone ||
      (authUser?.identifier && !authUser.identifier.includes('@')
        ? authUser.identifier
        : '')
  );
  const [bloodGroup, setBloodGroup] = useState(initialData?.bloodGroup || 'O+');
  const [showAllBloodGroups, setShowAllBloodGroups] = useState(false);
  const [location, setLocation] = useState(
    initialData?.location || 'Chakpachuria, West Bengal'
  );
  const [landmark, setLandmark] = useState(initialData?.landmark || '');
  const [detectingLoc, setDetectingLoc] = useState(false);

  const [selectedConditions, setSelectedConditions] = useState(
    initialData?.selectedConditions || []
  );
  const [customConditions, setCustomConditions] = useState(
    initialData?.customConditions || ''
  );
  const [allergies, setAllergies] = useState(initialData?.allergies || '');
  const [medications, setMedications] = useState(initialData?.medications || '');
  const [emergencyContact, setEmergencyContact] = useState(
    initialData?.emergencyContact || ''
  );
  const [reports, setReports] = useState(initialData?.reports || []);
  const [errorMsg, setErrorMsg] = useState('');

  const visibleBloodGroups = showAllBloodGroups
    ? BLOOD_GROUPS_ALL
    : BLOOD_GROUPS_PRIMARY;

  const handleDetectLocation = () => {
    setDetectingLoc(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setLocation('Chakpachuria, West Bengal');
          if (!landmark) setLandmark('Near Station Bazar / Block Para');
          setDetectingLoc(false);
        },
        () => {
          setLocation('Chakpachuria, West Bengal');
          if (!landmark) setLandmark('Near Station Bazar / Block Para');
          setDetectingLoc(false);
        },
        { timeout: 2200 }
      );
    } else {
      setTimeout(() => {
        setLocation('Chakpachuria, West Bengal');
        setDetectingLoc(false);
      }, 450);
    }
  };

  const toggleCondition = (cond) => {
    setSelectedConditions((prev) =>
      prev.includes(cond) ? prev.filter((c) => c !== cond) : [...prev, cond]
    );
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const isImage = file.type.startsWith('image/');
      if (isImage) {
        const reader = new FileReader();
        reader.onload = () => {
          setReports((prev) => [
            ...prev,
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              name: file.name,
              sizeKb: Math.max(1, Math.round(file.size / 1024)),
              type: file.type,
              previewUrl: typeof reader.result === 'string' ? reader.result : '',
            },
          ]);
        };
        reader.readAsDataURL(file);
      } else {
        setReports((prev) => [
          ...prev,
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            name: file.name,
            sizeKb: Math.max(1, Math.round(file.size / 1024)),
            type: file.type || 'application/pdf',
            previewUrl: '',
          },
        ]);
      }
    });
    e.target.value = '';
  };

  const removeReport = (id) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setErrorMsg('Please enter the patient full name.');
      return;
    }
    if (!phone.trim()) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }
    setErrorMsg('');

    const combinedLocation = landmark.trim()
      ? `${landmark.trim()}, ${location.trim() || 'Chakpachuria, West Bengal'}`
      : location.trim() || 'Chakpachuria, West Bengal';

    onComplete({
      fullName: fullName.trim(),
      phone: phone.trim(),
      bloodGroup,
      location: combinedLocation,
      baseLocation: location.trim() || 'Chakpachuria, West Bengal',
      landmark: landmark.trim(),
      selectedConditions,
      customConditions: customConditions.trim(),
      allergies: allergies.trim(),
      medications: medications.trim(),
      emergencyContact: emergencyContact.trim() || phone.trim(),
      reports,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="screen-scroll-no-nav" style={{ paddingTop: '14px' }}>
      {/* Header matching Reference Image 4 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '16px',
        }}
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          style={{
            width: '38px',
            height: '38px',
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
          <ArrowLeft size={20} />
        </button>

        <h1
          style={{
            margin: 0,
            fontSize: '20px',
            fontWeight: 800,
            color: '#0F172A',
          }}
        >
          Patient Registration
        </h1>

        <SmallCrossBadge size={32} />
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {/* Card 1: Patient Details */}
        <div className="clinical-card">
          <h2 style={{ margin: '0 0 14px', fontSize: '17px', fontWeight: 800, color: '#0F172A' }}>
            Patient Details
          </h2>

          {/* Full Name */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '14px' }}>
            <div className="icon-badge-sm" style={{ marginTop: '4px' }}>
              <UserRound size={17} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 700 }}>
                Full Name
              </label>
              <input
                type="text"
                className="input-underline"
                placeholder="e.g. Subrata Mondal"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
          </div>

          {/* Phone Number */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '16px' }}>
            <div className="icon-badge-sm" style={{ marginTop: '4px' }}>
              <Phone size={17} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 700 }}>
                Phone Number
              </label>
              <input
                type="tel"
                className="input-underline"
                placeholder="+91 98300 45120"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          {/* Blood Group */}
          <div style={{ marginBottom: '16px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '8px',
                gap: '8px',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                onClick={() => setShowAllBloodGroups((v) => !v)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  padding: 0,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '13.5px',
                  fontWeight: 700,
                  color: '#0F172A',
                  cursor: 'pointer',
                }}
              >
                <span>Blood Group</span>
                <ChevronDown size={15} />
              </button>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {visibleBloodGroups.map((bg) => {
                  const active = bloodGroup === bg;
                  return (
                    <button
                      key={bg}
                      type="button"
                      onClick={() => setBloodGroup(bg)}
                      style={{
                        border: active ? '1.5px solid #2E7D32' : '1px solid transparent',
                        background: active ? '#B8E8C8' : '#D8EAFD',
                        color: active ? '#14532D' : '#1E3A8A',
                        borderRadius: '999px',
                        padding: '5px 11px',
                        fontSize: '12.5px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {bg}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Current Location + Detect Location Green Pill */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
            <div className="icon-badge-sm" style={{ marginTop: '4px' }}>
              <MapPin size={17} />
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  marginBottom: '4px',
                }}
              >
                <label style={{ fontSize: '13.5px', fontWeight: 700 }}>
                  Current Location
                </label>
                <button
                  type="button"
                  onClick={handleDetectLocation}
                  style={{
                    border: 'none',
                    background: '#B8E8C8',
                    color: '#14532D',
                    borderRadius: '999px',
                    padding: '5px 11px',
                    fontSize: '12px',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    cursor: 'pointer',
                  }}
                >
                  <span>{detectingLoc ? 'Detecting...' : 'Detect Location'}</span>
                  <Compass size={13} />
                </button>
              </div>
              <input
                type="text"
                className="input-underline"
                placeholder="Chakpachuria, West Bengal"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
              <input
                type="text"
                className="input-underline"
                style={{ fontSize: '13px', marginTop: '6px' }}
                placeholder="Para / Ward / Landmark (e.g. Station Bazar Para)"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Card 2: Medical Records */}
        <div className="clinical-card">
          <h2 style={{ margin: '0 0 14px', fontSize: '17px', fontWeight: 800, color: '#0F172A' }}>
            Medical Records
          </h2>

          {/* Existing Medical Conditions */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '14px' }}>
            <div className="icon-badge-sm" style={{ marginTop: '2px' }}>
              <HeartPulse size={17} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 700, marginBottom: '8px' }}>
                Existing Medical Conditions
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
                {COMMON_CONDITIONS.map((cond) => {
                  const selected = selectedConditions.includes(cond);
                  return (
                    <button
                      key={cond}
                      type="button"
                      onClick={() => toggleCondition(cond)}
                      style={{
                        border: selected ? '1.5px solid #1967D2' : '1px solid #CBD5E1',
                        background: selected ? '#D8EAFD' : '#F8FAFC',
                        color: selected ? '#1967D2' : '#334155',
                        borderRadius: '999px',
                        padding: '5px 10px',
                        fontSize: '11.5px',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {cond}
                    </button>
                  );
                })}
              </div>
              <input
                type="text"
                className="input-underline"
                placeholder="Other diseases / current symptoms (optional)"
                value={customConditions}
                onChange={(e) => setCustomConditions(e.target.value)}
              />
            </div>
          </div>

          {/* Allergies */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
            <div className="icon-badge-sm" style={{ marginTop: '2px' }}>
              <AlertTriangle size={17} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 700 }}>
                Allergies
              </label>
              <input
                type="text"
                className="input-underline"
                placeholder="e.g. Penicillin, Sulfa, Dust, None"
                value={allergies}
                onChange={(e) => setAllergies(e.target.value)}
              />
            </div>
          </div>

          {/* Current Medications */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
            <div className="icon-badge-sm" style={{ marginTop: '2px' }}>
              <Pill size={17} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <label style={{ fontSize: '13.5px', fontWeight: 700 }}>
                  Current Medications
                </label>
                <span className="icon-badge-sm" style={{ width: '26px', height: '26px', minWidth: '26px' }}>
                  <Pill size={13} />
                </span>
              </div>
              <input
                type="text"
                className="input-underline"
                placeholder="e.g. Metformin 500mg, Amlodipine, None"
                value={medications}
                onChange={(e) => setMedications(e.target.value)}
              />
            </div>
          </div>

          {/* Emergency Contact */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '16px' }}>
            <div className="icon-badge-sm" style={{ marginTop: '2px' }}>
              <PhoneCall size={17} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 700 }}>
                Emergency Contact
              </label>
              <input
                type="tel"
                className="input-underline"
                placeholder="+91 98300 ... (Family / Relative)"
                value={emergencyContact}
                onChange={(e) => setEmergencyContact(e.target.value)}
              />
            </div>
          </div>

          {/* Attach Previous Medical Reports */}
          <div>
            <div style={{ fontSize: '13.5px', fontWeight: 700, marginBottom: '8px', color: '#0F172A' }}>
              Attach Previous Medical Reports
            </div>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                border: '1.5px dashed #94A3B8',
                background: '#F8FAFC',
                borderRadius: '14px',
                padding: '14px 12px',
                cursor: 'pointer',
                color: '#1E293B',
                fontSize: '13.5px',
                fontWeight: 600,
              }}
            >
              <input
                type="file"
                multiple
                accept="image/*,.pdf,.doc,.docx,.txt"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '2px',
                  color: '#1967D2',
                }}
              >
                <Paperclip size={18} />
                <Upload size={14} />
              </span>
              <span>Upload Reports/Prescriptions</span>
            </label>

            {reports.length > 0 && (
              <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {reports.map((rep) => (
                  <div
                    key={rep.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      background: '#F1F6FC',
                      border: '1px solid #D8EAFD',
                      borderRadius: '12px',
                      padding: '8px 10px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                      {rep.previewUrl ? (
                        <img
                          src={rep.previewUrl}
                          alt={rep.name}
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '8px',
                            objectFit: 'cover',
                            flexShrink: 0,
                          }}
                        />
                      ) : (
                        <div className="icon-badge-sm">
                          <FileText size={16} />
                        </div>
                      )}
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: '12.5px',
                            fontWeight: 700,
                            color: '#0F172A',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {rep.name}
                        </div>
                        <div style={{ fontSize: '11px', color: '#64748B' }}>{rep.sizeKb} KB</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeReport(rep.id)}
                      aria-label={`Remove ${rep.name}`}
                      style={{
                        border: 'none',
                        background: '#FFFFFF',
                        color: '#64748B',
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {errorMsg && (
          <div
            style={{
              background: '#FEE2E2',
              color: '#991B1B',
              padding: '10px 14px',
              borderRadius: '14px',
              fontSize: '13px',
              fontWeight: 600,
            }}
          >
            {errorMsg}
          </div>
        )}

        <button type="submit" className="btn-primary">
          Complete Registration
        </button>
      </form>
    </div>
  );
}
