// import { useEffect, useRef, useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../../auth/AuthContext';
// import {
//   api,
//   ApiError,
//   type Kyc,
// } from '../../lib/api';
// import '../../assets/styles/UsersPages.css';

// export function KycListPage() {
//   const { token } = useAuth();
//   const navigate = useNavigate();

//   const [records, setRecords] = useState<Kyc[]>([]);
//   const [error, setError] = useState<string | null>(null);
//   const [deletingId, setDeletingId] =
//     useState<string | null>(null);

//   const [currentPage, setCurrentPage] = useState(1);

//   const itemsPerPage = 50;

//   const fileInputRef =
//     useRef<HTMLInputElement | null>(null);

//   const [importing, setImporting] = useState(false);
//   const [importMessage, setImportMessage] =
//     useState<string | null>(null);

//   function loadKycRecords() {
//     if (!token) return;

//     api
//       .getKycRecords(token)
//       .then(setRecords)
//       .catch((err) =>
//         setError(
//           err instanceof ApiError
//             ? err.message
//             : 'Failed to load KYC records',
//         ),
//       );
//   }

//   useEffect(loadKycRecords, [token]);

//   const totalPages = Math.ceil(
//     records.length / itemsPerPage,
//   );

//   const startIndex =
//     (currentPage - 1) * itemsPerPage;

//   const paginatedRecords = records.slice(
//     startIndex,
//     startIndex + itemsPerPage,
//   );

//   async function handleDelete(record: Kyc) {
//     if (!token) return;

//     if (
//       !confirm(
//         `Delete KYC record "${record.fullName}"? This cannot be undone.`,
//       )
//     ) {
//       return;
//     }

//     setDeletingId(record.id);
//     setError(null);

//     try {
//       await api.deleteKycRecord(record.id, token);

//       await loadKycRecords();
//     } catch (err) {
//       setError(
//         err instanceof ApiError
//           ? err.message
//           : 'Failed to delete KYC record',
//       );
//     } finally {
//       setDeletingId(null);
//     }
//   }

//   async function handleImportCsv(
//     event: React.ChangeEvent<HTMLInputElement>,
//   ) {
//     const file = event.target.files?.[0];

//     if (!file || !token) {
//       return;
//     }

//     setError(null);
//     setImportMessage(null);

//     if (
//       !file.name
//         .toLowerCase()
//         .endsWith('.csv')
//     ) {
//       setError('Please select a CSV file.');
//       event.target.value = '';
//       return;
//     }

//     setImporting(true);

//     try {
//       const result =
//         await api.importKycCsv(
//           file,
//           token,
//         );

//       setImportMessage(
//         `${result.message}. ${result.totalRows} KYC record(s) imported.`,
//       );

//       setCurrentPage(1);

//       await loadKycRecords();
//     } catch (err) {
//       setError(
//         err instanceof ApiError
//           ? err.message
//           : 'Failed to import KYC CSV',
//       );
//     } finally {
//       setImporting(false);

//       event.target.value = '';
//     }
//   }

//   return (
//     <div className="page">
//       <div className="page-header">
//         <h1>KYC Records</h1>

//         <div className="page-actions">
//           <input
//             ref={fileInputRef}
//             type="file"
//             accept=".csv,text/csv"
//             style={{ display: 'none' }}
//             onChange={handleImportCsv}
//           />

//           <button
//             className="btn"
//             type="button"
//             disabled={importing}
//             onClick={() =>
//               fileInputRef.current?.click()
//             }
//           >
//             {importing
//               ? 'Importing…'
//               : 'Import KYC'}
//           </button>

//           <Link
//             className="btn btn-primary"
//             to="/kyc/new"
//           >
//             + Add KYC
//           </Link>
//         </div>
//       </div>

//       {error && (
//         <p
//           className="error-text"
//           role="alert"
//         >
//           {error}
//         </p>
//       )}

//       {importMessage && (
//         <p role="status">
//           {importMessage}
//         </p>
//       )}

