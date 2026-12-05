import React, { useEffect, useState } from 'react';
import { HOSPITALS, SCHEMES } from './data/mockData';
import {
  apiRequest,
  getStoredAiHistory,
  getStoredAuth,
  getStoredBookings,
  getStoredDispatches,
  getStoredPatient,
  getStoredReadSchemeIds,
  setStoredAiHistory,
  setStoredAuth,
  setStoredBookings,
  setStoredDispatches,
  setStoredPatient,
  setStoredReadSchemeIds,
} from './utils/storage';
import { TopBar } from './components/TopBar';
import { BottomNav } from './components/BottomNav';
import { AuthScreen } from './screens/AuthScreen';
import { RegistrationScreen } from './screens/RegistrationScreen';
import { HomeScreen } from './screens/HomeScreen';
import { HospitalsScreen } from './screens/HospitalsScreen';
import { HospitalDetailScreen } from './screens/HospitalDetailScreen';
import { BookingScreen } from './screens/BookingScreen';
import { BookingsScreen } from './screens/BookingsScreen';
import { AIAssistantScreen } from './screens/AIAssistantScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { ProfileScreen } from './screens/ProfileScreen';

export default function App() {
  const [authUser, setAuthUser] = useState(() => getStoredAuth());
  const [patient, setPatient] = useState(() => getStoredPatient());
  const [hospitals, setHospitals] = useState(HOSPITALS);
  const [schemes, setSchemes] = useState(SCHEMES);
  const [bookings, setBookings] = useState(() => getStoredBookings());
  const [dispatches, setDispatches] = useState(() => getStoredDispatches());
  const [readSchemeIds, setReadSchemeIds] = useState(() => getStoredReadSchemeIds());
  const [aiMessages, setAiMessages] = useState(() => getStoredAiHistory());

  // Navigation state
  const [viewMode, setViewMode] = useState(() => {
    const savedAuth = getStoredAuth();
    const savedPatient = getStoredPatient();
    if (!savedAuth) return 'auth';
    if (!savedPatient) return 'registration';
    return 'main';
  });
  const [activeTab, setActiveTab] = useState('hospitals');
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [subScreen, setSubScreen] = useState(null); // null | 'hospital-detail' | 'booking' | 'ai' | 'notifications'

  // Hydrate live API data on mount while keeping instant localStorage cache
  useEffect(() => {
    let active = true;
    (async () => {
      const hospData = await apiRequest('/api/hospitals');
      if (active && hospData?.hospitals?.length) {
        setHospitals(hospData.hospitals);
      }
      const schemeData = await apiRequest('/api/schemes');
      if (active && schemeData?.schemes?.length) {
        setSchemes(schemeData.schemes);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const unreadSchemeCount = schemes.filter((s) => !readSchemeIds.includes(s.id)).length;

  const handleAuthenticated = (userObj, isNewSignup) => {
    setAuthUser(userObj);
    setStoredAuth(userObj);
    if (!patient || isNewSignup) {
      setViewMode('registration');
    } else {
      setViewMode('main');
      setActiveTab('home');
      setSubScreen(null);
    }
  };

  const handleCompleteRegistration = async (profileData) => {
    setPatient(profileData);
    setStoredPatient(profileData);
    await apiRequest('/api/patients', {
      method: 'POST',
      body: JSON.stringify(profileData),
    });
    setViewMode('main');
    setActiveTab('hospitals');
    setSubScreen(null);
  };

  const handleSelectHospital = (hospital) => {
    setSelectedHospital(hospital);
    setSubScreen('hospital-detail');
  };

  const handleStartBooking = (hospital) => {
    setSelectedHospital(hospital);
    setSubScreen('booking');
  };

  const handleConfirmBooking = async (bookingObj, dispatchObj) => {
    const nextBookings = [bookingObj, ...bookings];
    const nextDispatches = [dispatchObj, ...dispatches];
    setBookings(nextBookings);
    setDispatches(nextDispatches);
    setStoredBookings(nextBookings);
    setStoredDispatches(nextDispatches);

    await apiRequest('/api/bookings', {
      method: 'POST',
      body: JSON.stringify({
        booking: bookingObj,
        recordSheet: dispatchObj.sheetText,
      }),
    });
  };

  const handleMarkSchemeRead = async (schemeId) => {
    if (readSchemeIds.includes(schemeId)) return;
    const next = [...readSchemeIds, schemeId];
    setReadSchemeIds(next);
    setStoredReadSchemeIds(next);
    await apiRequest(`/api/schemes/${schemeId}/read`, { method: 'POST' });
  };

  const handleMarkAllSchemesRead = async () => {
    const allIds = schemes.map((s) => s.id);
    setReadSchemeIds(allIds);
    setStoredReadSchemeIds(allIds);
    await apiRequest('/api/schemes/read-all', { method: 'POST' });
  };

  const handleSaveAiMessages = (msgs) => {
    setAiMessages(msgs);
    setStoredAiHistory(msgs);
  };

  const handleSignOut = () => {
    setAuthUser(null);
    setStoredAuth(null);
    setSubScreen(null);
    setViewMode('auth');
  };

  const handleSelectBottomTab = (tabId) => {
    setSubScreen(null);
    setActiveTab(tabId);
  };

  return (
    <div className="app-viewport">
      <div className="app-shell">
        {viewMode === 'auth' && <AuthScreen onAuthenticated={handleAuthenticated} />}

        {viewMode === 'registration' && (
          <RegistrationScreen
            initialData={patient}
            authUser={authUser}
            onBack={() => {
              if (patient) {
                setViewMode('main');
              } else {
                setViewMode('auth');
              }
            }}
            onComplete={handleCompleteRegistration}
          />
        )}

        {viewMode === 'main' && (
          <>
            {subScreen !== 'ai' && (
              <TopBar
                locationText={patient?.location || 'Chakpachuria, West Bengal'}
                unreadCount={unreadSchemeCount}
                onOpenNotifications={() => setSubScreen('notifications')}
                onOpenAi={() => setSubScreen('ai')}
                onOpenProfile={() => handleSelectBottomTab('profile')}
              />
            )}

            {subScreen === 'ai' && (
              <AIAssistantScreen
                patient={patient}
                hospitals={hospitals}
                messages={aiMessages}
                onSaveMessages={handleSaveAiMessages}
                onBack={() => setSubScreen(null)}
                onSelectHospital={handleSelectHospital}
                onBookHospital={handleStartBooking}
              />
            )}

            {subScreen === 'notifications' && (
              <NotificationsScreen
                schemes={schemes}
                hospitals={hospitals}
                readSchemeIds={readSchemeIds}
                onMarkRead={handleMarkSchemeRead}
                onMarkAllRead={handleMarkAllSchemesRead}
                onSelectHospital={handleSelectHospital}
                onBack={() => setSubScreen(null)}
              />
            )}

            {subScreen === 'hospital-detail' && (
              <HospitalDetailScreen
                hospital={selectedHospital}
                onBack={() => setSubScreen(null)}
                onBookAppointment={handleStartBooking}
              />
            )}

            {subScreen === 'booking' && (
              <BookingScreen
                hospital={selectedHospital}
                patient={patient}
                onBack={() => setSubScreen('hospital-detail')}
                onConfirmBooking={handleConfirmBooking}
                onGoToBookings={() => {
                  setSubScreen(null);
                  setActiveTab('bookings');
                }}
              />
            )}

            {!subScreen && activeTab === 'home' && (
              <HomeScreen
                patient={patient}
                hospitals={hospitals}
                bookings={bookings}
                unreadSchemeCount={unreadSchemeCount}
                onNavigateTab={handleSelectBottomTab}
                onSelectHospital={handleSelectHospital}
                onOpenAi={() => setSubScreen('ai')}
                onOpenSchemes={() => setSubScreen('notifications')}
              />
            )}

            {!subScreen && activeTab === 'hospitals' && (
              <HospitalsScreen
                hospitals={hospitals}
                patientLocation={patient?.location}
                onSelectHospital={handleSelectHospital}
              />
            )}

            {!subScreen && activeTab === 'bookings' && (
              <BookingsScreen
                bookings={bookings}
                dispatches={dispatches}
                onBrowseHospitals={() => handleSelectBottomTab('hospitals')}
              />
            )}

            {!subScreen && activeTab === 'profile' && (
              <ProfileScreen
                patient={patient}
                bookingsCount={bookings.length}
                dispatchesCount={dispatches.length}
                onEditRegistration={() => setViewMode('registration')}
                onSignOut={handleSignOut}
              />
            )}

            {subScreen !== 'ai' && (
              <BottomNav
                activeTab={subScreen ? (subScreen === 'hospital-detail' || subScreen === 'booking' ? 'hospitals' : activeTab) : activeTab}
                onSelectTab={handleSelectBottomTab}
                bookingCount={bookings.length}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
