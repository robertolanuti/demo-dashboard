import { Route, Routes } from 'react-router-dom';
import { AppLayout } from './layouts/AppLayout';
import { ProtectedRoute } from './layouts/ProtectedRoute';
import { DashboardPage } from './pages/DashboardPage';
import { EventsAlarmsPage } from './pages/EventsAlarmsPage';
import { LoginPage } from './pages/LoginPage';
import { ProviderSettingsPage } from './pages/ProviderSettingsPage';
import { VehicleDetailPage } from './pages/VehicleDetailPage';
import { VehiclesPage } from './pages/VehiclesPage';

function ProtectedApp({ children }: { children: JSX.Element }) {
  return (
    <ProtectedRoute>
      <AppLayout>{children}</AppLayout>
    </ProtectedRoute>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<ProtectedApp><DashboardPage /></ProtectedApp>} />
      <Route path="/vehicles" element={<ProtectedApp><VehiclesPage /></ProtectedApp>} />
      <Route path="/vehicles/:vehicleId" element={<ProtectedApp><VehicleDetailPage /></ProtectedApp>} />
      <Route path="/events" element={<ProtectedApp><EventsAlarmsPage /></ProtectedApp>} />
      <Route path="/settings" element={<ProtectedApp><ProviderSettingsPage /></ProtectedApp>} />
    </Routes>
  );
}
