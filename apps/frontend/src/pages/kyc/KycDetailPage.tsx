import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { api, ApiError, type Kyc } from '../../lib/api';

const API_URL =
  import.meta.env.VITE_API_URL ??
  'http://localhost:3000/api';

const FILE_BASE_URL = API_URL.replace(/\/api$/, '');

const getPhotoUrl = (path: string | null | undefined) => {
  if (!path) return null;

  return `${FILE_BASE_URL}${path}`;
};

export function KycDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { token } = useAuth();
  const navigate = useNavigate();

  const [kyc, setKyc] = useState<Kyc | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!token || !id) return;

    api
      .getKycRecord(id, token)
      .then(setKyc)
      .catch((err) =>
        setError(
          err instanceof ApiError
            ? err.message
            : 'Failed to load KYC record',
        ),
      );
  }, [id, token]);

  async function handleDelete() {
    if (!token || !id || !kyc) return;

    if (
      !confirm(
        `Delete KYC record for "${kyc.fullName}"? This cannot be undone.`,
      )
    ) {
      return;
    }

    setIsDeleting(true);
    setError(null);

    try {
      await api.deleteKycRecord(id, token);
      navigate('/kyc', { replace: true });
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : 'Failed to delete KYC record',
      );
      setIsDeleting(false);
    }
  }

  if (error) {
    return (
      <div className="max-w-5xl mx-auto p-8 ">
        <p className="mb-4 text-sm text-red-500" role="alert">
          {error}
        </p>

        <Link
          to="/kyc"
          className="inline-block rounded-lg border border-gray-300 px-4 py-2 text-sm text-white hover:bg-gray-50 hover:text-black"
        >
          Back to KYC
        </Link>
      </div>
    );
  }

  if (!kyc) {
    return (
      <div className="max-w-5xl mx-auto p-8  text-white">
        Loading…
      </div>
    );
  }

  return (
    <div className="page">
      <div className="mb-10 flex items-center justify-between">
        <div className='page-actions'>
          <h1 className=" text-2xl font-semibold text-white">
            KYC Details
          </h1>
        </div>

        <div className="flex gap-3">
          <Link
            to="/kyc"
            className="btn"
          >
            Back
          </Link>

          <Link
            to={`/kyc/${kyc.id}/edit`}
            className="btn btn-primary"
          >
            Edit
          </Link>

          <button
            type="button"
            disabled={isDeleting}
            onClick={handleDelete}
            className="btn btn-danger"
          >
            {isDeleting ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>

      <div className="mb-10">
        <h2 className="mb-4 text-lg font-semibold text-white">
          Profile Photo
        </h2>

        {kyc.profilePhoto ? (
          <a
            href={getPhotoUrl(kyc.profilePhoto) ?? '#'}
            target='_blank'
            rel='noopener noreferrer'>
            <img
              src={getPhotoUrl(kyc.profilePhoto) ?? ''}
              alt={`${kyc.fullName} profile`}
              className="w-48 h-48 object-cover rounded-lg border border-gray-600"
            />
          </a>
        ) : (
          <div className="w-48 h-48 flex items-center justify-center border border-gray-600 rounded-lg text-sm text-gray-400">
            No profile photo
          </div>
        )}
      </div>

      <div className="mb-10 ">
        <h2 className="mb-4  text-lg font-semibold text-white">
          Personal Information
        </h2>

        <div className="space-y-3 ">
          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Full Name
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.fullName}
            </p>
          </div>

          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Gender
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.gender}
            </p>
          </div>

          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Date of Birth (BS)
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.dobBs}
            </p>
          </div>

          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Date of Birth (AD)
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.dobAd}
            </p>
          </div>
        </div>
      </div>



      <div className="mb-10 ">
        <h2 className="mb-4  text-lg font-semibold text-white">
          Citizenship
        </h2>

        <div className="space-y-3 ">
          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Citizenship Number
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.citizenshipNumber}
            </p>
          </div>

          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Issued District
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.citizenshipIssuedDistrict}
            </p>
          </div>

          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Issued Date
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.citizenshipIssuedDate}
            </p>
          </div>
        </div>
      </div>
      <div className="mb-10 ">
        <h2 className="mb-4  text-lg font-semibold text-white">
          Contact
        </h2>

        <div className="space-y-3 ">
          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Phone Number
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.phoneNumber}
            </p>
          </div>

          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Email
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.email}
            </p>
          </div>
        </div>
      </div>

      <div className="mb-10 ">
        <h2 className="mb-4  text-lg font-semibold text-white">
          Permanent Address
        </h2>

        <div className="space-y-3 ">
          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Province ID
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.permanentProvinceId}
            </p>
          </div>

          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              District ID
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.permanentDistrictId}
            </p>
          </div>

          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Municipality ID
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.permanentMunicipalityId}
            </p>
          </div>

          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Ward No
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.permanentWardNo}
            </p>
          </div>
        </div>
      </div>
      <div className="mb-10 ">
        <h2 className="mb-4  text-lg font-semibold text-white">
          Temporary Address
        </h2>

        <div className="space-y-3 ">
          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Province ID
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.temporaryProvinceId}
            </p>
          </div>

          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              District ID
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.temporaryDistrictId}
            </p>
          </div>

          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Municipality ID
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.temporaryMunicipalityId}
            </p>
          </div>

          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Ward No
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.temporaryWardNo}
            </p>
          </div>
        </div>
      </div>
      <div className="mb-10 ">
        <h2 className="mb-4  text-lg font-semibold text-white">
          Family
        </h2>

        <div className="space-y-3 ">
          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Father's Name
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.fatherName}
            </p>
          </div>

          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Mother's Name
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.motherName}
            </p>
          </div>

          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Grandfather's Name
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.grandfatherName}
            </p>
          </div>
        </div>
      </div>

      <div className="mb-10 ">
        <h2 className="mb-4  text-lg font-semibold text-white">
          Other
        </h2>

        <div className="space-y-3 ">
          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              Occupation
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.occupation}
            </p>
          </div>

          <div className="flex">
            <p className="w-52 text-sm text-gray-400">
              PAN Number
            </p>
            <p className="text-sm font-medium text-white">
              {kyc.panNumber}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
