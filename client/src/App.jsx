import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuthContext } from './context/AuthContext';
import { LoginPage } from './pages/Login';
import { DashboardPage } from './pages/Dashboard';
import { ContactsPage } from './pages/Contacts';
import { MessagingPage } from './pages/Messaging';
import { PdfBlastPage } from './pages/PdfBlast';
import { LogsPage } from './pages/Logs';
import { FollowUpsPage } from './pages/FollowUps';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuthContext();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const App = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route
      path="/"
      element={
        <ProtectedRoute>
          <DashboardPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/contacts"
      element={
        <ProtectedRoute>
          <ContactsPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/messaging"
      element={
        <ProtectedRoute>
          <MessagingPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/pdf"
      element={
        <ProtectedRoute>
          <PdfBlastPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/logs"
      element={
        <ProtectedRoute>
          <LogsPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/follow-ups"
      element={
        <ProtectedRoute>
          <FollowUpsPage />
        </ProtectedRoute>
      }
    />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default App;
