import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import {
    api,
    ApiError,
    type Province,
} from '../../lib/api';
import '../../assets/styles/LocationPages.css';

export function ProvinceFormPage() {
    const { token } = useAuth();
    const navigate = useNavigate();
    const { id } = useParams();

    const isEditMode = Boolean(id);

    const [provinces, setProvinces] = useState<Province[]>([]);

    const [provinceId, setProvinceId] = useState('');
    const [name, setName] = useState('');

    const [loading, setLoading] = useState(isEditMode);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    /*
     * Load provinces.
     *
     * We need the list not only to load the province
     * being edited, but also to check whether a new
     * province ID already exists.
     */
    useEffect(() => {
        if (!token) return;

        api
            .getProvinces(token)
            .then((data) => {
                setProvinces(data);

                // If editing, find the province by URL ID
                if (id) {
                    const province = data.find(
                        (item) => item.id === Number(id),
                    );

                    if (!province) {
                        setError('Province not found.');
                        return;
                    }

                    setProvinceId(String(province.id));
                    setName(province.name);
                }
            })
            .catch((err) => {
                setError(
                    err instanceof ApiError
                        ? err.message
                        : 'Failed to load provinces',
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

        const trimmedName = name.trim();
        const newId = Number(provinceId);

        // Basic validation
        if (!provinceId || !trimmedName) {
            setError(
                'Province number and province name are required.',
            );
            return;
        }

        // Make sure ID is a valid number
        if (!Number.isInteger(newId) || newId <= 0) {
            setError(
                'Province number must be a positive whole number.',
            );
            return;
        }

        /*
         * Check whether another province already uses this ID.
         *
         * When editing:
         * - current province ID can remain the same
         * - another province cannot have the same ID
         */
        const existingProvince = provinces.find(
            (province) =>
                province.id === newId &&
                province.id !== Number(id),
        );

        if (existingProvince) {
            setError('Province ID already exists.');
            return;
        }

        setSaving(true);

        try {
            if (isEditMode) {
                /*
                 * Editing an existing province.
                 *
                 * The URL ID identifies the current province.
                 * The payload contains the new ID and name.
                 */
                await api.updateProvince(
                    Number(id),
                    {
                        id: newId,
                        name: trimmedName,
                    },
                    token,
                );
            } else {
                /*
                 * Creating a new province.
                 */
                await api.createProvince(
                    {
                        id: newId,
                        name: trimmedName,
                    },
                    token,
                );
            }

            // Go back to province list after successful save
            navigate('/location/provinces');
        } catch (err) {
            setError(
                err instanceof ApiError
                    ? err.message
                    : 'Failed to save province',
            );
        } finally {
            setSaving(false);
        }
    }

    /*
     * Loading state when editing.
     */
    if (loading) {
        return (
            <div className="page">
                <div className="page-header">
                    <div>
                        <Link
                            to="/location/provinces"
                            className="back-link"
                        >
                            ← Provinces
                        </Link>

                        <h1>Loading Province...</h1>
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
                        to="/location/provinces"
                        className="back-link"
                    >
                        ← Provinces
                    </Link>

                    <h1>
                        {isEditMode ? 'Edit Province' : 'Add Province'}
                    </h1>

                    <p className="page-subtitle">
                        {isEditMode
                            ? 'Update the province information.'
                            : 'Add a new province.'}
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
                {/* Province ID */}
                <div className="form-group">
                    <label htmlFor="province-id">
                        Province Number
                    </label>

                    <input
                        id="province-id"
                        type="number"
                        min="1"
                        value={provinceId}
                        onChange={(event) =>
                            setProvinceId(event.target.value)
                        }
                        placeholder="Enter province number"
                    />
                </div>

                {/* Province Name */}
                <div className="form-group">
                    <label htmlFor="province-name">
                        Province Name
                    </label>

                    <input
                        id="province-name"
                        type="text"
                        value={name}
                        onChange={(event) =>
                            setName(event.target.value)
                        }
                        placeholder="Enter province name"
                    />
                </div>

                {/* Buttons */}
                <div className="form-actions">
                    <Link
                        to="/location/provinces"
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
                                : 'Add province'}
                    </button>
                </div>
            </form>
        </div>
    );
}