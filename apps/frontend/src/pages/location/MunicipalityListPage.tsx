import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { api, ApiError, type Municipality } from '../../lib/api';
import '../../assets/styles/LocationPages.css';

export function MunicipalityListPage() {
    const { token } = useAuth();
    const navigate = useNavigate();

    const [municipalities, setMunicipalities] = useState<Municipality[]>([]);
    const [search, setSearch] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const [currentPage, setCurrentPage] = useState(1);

    const itemsPerPage = 10;

    // Fetch municipalities
    useEffect(() => {
        if (!token) return;

        setLoading(true);
        setError(null);

        api
            .getMunicipalities(token)
            .then(setMunicipalities)
            .catch((err) => {
                setError(
                    err instanceof ApiError
                        ? err.message
                        : 'Failed to load municipalities',
                );
            })
            .finally(() => {
                setLoading(false);
            });
    }, [token]);

    // Filter municipalities based on search
    const filteredMunicipalities = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) {
            return municipalities;
        }

        return municipalities.filter((municipality) => {
            return (
                municipality.name.toLowerCase().includes(query) ||
                municipality.district.name.toLowerCase().includes(query) ||
                municipality.district.province.name.toLowerCase().includes(query) ||
                String(municipality.id).includes(query)
            );
        });
    }, [municipalities, search]);

    useEffect(() => {
        setCurrentPage(1);
    }, [search]);


    const totalPages = Math.ceil(
        filteredMunicipalities.length / itemsPerPage,
    );

    const startIndex = (currentPage - 1) * itemsPerPage;

    const paginatedMunicipalities = filteredMunicipalities.slice(
        startIndex,
        startIndex + itemsPerPage,
    );

    // Delete municipality
    const handleDelete = async (id: number) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this municipality?',
        );

        if (!confirmed || !token) {
            return;
        }

        try {
            setDeletingId(id);
            setError(null);

            await api.deleteMunicipality(id, token);

            setMunicipalities((current) =>
                current.filter((municipality) => municipality.id !== id),
            );

            // If deleting the last item on the current page,
            // move to the previous page.
            const remainingItems = filteredMunicipalities.length - 1;
            const newTotalPages = Math.ceil(
                remainingItems / itemsPerPage,
            );

            if (currentPage > newTotalPages && newTotalPages > 0) {
                setCurrentPage(newTotalPages);
            }
        } catch (err) {
            setError(
                err instanceof ApiError
                    ? err.message
                    : 'Failed to delete municipality',
            );
        } finally {
            setDeletingId(null);
        }
    };

    // Generate page numbers with ellipsis
    const getPageNumbers = () => {
        const pages: (number | string)[] = [];

        if (totalPages <= 7) {
            for (let page = 1; page <= totalPages; page++) {
                pages.push(page);
            }

            return pages;
        }

        pages.push(1);

        if (currentPage > 4) {
            pages.push('...');
        }

        const startPage = Math.max(2, currentPage - 1);
        const endPage = Math.min(totalPages - 1, currentPage + 1);

        for (let page = startPage; page <= endPage; page++) {
            pages.push(page);
        }

        if (currentPage < totalPages - 3) {
            pages.push('...');
        }

        pages.push(totalPages);

        return pages;
    };

    return (
        <div className="page">
            {/* Header */}
            <div className="page-header">
                <h1>Municipalities</h1>

                <div className="page-actions">
                    <Link to="/location" className="btn">
                        Back
                    </Link>

                    <button
                        className="btn btn-primary"
                        onClick={() => navigate('/locations/municipalities/new')}
                    >
                        Add Municipality
                    </button>
                </div>
            </div>

            {/* Error */}
            {error && <p className="error-text">{error}</p>}

            {/* Search */}
            <div className="location-toolbar">
                <input
                    type="text"
                    className="location-search"
                    placeholder="Search municipality, district, province or ID..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Loading */}
            {loading ? (
                <p className="empty-text">Loading municipalities...</p>
            ) : (
                <>
                    {/* Table */}
                    {paginatedMunicipalities.length > 0 ? (
                        <table className="location-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Municipality</th>
                                    <th>District</th>
                                    <th>Province</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {paginatedMunicipalities.map((municipality) => (
                                    <tr key={municipality.id}>
                                        <td>{municipality.id}</td>

                                        <td>{municipality.name}</td>

                                        <td>
                                            {municipality.district.name}
                                        </td>

                                        <td>
                                            {municipality.district.province.name}
                                        </td>

                                        <td>
                                            <div className="page-actions">
                                                <Link
                                                    to={`/locations/municipalities/${municipality.id}`}
                                                    className="btn"
                                                >
                                                    View
                                                </Link>

                                                <Link
                                                    to={`/locations/municipalities/${municipality.id}/edit`}
                                                    className="btn"
                                                >
                                                    Edit
                                                </Link>

                                                <button
                                                    className="btn btn-danger"
                                                    disabled={deletingId === municipality.id}
                                                    onClick={() =>
                                                        handleDelete(municipality.id)
                                                    }
                                                >
                                                    {deletingId === municipality.id
                                                        ? 'Deleting...'
                                                        : 'Delete'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <p className="empty-text">
                            {search
                                ? 'No municipalities found matching your search.'
                                : 'No municipalities found.'}
                        </p>
                    )}

                    {/* Result count */}
                    <p className="location-results">
                        Showing{' '}
                        {filteredMunicipalities.length === 0
                            ? 0
                            : startIndex + 1}
                        -
                        {Math.min(
                            startIndex + itemsPerPage,
                            filteredMunicipalities.length,
                        )}{' '}
                        of {filteredMunicipalities.length} municipalities
                    </p>

                    {/* Pagination */}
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

                            {getPageNumbers().map((page, index) =>
                                page === '...' ? (
                                    <span
                                        key={`ellipsis-${index}`}
                                        className="pagination-ellipsis"
                                    >
                                        ...
                                    </span>
                                ) : (
                                    <button
                                        key={page}
                                        className={`btn ${currentPage === page
                                            ? 'btn-primary'
                                            : ''
                                            }`}
                                        onClick={() =>
                                            setCurrentPage(page)
                                        }
                                    >
                                        {page}
                                    </button>
                                ),
                            )}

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
                </>
            )}
        </div>
    );
}