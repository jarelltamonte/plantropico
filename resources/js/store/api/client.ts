import axios from 'axios';

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ?? `${window.location.origin}/api`;

export const tokenStorageKey = 'plantropico_token';
export const userStorageKey = 'plantropico_user';

export const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    },
});

export function setAuthToken(token: string | null): void {
    if (token) {
        api.defaults.headers.common.Authorization = `Bearer ${token}`;
        localStorage.setItem(tokenStorageKey, token);
    } else {
        delete api.defaults.headers.common.Authorization;
        localStorage.removeItem(tokenStorageKey);
    }
}

const initialToken = localStorage.getItem(tokenStorageKey);
if (initialToken) {
    setAuthToken(initialToken);
}
