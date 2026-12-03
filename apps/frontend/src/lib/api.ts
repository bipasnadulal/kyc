const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  token?: string | null,
): Promise<T> {
  const isFormData = options.body instanceof FormData;

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);

    const message = Array.isArray(body?.message)
      ? body.message.join(", ")
      : (body?.message ?? response.statusText);

    throw new ApiError(message, response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export interface LoginResponse {
  accessToken: string;
}

export interface User {
  id: string;
  username: string;
  firstName: string;
  middleName: string | null;
  lastName: string;
  dateOfBirth: string | null;
  createdBy: string | null;
  createdDate: string;
  lastUpdatedBy: string | null;
  lastUpdatedDate: string;
}

export interface Kyc {
  id: string;
  fullName: string;
  gender: string;
  dobBs: string | null;
  dobAd: string;
  citizenshipNumber: string;
  citizenshipIssuedDistrict: string | null;
  citizenshipIssuedDate: string | null;
  phoneNumber: string;
  email: string | null;
  permanentProvinceId: number;
  permanentDistrictId: number;
  permanentMunicipalityId: number;
  permanentWardNo: number;
  temporaryProvinceId: number | null;
  temporaryDistrictId: number | null;
  temporaryMunicipalityId: number | null;
  temporaryWardNo: number | null;
  fatherName: string | null;
  motherName: string | null;
  grandfatherName: string | null;
  occupation: string | null;
  panNumber: string | null;
  createdBy: string | null;
  createdDate: string;
  lastUpdatedBy: string | null;
  lastUpdatedDate: string;
  profilePhoto: string | null;
}

export interface Province {
  id: number;
  name: string;
}

export interface District {
  id: number;
  name: string;
  province: Province;
}

export interface Municipality {
  id: number;
  name: string;
  district: District;
}

export const api = {
  login: (username: string, password: string) =>
    request<LoginResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),

  register: (payload: {
    username: string;
    password: string;
    firstName: string;
    middleName?: string;
    lastName: string;
    dateOfBirth?: string;
  }) =>
    request<User>("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getUsers: (token: string) => request<User[]>("/users", {}, token),

  getUser: (id: string, token: string) =>
    request<User>(`/users/${id}`, {}, token),

  createUser: (
    payload: {
      username: string;
      password: string;
      firstName: string;
      middleName?: string;
      lastName: string;
      dateOfBirth?: string;
    },
    token: string,
  ) =>
    request<User>(
      "/users",
      { method: "POST", body: JSON.stringify(payload) },
      token,
    ),

  updateUser: (
    id: string,
    payload: {
      firstName?: string;
      middleName?: string;
      lastName?: string;
      dateOfBirth?: string;
    },
    token: string,
  ) =>
    request<User>(
      `/users/${id}`,
      { method: "PATCH", body: JSON.stringify(payload) },
      token,
    ),

  deleteUser: (id: string, token: string) =>
    request<void>(`/users/${id}`, { method: "DELETE" }, token),

  changePassword: (
    currentPassword: string,
    newPassword: string,
    token: string,
  ) =>
    request<void>(
      "/auth/change-password",
      {
        method: "POST",
        body: JSON.stringify({ currentPassword, newPassword }),
      },
      token,
    ),

  getKycRecords: (token: string) => request<Kyc[]>("/kyc", {}, token),

  getKycRecord: (id: string, token: string) =>
    request<Kyc>(`/kyc/${id}`, {}, token),

  createKycRecord: (formData: FormData, token: string) =>
    request<Kyc>(
      "/kyc",
      {
        method: "POST",
        body: formData,
      },
      token,
    ),

  updateKycRecord: (id: string, formData: FormData, token: string) =>
    request<Kyc>(
      `/kyc/${id}`,
      {
        method: "PATCH",
        body: formData,
      },
      token,
    ),

  deleteKycRecord: (id: string, token: string) =>
    request<void>(`/kyc/${id}`, { method: "DELETE" }, token),

  importKycCsv: (file: File, token: string) => {
    const formData = new FormData();
    formData.append("file", file);

    return request<{
      message: string;
      totalRows: number;
    }>(
      "/kyc/import",
      {
        method: "POST",
        body: formData,
      },
      token,
    );
  },

  getProvinces: (token: string) => request<Province[]>("/provinces", {}, token),

  createProvince: (
    payload: {
      id: number;
      name: string;
    },
    token: string,
  ) =>
    request<Province>(
      "/provinces",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
      token,
    ),

  updateProvince: (
    id: number,
    payload: {
      name: string;
    },
    token: string,
  ) =>
    request<Province>(
      `/provinces/${id}`,
      {
        method: "PATCH",
        body: JSON.stringify(payload),
      },
      token,
    ),

  deleteProvince: (id: number, token: string) =>
    request<void>(`/provinces/${id}`, { method: "DELETE" }, token),

  getDistricts: (token: string) => request<District[]>("/districts", {}, token),

  createDistrict: (
    payload: {
      id: number;
      name: string;
      province_id: number;
    },
    token: string,
  ) =>
    request<District>(
      "/districts",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
      token,
    ),

  updateDistrict: (
    id: number,
    payload: {
      id: number;
      name: string;
      province_id: number;
    },
    token: string,
  ) =>
    request<District>(
      `/districts/${id}`,
      {
        method: "PATCH",
        body: JSON.stringify(payload),
      },
      token,
    ),

  deleteDistrict: (id: number, token: string) =>
    request<void>(`/districts/${id}`, { method: "DELETE" }, token),

  getMunicipalities: (token: string) =>
    request<Municipality[]>("/municipality", {}, token),

  createMunicipality: (
    payload: {
      id: number;
      name: string;
      district_id: number;
    },
    token: string,
  ) =>
    request<Municipality>(
      "/municipality",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
      token,
    ),

  updateMunicipality: (
    id: number,
    payload: {
      id: number;
      name: string;
      district_id: number;
    },
    token: string,
  ) =>
    request<Municipality>(
      `/municipality/${id}`,
      {
        method: "PATCH",
        body: JSON.stringify(payload),
      },
      token,
    ),

  deleteMunicipality: (id: number, token: string) =>
    request<void>(
      `/municipality/${id}`,
      {
        method: "DELETE",
      },
      token,
    ),
};
