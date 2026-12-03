import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import {
  api,
  ApiError,
  type Province,
  type District,
  type Municipality,
} from '../../lib/api';
import {
  adToBs,
  bsToAd,
} from '@sbmdkl/nepali-date-converter';

export function KycFormPage() {
  const { id } = useParams<{ id: string }>();
  const isEditMode = id !== undefined;
  const { token } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState('');
  const [dobBs, setDobBs] = useState('');
  const [dobAd, setDobAd] = useState('');
  const [citizenshipNumber, setCitizenshipNumber] = useState('');
  const [citizenshipIssuedDistrict, setCitizenshipIssuedDistrict] =
    useState('');

  // Issued district searchable dropdown
  const [issuedDistrictSearch, setIssuedDistrictSearch] = useState('');
  const [isIssuedDistrictOpen, setIsIssuedDistrictOpen] = useState(false);

  const [citizenshipIssuedDate, setCitizenshipIssuedDate] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');

  const [permanentProvinceId, setPermanentProvinceId] = useState('');
  const [permanentDistrictId, setPermanentDistrictId] = useState('');
  const [permanentMunicipalityId, setPermanentMunicipalityId] =
    useState('');
  const [permanentWardNo, setPermanentWardNo] = useState('');

  const [temporaryProvinceId, setTemporaryProvinceId] = useState('');
  const [temporaryDistrictId, setTemporaryDistrictId] = useState('');
  const [temporaryMunicipalityId, setTemporaryMunicipalityId] =
    useState('');
  const [temporaryWardNo, setTemporaryWardNo] = useState('');

  const [fatherName, setFatherName] = useState('');
  const [motherName, setMotherName] = useState('');
  const [grandfatherName, setGrandfatherName] = useState('');
  const [occupation, setOccupation] = useState('');
  const [panNumber, setPanNumber] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(isEditMode);

  const [provinces, setProvinces] = useState<Province[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [municipalities, setMunicipalities] = useState<Municipality[]>(
    [],
  );

  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);

  const [isLocationLoading, setIsLocationLoading] = useState(true);

  // Load existing KYC record when editing
  useEffect(() => {
    if (!isEditMode || !token || !id) return;

    api
      .getKycRecord(id, token)
      .then((kyc) => {
        setFullName(kyc.fullName);
        setGender(kyc.gender);
        setDobBs(kyc.dobBs ?? '');
        setDobAd(kyc.dobAd);
        setCitizenshipNumber(kyc.citizenshipNumber);

        setCitizenshipIssuedDistrict(
          kyc.citizenshipIssuedDistrict ?? '',
        );

        setCitizenshipIssuedDate(
          kyc.citizenshipIssuedDate ?? '',
        );

        setPhoneNumber(kyc.phoneNumber);
        setEmail(kyc.email ?? '');

        setPermanentProvinceId(
          String(kyc.permanentProvinceId),
        );

        setPermanentDistrictId(
          String(kyc.permanentDistrictId),
        );

        setPermanentMunicipalityId(
          String(kyc.permanentMunicipalityId),
        );

        setPermanentWardNo(
          String(kyc.permanentWardNo),
        );

        setTemporaryProvinceId(
          kyc.temporaryProvinceId != null
            ? String(kyc.temporaryProvinceId)
            : '',
        );

        setTemporaryDistrictId(
          kyc.temporaryDistrictId != null
            ? String(kyc.temporaryDistrictId)
            : '',
        );

        setTemporaryMunicipalityId(
          kyc.temporaryMunicipalityId != null
            ? String(kyc.temporaryMunicipalityId)
            : '',
        );

        setTemporaryWardNo(
          kyc.temporaryWardNo != null
            ? String(kyc.temporaryWardNo)
            : '',
        );

        setFatherName(kyc.fatherName ?? '');
        setMotherName(kyc.motherName ?? '');
        setGrandfatherName(kyc.grandfatherName ?? '');
        setOccupation(kyc.occupation ?? '');
        setPanNumber(kyc.panNumber ?? '');
      })
      .catch((err) =>
        setError(
          err instanceof ApiError
            ? err.message
            : 'Failed to load',
        ),
      )
      .finally(() => setIsLoading(false));
  }, [id, isEditMode, token]);

  // Permanent address filtering
  const filteredPermanentDistricts = permanentProvinceId
    ? districts.filter(
      (district) =>
        district.province.id ===
        Number(permanentProvinceId),
    )
    : districts;

  const filteredPermanentMunicipalities = permanentDistrictId
    ? municipalities.filter(
      (municipality) =>
        municipality.district.id ===
        Number(permanentDistrictId),
    )
    : municipalities;

  // Temporary address filtering
  const filteredTemporaryDistricts = temporaryProvinceId
    ? districts.filter(
      (district) =>
        district.province.id ===
        Number(temporaryProvinceId),
    )
    : districts;

  const filteredTemporaryMunicipalities = temporaryDistrictId
    ? municipalities.filter(
      (municipality) =>
        municipality.district.id ===
        Number(temporaryDistrictId),
    )
    : municipalities;

  // Searchable issued district filtering
  const filteredIssuedDistricts = districts.filter((district) =>
    district.name
      .toLowerCase()
      .includes(issuedDistrictSearch.toLowerCase()),
  );

  // Load location data
  useEffect(() => {
    if (!token) return;

    Promise.all([
      api.getProvinces(token),
      api.getDistricts(token),
      api.getMunicipalities(token),
    ])
      .then(
        ([
          provinceData,
          districtData,
          municipalityData,
        ]) => {
          setProvinces(provinceData);
          setDistricts(districtData);
          setMunicipalities(municipalityData);
        },
      )
      .catch((err) => {
        setError(
          err instanceof ApiError
            ? err.message
            : 'Failed to load location data',
        );
      })
      .finally(() => {
        setIsLocationLoading(false);
      });
  }, [token]);

  function handleAdDateChange(value: string) {
    setDobAd(value);

    if (!value) {
      setDobBs('');
      return;
    }

    try {
      const converted = adToBs(value);

      setDobBs(converted);
    } catch (error) {
      console.error('AD to BS conversion failed:', error);
      setDobBs('');
    }
  }

  function handleBsDateChange(value: string) {
    setDobBs(value);

    if (!value) {
      setDobAd('');
      return;
    }

    // Only convert when a complete date has been entered.
    // Expected format: YYYY-MM-DD
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return;
    }

    try {
      const converted = bsToAd(value);

      setDobAd(converted);
    } catch (error) {
      console.error('BS to AD conversion failed:', error);
      setDobAd('');
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (!token) return;

    setError(null);
    setIsSubmitting(true);

    const temporaryFields = [
      {
        value: temporaryProvinceId,
        name: 'Temporary province',
      },
      {
        value: temporaryDistrictId,
        name: 'Temporary district',
      },
      {
        value: temporaryMunicipalityId,
        name: 'Temporary municipality',
      },
      {
        value: temporaryWardNo,
        name: 'Temporary ward number',
      },
    ];

    for (const field of temporaryFields) {
      if (!field.value.trim()) {
        setError(`${field.name} is required.`);
        setIsSubmitting(false);
        return;
      }

      if (!/^\d+$/.test(field.value.trim())) {
        setError(
          `${field.name} must be an integer number.`,
        );
        setIsSubmitting(false);
        return;
      }
    }

    const formData = new FormData();

    // Personal information
    formData.append('fullName', fullName);
    formData.append('gender', gender);

    if (dobBs) {
      formData.append('dobBs', dobBs);
    }

    formData.append('dobAd', dobAd);

    // Citizenship
    formData.append(
      'citizenshipNumber',
      citizenshipNumber,
    );

    if (citizenshipIssuedDistrict) {
      formData.append(
        'citizenshipIssuedDistrict',
        citizenshipIssuedDistrict,
      );
    }

    if (citizenshipIssuedDate) {
      formData.append(
        'citizenshipIssuedDate',
        citizenshipIssuedDate,
      );
    }

    // Contact
    formData.append('phoneNumber', phoneNumber);

    if (email) {
      formData.append('email', email);
    }

    // Permanent address
    formData.append(
      'permanentProvinceId',
      permanentProvinceId,
    );

    formData.append(
      'permanentDistrictId',
      permanentDistrictId,
    );

    formData.append(
      'permanentMunicipalityId',
      permanentMunicipalityId,
    );

    formData.append(
      'permanentWardNo',
      permanentWardNo,
    );

    // Temporary address
    if (temporaryProvinceId) {
      formData.append(
        'temporaryProvinceId',
        temporaryProvinceId,
      );
    }

    if (temporaryDistrictId) {
      formData.append(
        'temporaryDistrictId',
        temporaryDistrictId,
      );
    }

    if (temporaryMunicipalityId) {
      formData.append(
        'temporaryMunicipalityId',
        temporaryMunicipalityId,
      );
    }

    if (temporaryWardNo) {
      formData.append(
        'temporaryWardNo',
        temporaryWardNo,
      );
    }

    // Family
    if (fatherName) {
      formData.append('fatherName', fatherName);
    }

    if (motherName) {
      formData.append('motherName', motherName);
    }

    if (grandfatherName) {
      formData.append(
        'grandfatherName',
        grandfatherName,
      );
    }

    // Other
    if (occupation) {
      formData.append('occupation', occupation);
    }

    if (panNumber) {
      formData.append('panNumber', panNumber);
    }

    // Profile photo
    if (profilePhoto) {
      formData.append('profilePhoto', profilePhoto);
    }

    try {
      if (isEditMode && id) {
        await api.updateKycRecord(
          id,
          formData,
          token,
        );

        navigate(`/kyc/${id}`, {
          replace: true,
        });
      } else {
        const created = await api.createKycRecord(
          formData,
          token,
        );

        navigate(`/kyc/${created.id}`, {
          replace: true,
        });
      }
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : 'Failed to save',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">
          {isEditMode ? 'Edit KYC' : 'New KYC'}
        </h1>

        <Link
          to={isEditMode ? `/kyc/${id}` : '/kyc'}
          className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 hover:text-black"
        >
          Back
        </Link>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-8"
      >

        {/* Personal Information */}
        <section>
          <h2 className="text-lg font-medium mb-3">
            Personal Information
          </h2>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm mb-1">
                Full Name *
              </label>

              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={fullName}
                onChange={(e) =>
                  setFullName(e.target.value)
                }
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-1">
                Gender *
              </label>

              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={gender}
                onChange={(e) =>
                  setGender(e.target.value)
                }
                required
              >
                <option value="">
                  Select
                </option>

                <option value="Male">
                  Male
                </option>

                <option value="Female">
                  Female
                </option>

                <option value="Other">
                  Other
                </option>
              </select>
            </div>


            <div>
              <label className="block text-sm mb-1">
                Date of Birth (AD) *
              </label>

              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                type="date"
                value={dobAd}
                onChange={(e) =>
                  handleAdDateChange(e.target.value)
                }
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-1">
                Date of Birth (BS)
              </label>

              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                type="text"
                value={dobBs}
                onChange={(e) =>
                  handleBsDateChange(e.target.value)
                }
                placeholder="YYYY-MM-DD"
                maxLength={10}
              />
            </div>

            <div>

              <label className="block text-sm mb-1">
                Profile Photo
              </label>

              <input
                type="file"
                accept="image/*"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                onChange={(e) => {
                  setProfilePhoto(
                    e.target.files?.[0] ?? null,
                  );
                }}
              />

              {profilePhoto && (
                <p className="text-xs text-gray-500 mt-1">
                  Selected: {profilePhoto.name}
                </p>
              )}
            </div>

          </div>
        </section>

        {/* Citizenship */}
        <section>
          <h2 className="text-lg font-medium mb-3">
            Citizenship
          </h2>

          <div className="grid grid-cols-3 gap-4">
            {/* Citizenship Number */}
            <div>
              <label className="block text-sm mb-1">
                Citizenship Number *
              </label>

              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={citizenshipNumber}
                onChange={(e) =>
                  setCitizenshipNumber(e.target.value)
                }
                required
              />
            </div>

            {/* Issued District */}
            <div className="relative">
              <label className="block text-sm mb-1">
                Issued District
              </label>

              {/* Selected district input */}
              <div className="relative">
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 pr-10 text-sm"
                  value={
                    isIssuedDistrictOpen
                      ? issuedDistrictSearch
                      : citizenshipIssuedDistrict
                  }
                  placeholder="Select district"
                  onFocus={() => {
                    setIsIssuedDistrictOpen(true);

                    // Show all districts when opening
                    setIssuedDistrictSearch('');
                  }}
                  onChange={(e) => {
                    setIssuedDistrictSearch(
                      e.target.value,
                    );

                    setIsIssuedDistrictOpen(true);
                  }}
                />

                {/* Arrow */}
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none text-xs">
                  ▼
                </span>
              </div>

              {/* Custom dropdown */}
              {isIssuedDistrictOpen && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg overflow-hidden">
                  {/* Search */}
                  <div className="p-2 border-b border-gray-200">
                    <input
                      type="text"
                      autoFocus
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                      placeholder="Search district..."
                      value={issuedDistrictSearch}
                      onChange={(e) =>
                        setIssuedDistrictSearch(
                          e.target.value,
                        )
                      }
                    />
                  </div>

                  {/* District list */}
                  <div className="max-h-60 overflow-y-auto">
                    {filteredIssuedDistricts.length > 0 ? (
                      filteredIssuedDistricts.map(
                        (district) => (
                          <button
                            key={district.id}
                            type="button"
                            className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
                            onClick={() => {
                              setCitizenshipIssuedDistrict(
                                district.name,
                              );

                              setIssuedDistrictSearch(
                                '',
                              );

                              setIsIssuedDistrictOpen(
                                false,
                              );
                            }}
                          >
                            {district.name}
                          </button>
                        ),
                      )
                    ) : (
                      <div className="px-3 py-3 text-sm text-gray-500">
                        No districts found
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Issued Date */}
            <div>
              <label className="block text-sm mb-1">
                Issued Date
              </label>

              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                type="date"
                value={citizenshipIssuedDate}
                onChange={(e) =>
                  setCitizenshipIssuedDate(
                    e.target.value,
                  )
                }
              />
            </div>
          </div>
        </section>

        {/* Contact */}
        <section>
          <h2 className="text-lg font-medium mb-3">
            Contact
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">
                Phone Number *
              </label>

              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={phoneNumber}
                onChange={(e) =>
                  setPhoneNumber(e.target.value)
                }
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-1">
                Email
              </label>

              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />
            </div>
          </div>
        </section>

        {/* Permanent Address */}
        <section>
          <h2 className="text-lg font-medium mb-3">
            Permanent Address *
          </h2>

          <div className="grid grid-cols-4 gap-4">
            {/* Province */}
            <div>
              <label className="block text-sm mb-1">
                Province *
              </label>

              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={permanentProvinceId}
                onChange={(e) => {
                  const newProvinceId =
                    e.target.value;

                  setPermanentProvinceId(
                    newProvinceId,
                  );

                  setPermanentDistrictId('');
                  setPermanentMunicipalityId('');
                }}
                required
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

            {/* District */}
            <div>
              <label className="block text-sm mb-1">
                District *
              </label>

              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={permanentDistrictId}
                onChange={(e) => {
                  const newDistrictId =
                    e.target.value;

                  setPermanentDistrictId(
                    newDistrictId,
                  );

                  setPermanentMunicipalityId('');
                }}
                required
              >
                <option value="">
                  Select district
                </option>

                {filteredPermanentDistricts.map(
                  (district) => (
                    <option
                      key={district.id}
                      value={district.id}
                    >
                      {district.name}
                    </option>
                  ),
                )}
              </select>
            </div>

            {/* Municipality */}
            <div>
              <label className="block text-sm mb-1">
                Municipality *
              </label>

              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={permanentMunicipalityId}
                onChange={(e) =>
                  setPermanentMunicipalityId(
                    e.target.value,
                  )
                }
                required
              >
                <option value="">
                  Select municipality
                </option>

                {filteredPermanentMunicipalities.map(
                  (municipality) => (
                    <option
                      key={municipality.id}
                      value={municipality.id}
                    >
                      {municipality.name}
                    </option>
                  ),
                )}
              </select>
            </div>

            {/* Ward */}
            <div>
              <label className="block text-sm mb-1">
                Ward No *
              </label>

              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                type="number"
                min="1"
                value={permanentWardNo}
                onChange={(e) =>
                  setPermanentWardNo(e.target.value)
                }
                required
              />
            </div>
          </div>
        </section>

        {/* Temporary Address */}
        <section>
          <h2 className="text-lg font-medium mb-3">
            Temporary Address
          </h2>

          <div className="grid grid-cols-4 gap-4">
            {/* Province */}
            <div>
              <label className="block text-sm mb-1">
                Province
              </label>

              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={temporaryProvinceId}
                onChange={(e) => {
                  const newProvinceId =
                    e.target.value;

                  setTemporaryProvinceId(
                    newProvinceId,
                  );

                  setTemporaryDistrictId('');
                  setTemporaryMunicipalityId('');
                }}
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

            {/* District */}
            <div>
              <label className="block text-sm mb-1">
                District
              </label>

              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={temporaryDistrictId}
                onChange={(e) => {
                  const newDistrictId =
                    e.target.value;

                  setTemporaryDistrictId(
                    newDistrictId,
                  );

                  setTemporaryMunicipalityId('');
                }}
              >
                <option value="">
                  Select district
                </option>

                {filteredTemporaryDistricts.map(
                  (district) => (
                    <option
                      key={district.id}
                      value={district.id}
                    >
                      {district.name}
                    </option>
                  ),
                )}
              </select>
            </div>

            {/* Municipality */}
            <div>
              <label className="block text-sm mb-1">
                Municipality
              </label>

              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={temporaryMunicipalityId}
                onChange={(e) =>
                  setTemporaryMunicipalityId(
                    e.target.value,
                  )
                }
              >
                <option value="">
                  Select municipality
                </option>

                {filteredTemporaryMunicipalities.map(
                  (municipality) => (
                    <option
                      key={municipality.id}
                      value={municipality.id}
                    >
                      {municipality.name}
                    </option>
                  ),
                )}
              </select>
            </div>

            {/* Ward */}
            <div>
              <label className="block text-sm mb-1">
                Ward No
              </label>

              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                type="number"
                min="1"
                value={temporaryWardNo}
                onChange={(e) =>
                  setTemporaryWardNo(e.target.value)
                }
              />
            </div>
          </div>
        </section>

        {/* Family */}
        <section>
          <h2 className="text-lg font-medium mb-3">
            Family
          </h2>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm mb-1">
                Father's Name
              </label>

              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={fatherName}
                onChange={(e) =>
                  setFatherName(e.target.value)
                }
              />
            </div>

            <div>
              <label className="block text-sm mb-1">
                Mother's Name
              </label>

              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={motherName}
                onChange={(e) =>
                  setMotherName(e.target.value)
                }
              />
            </div>

            <div>
              <label className="block text-sm mb-1">
                Grandfather's Name
              </label>

              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={grandfatherName}
                onChange={(e) =>
                  setGrandfatherName(e.target.value)
                }
              />
            </div>
          </div>
        </section>

        {/* Other */}
        <section>
          <h2 className="text-lg font-medium mb-3">
            Other
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">
                Occupation
              </label>

              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={occupation}
                onChange={(e) =>
                  setOccupation(e.target.value)
                }
              />
            </div>

            <div>
              <label className="block text-sm mb-1">
                PAN Number
              </label>

              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={panNumber}
                onChange={(e) =>
                  setPanNumber(e.target.value)
                }
              />
            </div>
          </div>
        </section>

        {error && (
          <p className="text-red-600 text-sm">
            {error}
          </p>
        )}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 bg-purple-900 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-700"
          >
            {isSubmitting ? 'Saving…' : 'Save'}
          </button>

          <Link
            to={isEditMode ? `/kyc/${id}` : '/kyc'}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 hover:text-black"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}