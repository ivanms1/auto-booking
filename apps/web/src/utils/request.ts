import type { AxiosRequestConfig } from 'axios';
import axios from 'axios';
import { Cookies } from 'react-cookie';


export interface RequestConfig extends AxiosRequestConfig {
  ignoreGlobalCatch?: boolean;
}

export const request = axios.create({
  baseURL: import.meta.env.VITE_API_URL as string,
  withCredentials: true,
});

request.interceptors.request.use((config) => {
  const token = new Cookies().get('accessToken') as string | undefined;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});