//       <table className="users-table">
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Citizenship</th>
//             <th>Phone</th>
//             <th>Gender</th>
//             <th></th>
//           </tr>
//         </thead>

//         <tbody>
//           {paginatedRecords.map(
//             (record) => (
//               <tr key={record.id}>
//                 <td>
//                   {record.fullName}
//                 </td>

//                 <td>
//                   {record.citizenshipNumber}
//                 </td>

//                 <td>
//                   {record.phoneNumber}
//                 </td>

//                 <td>
//                   {record.gender}
//                 </td>

//                 <td>
//                   <div className="row-actions">
//                     <button
//                       className="btn"
//                       onClick={() =>
//                         navigate(
//                           `/kyc/${record.id}`,
//                         )
//                       }
//                     >
//                       View
//                     </button>

//                     <button
//                       className="btn"
//                       onClick={() =>
//                         navigate(
//                           `/kyc/${record.id}/edit`,
//                         )
//                       }
//                     >
//                       Edit
//                     </button>

//                     <button
//                       className="btn btn-danger"
//                       disabled={
//                         deletingId ===
//                         record.id
//                       }
//                       onClick={() =>
//                         handleDelete(record)
//                       }
//                     >
//                       {deletingId ===
//                         record.id
//                         ? 'Deleting…'
//                         : 'Delete'}
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ),
//           )}
//         </tbody>
//       </table>

//       <p className="location-results">
//         Showing{' '}
//         {records.length === 0
//           ? 0
//           : startIndex + 1}
//         -
//         {Math.min(
//           startIndex + itemsPerPage,
//           records.length,
//         )}{' '}
//         of {records.length} KYC records
//       </p>

//       {totalPages > 1 && (
//         <div className="pagination">
//           <button
//             className="btn"
//             disabled={currentPage === 1}
//             onClick={() =>
//               setCurrentPage(
//                 (page) => page - 1,
//               )
//             }
//           >
//             Previous
//           </button>

//           {Array.from(
//             { length: totalPages },
//             (_, index) => index + 1,
//           ).map((page) => (
//             <button
//               key={page}
//               className={`btn ${currentPage === page
//                   ? 'btn-primary'
//                   : ''
//                 }`}
//               onClick={() =>
//                 setCurrentPage(page)
//               }
//             >
//               {page}
//             </button>
//           ))}

//           <button
//             className="btn"
//             disabled={
//               currentPage === totalPages
//             }
//             onClick={() =>
//               setCurrentPage(
//                 (page) => page + 1,
//               )
//             }
//           >
//             Next
//           </button>
//         </div>
//       )}

//       {records.length === 0 && (
//         <p className="empty-text">
//           No KYC records found.
//         </p>
//       )}
//     </div>
//   );
// }


import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import {
  api,
  ApiError,
  type Kyc,
} from '../../lib/api';
import '../../assets/styles/UsersPages.css';

