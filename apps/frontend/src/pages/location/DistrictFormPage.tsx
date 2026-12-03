import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import {
    api,
    ApiError,
    type District,
    type Province,
} from '../../lib/api';
import '../../assets/styles/LocationPages.css';

export function DistrictFormPage() {
    const { token } = useAuth();
    const navigate = useNavigate();
    const { id } = useParams();

    const isEditMode = Boolean(id);

    const [districts, setDistricts] = useState<District[]>([]);
    const [provinces, setProvinces] = useState<Province[]>([]);

    const [districtId, setDistrictId] = useState('');
    const [name, setName] = useState('');
    const [provinceId, setProvinceId] = useState('');

    const [loading, setLoading] = useState(isEditMode);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    /*
     * Load districts and provinces.
     *
     * We need:
     * - districts to check duplicate district IDs
     * - provinces to populate the province dropdown
     * - current district information when editing
     */
    useEffect(() => {
        if (!token) return;

        Promise.all([
            api.getDistricts(token),
            api.getProvinces(token),
        ])
            .then(([districtData, provinceData]) => {
                setDistricts(districtData);
                setProvinces(provinceData);

                if (id) {
                    const district = districtData.find(
                        (item) => item.id === Number(id),
                    );

                    if (!district) {
                        setError('District not found.');
                        return;
                    }

                    setDistrictId(String(district.id));
                    setName(district.name);
                    setProvinceId(String(district.province.id));
                }
            })
            .catch((err) => {
                setError(
                    err instanceof ApiError
                        ? err.message
                        : 'Failed to load district data',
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

        const newDistrictId = Number(districtId);
        const newProvinceId = Number(provinceId);
        const trimmedName = name.trim();

        /*
         * Basic validation
         */
        if (!districtId || !trimmedName || !provinceId) {
            setError(
                'District number, district name and province are required.',
            );
            return;
        }

        /*
         * District ID must be a positive whole number.
         */
        if (
            !Number.isInteger(newDistrictId) ||
            newDistrictId <= 0
        ) {
            setError(
                'District number must be a positive whole number.',
            );
            return;
        }

        /*
         * Check whether another district already has this ID.
         *
         * While editing, the current district is allowed
         * to keep its own ID.
         */
        const existingDistrict = districts.find(
            (district) =>
                district.id === newDistrictId &&
                district.id !== Number(id),
        );

        if (existingDistrict) {
            setError('District ID already exists.');
            return;
        }

        /*
         * Make sure the selected province exists.
         */
        const selectedProvince = provinces.find(
            (province) => province.id === newProvinceId,
        );

        if (!selectedProvince) {
            setError('Selected province does not exist.');
            return;
        }

        setSaving(true);

        try {
            if (isEditMode) {
                await api.updateDistrict(
                    Number(id),
                    {
                        id: newDistrictId,
                        name: trimmedName,
                        province_id: newProvinceId,
                    },
                    token,
                );
            } else {
                await api.createDistrict(
                    {
                        id: newDistrictId,
                        name: trimmedName,
                        province_id: newProvinceId,
                    },
                    token,
                );
            }

            navigate('/location/districts');
        } catch (err) {
            setError(
                err instanceof ApiError
                    ? err.message
                    : 'Failed to save district',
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
                            to="/location/districts"
                            className="back-link"
                        >
                            ← Districts
                        </Link>

                        <h1>Loading District...</h1>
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
                        to="/location/districts"
                        className="back-link"
                    >
                        ← Districts
                    </Link>

                    <h1>
                        {isEditMode ? 'Edit District' : 'Add District'}
                    </h1>

                    <p className="page-subtitle">
                        {isEditMode
                            ? 'Update the district information.'
                            : 'Add a new district.'}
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
                {/* District ID */}
                <div className="form-group">
                    <label htmlFor="district-id">
                        District Number
                    </label>

                    <input
                        id="district-id"
                        type="number"
                        min="1"
                        value={districtId}
                        onChange={(event) =>
                            setDistrictId(event.target.value)
                        }
                        placeholder="Enter district number"
                    />
                </div>

                {/* District Name */}
                <div className="form-group">
                    <label htmlFor="district-name">
                        District Name
                    </label>

                    <input
                        id="district-name"
                        type="text"
                        value={name}
                        onChange={(event) =>
                            setName(event.target.value)
                        }
                        placeholder="Enter district name"
                    />
                </div>

                {/* Province */}
                <div className="form-group">
                    <label htmlFor="district-province">
                        Province
                    </label>

                    <select
                        id="district-province"
                        value={provinceId}
                        onChange={(event) =>
                            setProvinceId(event.target.value)
                        }
                    >
                        <option value="">
                            Select province
                        </option>

                        {provinces.map((province) => (
                            <option
                                key={province.id}
                                value={province.id}
                            >
                                {province.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Buttons */}
                <div className="form-actions">
                    <Link
                        to="/location/districts"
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
                                : 'Add district'}
                    </button>
                </div>
            </form>
        </div>
    );
}