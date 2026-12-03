import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { api, ApiError } from '../../lib/api';
import '../../assets/styles/LocationPages.css';

export function LocationPage() {
  const { token } = useAuth();

  const [provinceCount, setProvinceCount] = useState(0);
  const [districtCount, setDistrictCount] = useState(0);
  const [municipalityCount, setMunicipalityCount] = useState(0);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;

    Promise.all([
      api.getProvinces(token),
      api.getDistricts(token),
      api.getMunicipalities(token),
    ])
      .then(([provinces, districts, municipalities]) => {
        setProvinceCount(provinces.length);
        setDistrictCount(districts.length);
        setMunicipalityCount(municipalities.length);
      })
      .catch((err) => {
        setError(
          err instanceof ApiError
            ? err.message
            : 'Failed to load location data',
        );
      });
  }, [token]);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Location</h1>
          <p className="page-subtitle">
            Manage provinces, districts and municipalities.
          </p>
        </div>
      </div>

      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}

      <div className="location-cards">

        <Link
          to="/location/provinces"
          className="location-card"
        >
          <div className="location-card-content">
            <h2>Provinces</h2>

            <span className="location-card-count">
              {provinceCount}
            </span>

            <span className="location-card-link">
              View provinces →
            </span>
          </div>
        </Link>

        <Link
          to="/location/districts"
          className="location-card"
        >
          <div className="location-card-content">
            <h2>Districts</h2>

            <span className="location-card-count">
              {districtCount}
            </span>

            <span className="location-card-link">
              View districts →
            </span>
          </div>
        </Link>

        <Link
          to="/location/municipalities"
          className="location-card"
        >
          <div className="location-card-content">
            <h2>Municipalities</h2>

            <span className="location-card-count">
              {municipalityCount}
            </span>

            <span className="location-card-link">
              View municipalities →
            </span>
          </div>
        </Link>

      </div>
    </div>
  );
}