import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import {
    api,
    ApiError,
    type District,
    type Municipality,
} from '../../lib/api';
import '../../assets/styles/LocationPages.css';

export function MunicipalityFormPage() {
    const { token } = useAuth();
    const navigate = useNavigate();
    const { id } = useParams();

    const isEditMode = Boolean(id);

    const [municipalities, setMunicipalities] = useState<Municipality[]>(
        [],
    );
    const [districts, setDistricts] = useState<District[]>([]);

    const [municipalityId, setMunicipalityId] = useState('');
    const [name, setName] = useState('');
    const [districtId, setDistrictId] = useState('');

    const [loading, setLoading] = useState(isEditMode);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    /*
     * Load municipalities and districts.
     *
     * We need:
     * - municipalities to check duplicate municipality IDs
     * - districts for the district dropdown
     * - current municipality information when editing
     */
    useEffect(() => {
        if (!token) return;

        Promise.all([
            api.getMunicipalities(token),
            api.getDistricts(token),
        ])
            .then(([municipalityData, districtData]) => {
                setMunicipalities(municipalityData);
                setDistricts(districtData);

                if (id) {
                    const municipality = municipalityData.find(
                        (item) => item.id === Number(id),
                    );

                    if (!municipality) {
                        setError('Municipality not found.');
                        return;
                    }

                    setMunicipalityId(String(municipality.id));
                    setName(municipality.name);
                    setDistrictId(String(municipality.district.id));
                }
            })
            .catch((err) => {
                setError(
                    err instanceof ApiError
                        ? err.message
                        : 'Failed to load municipality data',
                );
            })
            .finally(() => {
                setLoading(false);
            });
    }, [token, id]);

    async function handleSubmit(
        event: React.FormEvent<HTMLFormElement>,
    ) {
        event.preventDefault();

        if (!token) return;

        setError(null);

        const newMunicipalityId = Number(municipalityId);
        const newDistrictId = Number(districtId);
        const trimmedName = name.trim();

        /*
         * Basic validation
         */
        if (!municipalityId || !trimmedName || !districtId) {
            setError(
                'Municipality number, municipality name and district are required.',
            );
            return;
        }

        /*
         * Municipality ID must be a positive whole number.
         */
        if (
            !Number.isInteger(newMunicipalityId) ||
            newMunicipalityId <= 0
        ) {
            setError(
                'Municipality number must be a positive whole number.',
            );
            return;
        }

        /*
         * Check duplicate Municipality ID.
         *
         * While editing, the current municipality is allowed
         * to keep its own ID.
         */
        const existingMunicipality = municipalities.find(
            (municipality) =>
                municipality.id === newMunicipalityId &&
                municipality.id !== Number(id),
        );

        if (existingMunicipality) {
            setError('Municipality ID already exists.');
            return;
        }

        /*
         * Make sure the selected district exists.
         */
        const selectedDistrict = districts.find(
            (district) => district.id === newDistrictId,
        );

        if (!selectedDistrict) {
            setError('Selected district does not exist.');
            return;
        }

        setSaving(true);

        try {
            if (isEditMode) {
                await api.updateMunicipality(
                    Number(id),
                    {
                        id: newMunicipalityId,
                        name: trimmedName,
                        district_id: newDistrictId,
                    },
                    token,
                );
            } else {
                await api.createMunicipality(
                    {
                        id: newMunicipalityId,
                        name: trimmedName,
                        district_id: newDistrictId,
                    },
                    token,
                );
            }

            navigate('/location/municipalities');
        } catch (err) {
            setError(
                err instanceof ApiError
                    ? err.message
                    : 'Failed to save municipality',
            );
        } finally {
            setSaving(false);
        }
    }

    /*
     * Loading state
     */
    if (loading) {
        return (
            <div className="page">
                <div className="page-header">
                    <div>
                        <Link
                            to="/location/municipalities"
                            className="back-link"
                        >
                            ← Municipalities
                        </Link>

                        <h1>Loading Municipality...</h1>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="page">
            <div className="page-header">
                <div>
                    <Link
                        to="/location/municipalities"
                        className="back-link"
                    >
                        ← Municipalities
                    </Link>

                    <h1>
                        {isEditMode
                            ? 'Edit Municipality'
                            : 'Add Municipality'}
                    </h1>

                    <p className="page-subtitle">
                        {isEditMode
                            ? 'Update the municipality information.'
                            : 'Add a new municipality.'}
                    </p>
                </div>
            </div>

            {error && (
                <p className="error-text" role="alert">
                    {error}
                </p>
            )}

            <form
                className="location-form"
                onSubmit={handleSubmit}
            >
                {/* Municipality ID */}
                <div className="form-group">
                    <label htmlFor="municipality-id">
                        Municipality Number
                    </label>

                    <input
                        id="municipality-id"
                        type="number"
                        min="1"
                        value={municipalityId}
                        onChange={(event) =>
                            setMunicipalityId(event.target.value)
                        }
                        placeholder="Enter municipality number"
                    />
                </div>

                {/* Municipality Name */}
                <div className="form-group">
                    <label htmlFor="municipality-name">
                        Municipality Name
                    </label>

                    <input
                        id="municipality-name"
                        type="text"
                        value={name}
                        onChange={(event) =>
                            setName(event.target.value)
                        }
                        placeholder="Enter municipality name"
                    />
                </div>

                {/* District */}
                <div className="form-group">
                    <label htmlFor="municipality-district">
                        District
                    </label>

                    <select
                        id="municipality-district"
                        value={districtId}
                        onChange={(event) =>
                            setDistrictId(event.target.value)
                        }
                    >
                        <option value="">
                            Select district
                        </option>

                        {districts.map((district) => (
                            <option
                                key={district.id}
                                value={district.id}
                            >
                                {district.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Buttons */}
                <div className="form-actions">
                    <Link
                        to="/location/municipalities"
                        className="btn"
                    >
                        Cancel
                    </Link>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={saving}
                    >
                        {saving
                            ? 'Saving…'
                            : isEditMode
                                ? 'Save changes'
                                : 'Add municipality'}
                    </button>
                </div>
            </form>
        </div>
    );
}