export function KycListPage() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [records, setRecords] = useState<Kyc[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] =
    useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);

  // Number of KYC records displayed on each page
  const itemsPerPage = 10;

  const fileInputRef =
    useRef<HTMLInputElement | null>(null);

  const [importing, setImporting] = useState(false);
  const [importMessage, setImportMessage] =
    useState<string | null>(null);

  function loadKycRecords() {
    if (!token) return;

    api
      .getKycRecords(token)
      .then((data) => {
        setRecords(data);

        // Make sure we are not stuck on an invalid page
        setCurrentPage(1);
      })
      .catch((err) =>
        setError(
          err instanceof ApiError
            ? err.message
            : 'Failed to load KYC records',
        ),
      );
  }

  useEffect(loadKycRecords, [token]);

  // -----------------------------
  // Pagination
  // -----------------------------

  const totalPages = Math.ceil(
    records.length / itemsPerPage,
  );

  const startIndex =
    (currentPage - 1) * itemsPerPage;

  const paginatedRecords = records.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  // -----------------------------
  // Delete KYC
  // -----------------------------

  async function handleDelete(record: Kyc) {
    if (!token) return;

    if (
      !confirm(
        `Delete KYC record "${record.fullName}"? This cannot be undone.`,
      )
    ) {
      return;
    }

    setDeletingId(record.id);
    setError(null);

    try {
      await api.deleteKycRecord(record.id, token);

      await loadKycRecords();
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : 'Failed to delete KYC record',
      );
    } finally {
      setDeletingId(null);
    }
  }

  // -----------------------------
  // Import CSV
  // -----------------------------

  async function handleImportCsv(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const file = event.target.files?.[0];

    if (!file || !token) {
      return;
    }

    setError(null);
    setImportMessage(null);

    if (
      !file.name
        .toLowerCase()
        .endsWith('.csv')
    ) {
      setError('Please select a CSV file.');
      event.target.value = '';
      return;
    }

    setImporting(true);

    try {
      const result =
        await api.importKycCsv(
          file,
          token,
        );

      setImportMessage(
        `${result.message}. ${result.totalRows} KYC record(s) imported.`,
      );

      setCurrentPage(1);

      await loadKycRecords();
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : 'Failed to import KYC CSV',
      );
    } finally {
      setImporting(false);

      event.target.value = '';
    }
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>KYC Records</h1>

        <div className="page-actions">
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,text/csv"
            style={{ display: 'none' }}
            onChange={handleImportCsv}
          />

          <button
            className="btn"
            type="button"
            disabled={importing}
            onClick={() =>
              fileInputRef.current?.click()
            }
          >
            {importing
              ? 'Importing…'
              : 'Import KYC'}
          </button>

          <Link
            className="btn btn-primary"
            to="/kyc/new"
          >
            + Add KYC
          </Link>
        </div>
      </div>

      {error && (
        <p
          className="error-text"
          role="alert"
        >
          {error}
        </p>
      )}

      {importMessage && (
        <p role="status">
          {importMessage}
        </p>
      )}

      <table className="users-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Citizenship</th>
            <th>Phone</th>
            <th>Gender</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {paginatedRecords.map((record) => (
            <tr key={record.id}>
              <td>{record.fullName}</td>

              <td>
                {record.citizenshipNumber}
              </td>

              <td>{record.phoneNumber}</td>

              <td>{record.gender}</td>

              <td>
                <div className="row-actions">
                  <button
                    className="btn"
                    onClick={() =>
                      navigate(
                        `/kyc/${record.id}`,
                      )
                    }
                  >
                    View
                  </button>

                  <button
                    className="btn"
                    onClick={() =>
                      navigate(
                        `/kyc/${record.id}/edit`,
                      )
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger"
                    disabled={
                      deletingId === record.id
                    }
                    onClick={() =>
                      handleDelete(record)
                    }
                  >
                    {deletingId === record.id
                      ? 'Deleting…'
                      : 'Delete'}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Results count */}
      <p className="location-results">
        Showing{' '}
        {records.length === 0
          ? 0
          : startIndex + 1}
        -
        {Math.min(
          startIndex + itemsPerPage,
          records.length,
        )}{' '}
        of {records.length} KYC records
      </p>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          {/* Previous */}
          <button
            className="btn"
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage((page) => page - 1)
            }
          >
            Previous
          </button>

          {/* Page numbers */}
          {Array.from(
            {
              length: Math.min(totalPages, 10),
            },
            (_, index) => {
              let pageNumber: number;

              if (totalPages <= 10) {
                // If there are 10 or fewer pages,
                // show 1 to totalPages
                pageNumber = index + 1;
              } else if (currentPage <= 5) {
                // Beginning
                pageNumber = index + 1;
              } else if (currentPage >= totalPages - 4) {
                // End
                pageNumber = totalPages - 9 + index;
              } else {
                // Middle
                pageNumber = currentPage - 4 + index;
              }

              return (
                <button
                  key={pageNumber}
                  className={`btn ${currentPage === pageNumber
                    ? 'btn-primary'
                    : ''
                    }`}
                  onClick={() =>
                    setCurrentPage(pageNumber)
                  }
                >
                  {pageNumber}
                </button>
              );
            },
          )}

          {/* Next */}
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

    </div>
  );
}
