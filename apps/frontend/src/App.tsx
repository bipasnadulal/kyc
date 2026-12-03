import { Link, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import './assets/styles/App.css';
import { AuthProvider, useAuth } from './auth/AuthContext';
import { RequireAuth } from './auth/RequireAuth';

import { ChangePasswordPage } from './pages/auth/ChangePasswordPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';

import { UserDetailsPage } from './pages/user/UserDetailsPage';
import { UserFormPage } from './pages/user/UserFormPage';
import { UsersListPage } from './pages/user/UsersListPage';

import HomePage from './pages/home/HomePage';

import { KycDetailsPage } from './pages/kyc/KycDetailPage';
import { KycListPage } from './pages/kyc/KycListPage';
import { KycFormPage } from './pages/kyc/KycFormPage';

import { ProfilePage } from './pages/profile/ProfilePage';

import { LocationPage } from './pages/location/LocationPage';
import { ProvinceListPage } from './pages/location/ProvinceListPage';
import { ProvinceFormPage } from './pages/location/ProvinceFormPage';
import { DistrictListPage } from './pages/location/DistrictListPage';
import { DistrictFormPage } from './pages/location/DistrictFormPage';
import { MunicipalityListPage } from './pages/location/MunicipalityListPage';
import { MunicipalityFormPage } from './pages/location/MunicipalityFormPage';


function AppLayout() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="app-shell">

      <header className="app-header">
        <nav className="navbar">

          {/* Logo */}
          <Link to="/" className="app-logo">
            KYC
          </Link>

          {/* Main navigation */}
          <div className="nav-links">

            <Link to="/users" className="nav-link">
              Users
            </Link>

            <Link to="/kyc" className="nav-link">
              KYC
            </Link>

            <Link to="/location" className="nav-link">
              Location
            </Link>

            {/* Authentication section */}
            <div className="auth-links">

              {isAuthenticated ? (
                <Link to="/profile" className="nav-link profile-link">
                  Profile
                </Link>
              ) : (
                <>

                  <Link to="/login" className="login-button">
                    Login
                  </Link>
                </>
              )}

            </div>

          </div>

        </nav>
      </header>

      <Outlet />

    </div>
  );
}


function App() {
  return (
    <AuthProvider>

      <Routes>

        <Route element={<AppLayout />}>

          {/* PUBLIC ROUTES */}

          <Route path="/" element={<HomePage />} />

          <Route path="/login" element={<LoginPage />} />

          <Route path="/register" element={<RegisterPage />} />


          {/* PROTECTED ROUTES */}

          <Route
            element={
              <RequireAuth>
                <Outlet />
              </RequireAuth>
            }
          >

            {/* Users */}
            <Route path="/users" element={<UsersListPage />} />

            <Route
              path="/users/new"
              element={<UserFormPage />}
            />

            <Route
              path="/users/:id"
              element={<UserDetailsPage />}
            />

            <Route
              path="/users/:id/edit"
              element={<UserFormPage />}
            />


            {/* KYC */}
            <Route
              path="/kyc"
              element={<KycListPage />}
            />

            <Route
              path="/kyc/new"
              element={<KycFormPage />}
            />

            <Route
              path="/kyc/:id"
              element={<KycDetailsPage />}
            />

            <Route
              path="/kyc/:id/edit"
              element={<KycFormPage />}
            />


            {/* Profile */}
            <Route
              path="/profile"
              element={<ProfilePage />}
            />


            {/* Change password */}
            <Route
              path="/change-password"
              element={<ChangePasswordPage />}
            />


            {/* Location */}
            <Route
              path="/location"
              element={<LocationPage />}
            />

            {/* Provinces */}
            <Route
              path="/location/provinces"
              element={<ProvinceListPage />}
            />

            <Route
              path="/location/provinces/new"
              element={<ProvinceFormPage />}
            />

            <Route
              path="/location/provinces/:id/edit"
              element={<ProvinceFormPage />}
            />


            {/* Districts */}
            <Route
              path="/location/districts"
              element={<DistrictListPage />}
            />

            <Route
              path="/location/districts/new"
              element={<DistrictFormPage />}
            />

            <Route
              path="/location/districts/:id/edit"
              element={<DistrictFormPage />}
            />


            {/* Municipalities */}
            <Route
              path="/location/municipalities"
              element={<MunicipalityListPage />}
            />

            <Route
              path="/location/municipalities/new"
              element={<MunicipalityFormPage />}
            />

            <Route
              path="/location/municipalities/:id/edit"
              element={<MunicipalityFormPage />}
            />

          </Route>

        </Route>


        {/* Unknown URL */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </AuthProvider>
  );
}

export default App;