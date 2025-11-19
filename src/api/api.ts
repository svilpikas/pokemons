import axios, { type AxiosResponse } from 'axios';

import { Alert } from '../shared/Alert/Alert.tsx';

const api = axios.create({
  baseURL: '',
  timeout: 10000, // 10 seconds
});

api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  () => {
    Alert.error('Unhandled error');

    return Promise.resolve({ data: [] });
  },
);

export default api;
