import axios from 'axios';

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig();

  const api = axios.create({
    baseURL:
      config.public.apiBaseUrl,
  });

  api.interceptors.request.use(
    (request) => {
      const token =
        useCookie<string | null>(
          'access_token',
        ).value;

      if (token) {
        request.headers.Authorization =
          `Bearer ${token}`;
      }

      return request;
    },
  );

  return {
    provide: {
      api,
    },
  };
});