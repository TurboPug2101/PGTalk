import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ForStartups from './pages/for-startups';
import EventDetails from './pages/event-details';
import HostASession from './pages/host-a-session';
import LandingPage from './pages/landing-page';
import ResidentDashboard from './pages/resident-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/for-startups" element={<ForStartups />} />
        <Route path="/event-details" element={<EventDetails />} />
        <Route path="/host-a-session" element={<HostASession />} />
        <Route path="/landing-page" element={<LandingPage />} />
        <Route path="/resident-dashboard" element={<ResidentDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
