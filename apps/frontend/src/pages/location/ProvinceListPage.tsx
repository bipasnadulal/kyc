import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { api, ApiError, type Province } from '../../lib/api';
import '../../assets/styles/LocationPages.css';

export function ProvinceListPage() {
    const { token } = useAuth();
    const navigate = useNavigate();

    const [provinces, setProvinces] = useState<Province[]>([]);
    const [search, setSearch] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    useEffect(() => {
        if (!token) return;

        api
            .getProvinces(token)
            .then(setProvinces)
            .catch((err) =>
                setError(
                    err instanceof ApiError
                        ? err.message
                        : 'Failed to load provinces',
                ),
            );
    }, [token]);

    const filteredProvinces = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) {
            return provinces.slice(0, 10);
        }

        return provinces
            .filter((province) =>
                province.name.toLowerCase().includes(query),
            )
            .slice(0, 10);
    }, [provinces, search]);

    async function handleDelete(province: Province) {
        if (!token) return;

        if (
            !confirm(
                `Delete province "${province.name}"? This cannot be undone.`,
            )
        ) {
            return;
        }

        setDeletingId(province.id);
        setError(null);

        try {
            await api.deleteProvince(province.id, token);

            setProvinces((current) =>
                current.filter((p) => p.id !== province.id),
            );
        } catch (err) {
            setError(
                err instanceof ApiError
                    ? err.message
                    : 'Failed to delete province',
            );
        } finally {
            setDeletingId(null);
        }
    }

    return (
        <div className="page">

            <div className="page-header">

                <h1>Provinces</h1>


                <div className="page-actions">
                    <Link
                        to="/location"
                        className="btn"
                    >
                        Back
                    </Link>

                    <Link
                        className="btn btn-primary"
                        to="/location/provinces/new"
                    >
                        + Add province
                    </Link>

                </div>
            </div>

            {error && (
                <p className="error-text" role="alert">
                    {error}
                </p>
            )}

            <div className="location-toolbar">
                <input
                    type="search"
                    placeholder="Search provinces..."
                    value={search}
                    onChange={(event) =>
                        setSearch(event.target.value)
                    }
                    className="location-search"
                />
            </div>

            <table className="location-table">
                <thead>
                    <tr>
                        <th>Province Number</th>
                        <th>Province Name</th>
                        <th></th>
                    </tr>
                </thead>

                <tbody>
                    {filteredProvinces.map((province) => (
                        <tr key={province.id}>
                            <td>{province.id}</td>

                            <td>{province.name}</td>

                            <td>
                                <div className="row-actions">

                                    {/* <button
                                        className="btn"
                                        onClick={() =>
                                            navigate(
                                                `/location/provinces/${province.id}`,
                                            )
                                        }
                                    >
                                        View
                                    </button> */}

                                    <button
                                        className="btn"
                                        onClick={() =>
                                            navigate(
                                                `/location/provinces/${province.id}/edit`,
                                            )
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-danger"
                                        disabled={
                                            deletingId === province.id
                                        }
                                        onClick={() =>
                                            handleDelete(province)
                                        }
                                    >
                                        {deletingId === province.id
                                            ? 'Deleting…'
                                            : 'Delete'}
                                    </button>

                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {filteredProvinces.length === 0 && (
                <p className="empty-text">
                    No provinces found.
                </p>
            )}

            <p className="location-results">
                {search
                    ? `Showing up to 10 matching provinces`
                    : `Showing ${Math.min(
                        provinces.length,
                        10,
                    )} of ${provinces.length} provinces`}
            </p>

        </div>
    );
}