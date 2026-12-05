import React from 'react';
import { Bell, Bot, MapPin } from 'lucide-react';
import { SwasthyaSetuLogo } from './Logo';

export function TopBar({
  locationText = 'Chakpachuria, WB',
  unreadCount = 0,
  onOpenNotifications,
  onOpenAi,
  onOpenProfile,
}) {
  return (
    <header
      className="no-print"
      style={{
        background: '#FFFFFF',
        borderBottom: '1px solid #E2E8F0',
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '10px',
        position: 'sticky',
        top: 0,
        zIndex: 35,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
        <SwasthyaSetuLogo size={42} />
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              fontSize: '15px',
              fontWeight: 800,
              color: '#0F172A',
              letterSpacing: '0.01em',
              lineHeight: 1.15,
            }}
          >
            SWASTHYA SETU
          </div>
          <button
            type="button"
            onClick={onOpenProfile}
            style={{
              border: 'none',
              background: 'transparent',
              padding: 0,
              marginTop: '2px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '11.5px',
              fontWeight: 600,
              color: '#2E7D32',
              cursor: 'pointer',
              maxWidth: '175px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
            title={locationText}
          >
            <MapPin size={12} />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {locationText || 'Chakpachuria, West Bengal'}
            </span>
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
        <button
          type="button"
          onClick={onOpenAi}
          style={{
            border: '1px solid #BFDBFE',
            background: '#EAF4FF',
            color: '#1967D2',
            borderRadius: '999px',
            padding: '7px 11px',
            fontSize: '12px',
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            cursor: 'pointer',
          }}
          aria-label="Open AI Health Assistant"
        >
          <Bot size={16} />
          <span>AI Care</span>
        </button>

        <button
          type="button"
          onClick={onOpenNotifications}
          style={{
            position: 'relative',
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            border: '1px solid #E2E8F0',
            background: '#F8FAFC',
            color: '#1E293B',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
          aria-label={`Government Scheme Notifications (${unreadCount} unread)`}
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: -2,
                right: -2,
                background: '#DC2626',
                color: '#FFFFFF',
                fontSize: '10px',
                fontWeight: 800,
                minWidth: '18px',
                height: '18px',
                borderRadius: '999px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid #FFFFFF',
              }}
            >
              {unreadCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
