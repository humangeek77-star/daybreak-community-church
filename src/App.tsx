import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { PlanVisitModal } from './components/PlanVisitModal';
import { HomePage } from './pages/HomePage';
import { WatchOnlinePage } from './pages/WatchOnlinePage';
import { DonationsPage } from './pages/DonationsPage';
import { MembersPage } from './pages/MembersPage';
import { MeetTheTeamPage } from './pages/MeetTheTeamPage';
import { EventsCalendarPage } from './pages/EventsCalendarPage';
import { PlanYourVisitPage } from './pages/PlanYourVisitPage';
import { BeliefsPage } from './pages/BeliefsPage';
import { PrayerPage } from './pages/PrayerPage';

export const App: React.FC = () => {
  const [visitModalOpen, setVisitModalOpen] = useState(false);

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={<HomePage onOpenVisitModal={() => setVisitModalOpen(true)} />}
          />
          <Route path="/visit" element={<PlanYourVisitPage />} />
          <Route path="/beliefs" element={<BeliefsPage />} />
          <Route path="/prayer" element={<PrayerPage />} />
          <Route path="/watch" element={<WatchOnlinePage />} />
          <Route path="/donations" element={<DonationsPage />} />
          <Route path="/members" element={<MembersPage />} />
          <Route path="/team" element={<MeetTheTeamPage />} />
          <Route path="/events" element={<EventsCalendarPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>

      <PlanVisitModal
        open={visitModalOpen}
        onClose={() => setVisitModalOpen(false)}
      />
    </BrowserRouter>
  );
};

export default App;
