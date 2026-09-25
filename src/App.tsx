import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { SweetsList } from './pages/SweetsList';
import { AddSweet } from './pages/AddSweet';
import { EditSweet } from './pages/EditSweet';
import { Favourites } from './pages/Favourites';

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/" replace /> : <Login />}
      />
      <Route
        path="/register"
        element={isAuthenticated ? <Navigate to="/" replace /> : <Register />}
      />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout>
              <SweetsList />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/favourites"
        element={
          <ProtectedRoute>
            <Layout>
              <Favourites />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/sweets/new"
        element={
          <ProtectedRoute requireAdmin>
            <Layout>
              <AddSweet />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/sweets/:id/edit"
        element={
          <ProtectedRoute requireAdmin>
            <Layout>
              <EditSweet />
            </Layout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;