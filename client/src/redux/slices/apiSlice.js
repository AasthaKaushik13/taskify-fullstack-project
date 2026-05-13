import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const envBaseUrl = import.meta.env.VITE_APP_BASE_URL?.trim();
const devRuntimeBaseUrl = `${window.location.protocol}//${window.location.hostname}:8800`;
const baseUrl = import.meta.env.DEV ? devRuntimeBaseUrl : envBaseUrl;
const API_URL = `${baseUrl}/api`;

const baseQuery = fetchBaseQuery({ baseUrl: API_URL });

export const apiSlice = createApi({
  baseQuery,
  tagTypes: ["Team"],
  endpoints: (builder) => ({}),
});
