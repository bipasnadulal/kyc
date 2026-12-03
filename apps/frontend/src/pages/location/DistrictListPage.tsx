import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import {
    api,
    ApiError,
    type District,
} from '../../lib/api';
import '../../assets/styles/LocationPages.css';

export function DistrictListPage() {
    const { token } = useAuth();
    const navigate = useNavigate();

    const [districts, setDistricts] = useState<District[]>([]);
    const [search, setSearch] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(
        null,
    );

    const [currentPage, setCurrentPage] = useState(1);

    const itemsPerPage = 10;

    useEffect(() => {
        if (!token) return;

        api
            .getDistricts(token)
            .then(setDistricts)
            .catch((err) =>
                setError(
                    err instanceof ApiError
                        ? err.message
                        : 'Failed to load districts',
                ),
            );
    }, [token]);

    const filteredDistricts = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) {
            return districts;
        }

        return districts.filter((district) => {
            return (
                district.name.toLowerCase().includes(query) ||
                district.province.name.toLowerCase().includes(query) ||
                String(district.id).includes(query)
            );
        });
    }, [districts, search]);

    const totalPages = Math.ceil(
        filteredDistricts.length / itemsPerPage,
    );

    const startIndex = (currentPage - 1) * itemsPerPage;

    const paginatedDistricts = filteredDistricts.slice(
        startIndex,
        startIndex + itemsPerPage,
    );

    async function handleDelete(district: District) {
        if (!token) return;

        if (
            !confirm(
                `Delete district "${district.name}"? This cannot be undone.`,
            )
        ) {
            return;
        }

        setDeletingId(district.id);
        setError(null);

        try {
            await api.deleteDistrict(district.id, token);

            setDistricts((current) =>
                current.filter(
                    (item) => item.id !== district.id,
                ),
            );
        } catch (err) {
            setError(
                err instanceof ApiError
                    ? err.message
                    : 'Failed to delete district',
            );
        } finally {
            setDeletingId(null);
        }
    }

    return (
        <div className="page">
            <div className="page-header">
                <h1>Districts</h1>

                <div className="page-actions">
                    <Link
                        to="/location"
                        className="btn"
                    >
                        Back
                    </Link>

                    <Link
                        className="btn btn-primary"
                        to="/location/districts/new"
                    >
                        + Add district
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
                    placeholder="Search districts..."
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
                        <th>District Number</th>
                        <th>District Name</th>
                        <th>Province</th>
                        <th></th>
                    </tr>
                </thead>

                <tbody>
                    {paginatedDistricts.map((district) => (
                        <tr key={district.id}>
                            <td>{district.id}</td>

                            <td>{district.name}</td>

                            <td>{district.province.name}</td>

                            <td>
                                <div className="row-actions">
                                    <button
                                        className="btn"
                                        onClick={() =>
                                            navigate(
                                                `/location/districts/${district.id}`,
                                            )
                                        }
                                    >
                                        View
                                    </button>

                                    <button
                                        className="btn"
                                        onClick={() =>
                                            navigate(
                                                `/location/districts/${district.id}/edit`,
                                            )
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-danger"
                                        disabled={
                                            deletingId === district.id
                                        }
                                        onClick={() =>
                                            handleDelete(district)
                                        }
                                    >
                                        {deletingId === district.id
                                            ? 'Deleting…'
                                            : 'Delete'}
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <p className="location-results">
                Showing{' '}
                {filteredDistricts.length === 0
                    ? 0
                    : startIndex + 1}
                -
                {Math.min(
                    startIndex + itemsPerPage,
                    filteredDistricts.length,
                )}{' '}
                of {filteredDistricts.length} districts
            </p>

            {totalPages > 1 && (
                <div className="pagination">
                    <button
                        className="btn"
                        disabled={currentPage === 1}
                        onClick={() =>
                            setCurrentPage((page) => page - 1)
                        }
                    >
                        Previous
                    </button>

                    {Array.from(
                        { length: totalPages },
                        (_, index) => index + 1,
                    ).map((page) => (
                        <button
                            key={page}
                            className={`btn ${currentPage === page
                                ? 'btn-primary'
                                : ''
                                }`}
                            onClick={() => setCurrentPage(page)}
                        >
                            {page}
                        </button>
                    ))}

                    <button
                        className="btn"
                        disabled={currentPage === totalPages}
                        onClick={() =>
                            setCurrentPage((page) => page + 1)
                        }
                    >
                        Next
                    </button>
                </div>
            )}

            {filteredDistricts.length === 0 && (
                <p className="empty-text">
                    No districts found.
                </p>
            )}


        </div>
    );
}