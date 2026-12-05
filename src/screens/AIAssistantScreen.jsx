import React, { useState } from 'react';
import {
  ArrowLeft,
  Send,
  Sparkles,
  AlertCircle,
  MapPin,
  Clock,
  ShieldCheck,
  CalendarPlus,
  Building2,
} from 'lucide-react';
import { RobotMascot } from '../components/Logo';
import { getAiRecommendations } from '../utils/aiMatcher';

const QUICK_PROMPTS = [
  'Fever & seasonal cough',
  'Pregnancy & child care',
  'Diabetes & blood sugar',
  'Chest pain or heart checkup',
  'Eye checkup or cataract',
  'Bone fracture or joint pain',
];

export function AIAssistantScreen({
  patient,
  hospitals,
  messages,
  onSaveMessages,
  onBack,
  onSelectHospital,
  onBookHospital,
}) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const savedConditions = [
    ...(patient?.selectedConditions || []),
    patient?.customConditions || '',
  ].filter(Boolean);

  const handleSend = async (customText) => {
    const queryText = (customText ?? input).trim();
    if (!queryText && savedConditions.length === 0) return;

    const effectiveQuery = queryText || `Using my saved conditions: ${savedConditions.join(', ')}`;
    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: effectiveQuery,
    };

    const nextMessages = [...messages, userMsg];
    onSaveMessages(nextMessages);
    if (!customText) setInput('');
    setLoading(true);

    const result = await getAiRecommendations(queryText, savedConditions);
    const botMsg = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      text: result.introSummary,
      isUrgent: result.isUrgent,
      disclaimer: result.disclaimer,
      recommendations: result.recommendations,
    };

    onSaveMessages([...nextMessages, botMsg]);
    setLoading(false);
  };

  const handleUseProfileConditions = () => {
    if (savedConditions.length === 0) {
      handleSend('General health checkup near Chakpachuria');
    } else {
      handleSend(`Help me find care for: ${savedConditions.join(', ')}`);
    }
  };

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        background: 'linear-gradient(180deg, #E5F2FF 0%, #F4F7FA 55%, #FFFFFF 100%)',
        minHeight: 0,
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
          background: 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(8px)',
          borderBottom: '1px solid #D8EAFD',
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
            <div style={{ fontSize: '16px', fontWeight: 800, color: '#0F172A' }}>
              Health Assistant AI
            </div>
            <div style={{ fontSize: '11.5px', color: '#2E7D32', fontWeight: 600 }}>
              Chakpachuria Care Matcher
            </div>
          </div>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => onSaveMessages([])}
            style={{
              border: '1px solid #CBD5E1',
              background: '#FFFFFF',
              color: '#475569',
              borderRadius: '999px',
              padding: '5px 10px',
              fontSize: '11.5px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            New Chat
          </button>
        )}
      </div>

      {/* Scrollable Chat Area */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 16px 20px' }}>
        {/* Reference Image 6 Speech Bubbles + Robot Mascot Hero */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            marginBottom: '14px',
          }}
        >
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: '18px',
                padding: '13px 15px',
                fontSize: '15px',
                fontWeight: 600,
                color: '#1E293B',
                boxShadow: '0 6px 18px rgba(25, 103, 210, 0.08)',
              }}
            >
              Hello! I am your Health Assistant AI.
            </div>
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: '18px',
                padding: '13px 15px',
                fontSize: '15px',
                fontWeight: 600,
                color: '#1E293B',
                boxShadow: '0 6px 18px rgba(25, 103, 210, 0.08)',
              }}
            >
              How can I help you find care today?
            </div>
          </div>

          <div style={{ flexShrink: 0 }}>
            <RobotMascot size={108} />
          </div>
        </div>

        {/* Non-Diagnostic Disclaimer */}
        <div
          style={{
            background: '#FFFBEB',
            border: '1px solid #FDE68A',
            color: '#92400E',
            borderRadius: '14px',
            padding: '9px 12px',
            fontSize: '11.5px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '8px',
            marginBottom: '14px',
          }}
        >
          <AlertCircle size={15} style={{ flexShrink: 0, marginTop: '1px' }} />
          <span>
            <strong>Non-Diagnostic Guidance:</strong> Recommends suitable small-town hospitals near Chakpachuria based on your input. Does not diagnose conditions or replace a doctor.
          </span>
        </div>

        {/* Saved Profile Conditions Shortcut */}
        <div style={{ marginBottom: '12px' }}>
          <button
            type="button"
            onClick={handleUseProfileConditions}
            className="btn-mint"
            style={{ minHeight: '42px', fontSize: '13.5px' }}
          >
            <Sparkles size={16} />
            <span>
              {savedConditions.length > 0
                ? `Match My Saved Conditions (${savedConditions.slice(0, 2).join(', ')})`
                : 'Recommend Nearest Town Hospitals'}
            </span>
          </button>
        </div>

        {/* Quick Symptom Chips */}
        <div className="chips-row" style={{ marginBottom: '16px' }}>
          {QUICK_PROMPTS.map((qp) => (
            <button
              key={qp}
              type="button"
              className="filter-chip"
              onClick={() => handleSend(qp)}
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Conversation Messages */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {messages.map((msg) =>
            msg.role === 'user' ? (
              <div key={msg.id} style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <div
                  style={{
                    maxWidth: '84%',
                    background: '#1967D2',
                    color: '#FFFFFF',
                    borderRadius: '18px 18px 4px 18px',
                    padding: '11px 14px',
                    fontSize: '14px',
                    fontWeight: 500,
                    boxShadow: '0 4px 12px rgba(25, 103, 210, 0.2)',
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ) : (
              <div key={msg.id} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div
                  style={{
                    background: msg.isUrgent ? '#FEF2F2' : '#FFFFFF',
                    border: msg.isUrgent ? '1.5px solid #FCA5A5' : '1px solid #D8EAFD',
                    borderRadius: '18px 18px 18px 4px',
                    padding: '12px 14px',
                    fontSize: '13.5px',
                    color: '#0F172A',
                    boxShadow: 'var(--shadow-soft)',
                  }}
                >
                  {msg.text}
                </div>

                {(msg.recommendations || []).map((rec, idx) => {
                  const fullHospital = hospitals.find((h) => h.id === rec.hospitalId);
                  return (
                    <div
                      key={rec.hospitalId}
                      className="clinical-card"
                      style={{
                        padding: '14px',
                        border: idx === 0 ? '1.5px solid #1967D2' : '1px solid #E2E8F0',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                        <div>
                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: 800,
                              color: '#1967D2',
                              textTransform: 'uppercase',
                            }}
                          >
                            #{idx + 1} Recommended Match
                          </span>
                          <h3 style={{ margin: '2px 0 4px', fontSize: '15.5px', fontWeight: 800 }}>
                            {rec.name}
                          </h3>
                        </div>
                        <span className="pill-distance" style={{ fontSize: '12px' }}>
                          {rec.distanceLabel}
                        </span>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '10px',
                          fontSize: '12px',
                          color: '#475569',
                          marginBottom: '8px',
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <MapPin size={12} color="#2E7D32" /> {rec.driveTime}
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={12} color="#1967D2" /> {rec.workingHoursShort}
                        </span>
                      </div>

                      <ul
                        style={{
                          margin: '0 0 10px',
                          paddingLeft: '18px',
                          fontSize: '12.5px',
                          color: '#334155',
                          lineHeight: 1.5,
                        }}
                      >
                        {rec.reasons.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>

                      {rec.schemes?.length > 0 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '10px' }}>
                          {rec.schemes.slice(0, 2).map((s) => (
                            <span key={s} className="scheme-chip">
                              <ShieldCheck size={11} /> {s}
                            </span>
                          ))}
                        </div>
                      )}

                      {fullHospital && (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                          <button
                            type="button"
                            className="btn-outline"
                            style={{ minHeight: '38px', fontSize: '12.5px' }}
                            onClick={() => onSelectHospital(fullHospital)}
                          >
                            <Building2 size={14} color="#1967D2" />
                            <span>View Hospital</span>
                          </button>
                          <button
                            type="button"
                            className="btn-primary"
                            style={{ minHeight: '38px', fontSize: '12.5px', padding: '8px 10px' }}
                            onClick={() => onBookHospital(fullHospital)}
                          >
                            <CalendarPlus size={14} />
                            <span>Book Now</span>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )
          )}

          {loading && (
            <div style={{ fontSize: '13px', color: '#1967D2', fontWeight: 600 }}>
              Checking Chakpachuria facilities...
            </div>
          )}
        </div>
      </div>

      {/* Chat Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        style={{
          padding: '10px 14px 14px',
          background: '#FFFFFF',
          borderTop: '1px solid #E2E8F0',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <input
          type="text"
          className="input-box"
          style={{ borderRadius: '999px', padding: '10px 16px' }}
          placeholder="Describe symptoms or disease (e.g. fever, sugar, eye)..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          aria-label="Send message"
          style={{
            width: '44px',
            height: '44px',
            minWidth: '44px',
            borderRadius: '50%',
            border: 'none',
            background: '#1967D2',
            color: '#FFFFFF',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: 'var(--shadow-button)',
          }}
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
