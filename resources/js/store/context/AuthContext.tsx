import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
    type PropsWithChildren,
    type ReactElement,
} from 'react';
import {
    api,
    setAuthToken,
    tokenStorageKey,
    userStorageKey,
} from '../api/client';
import type { User } from '../types';

interface RegisterPayload {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

interface LoginPayload {
    email: string;
    password: string;
}

interface AuthContextValue {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isAdmin: boolean;
    login: (payload: LoginPayload) => Promise<void>;
    register: (payload: RegisterPayload) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function readStoredUser(): User | null {
    const raw = localStorage.getItem(userStorageKey);
    if (!raw) {
        return null;
    }

    try {
        return JSON.parse(raw) as User;
    } catch {
        return null;
    }
}

export function AuthProvider({ children }: PropsWithChildren): ReactElement {
    const [user, setUser] = useState<User | null>(() => readStoredUser());
    const [token, setToken] = useState<string | null>(
        () => localStorage.getItem(tokenStorageKey) ?? null,
    );

    const persistAuth = useCallback((nextUser: User, nextToken: string) => {
        setUser(nextUser);
        setToken(nextToken);
        setAuthToken(nextToken);
        localStorage.setItem(userStorageKey, JSON.stringify(nextUser));
    }, []);

    const clearAuth = useCallback(() => {
        setUser(null);
        setToken(null);
        setAuthToken(null);
        localStorage.removeItem(userStorageKey);
    }, []);

    const login = useCallback(
        async (payload: LoginPayload) => {
            const { data } = await api.post<{ user: User; token: string }>(
                '/auth/login',
                payload,
            );
            persistAuth(data.user, data.token);
        },
        [persistAuth],
    );

    const register = useCallback(
        async (payload: RegisterPayload) => {
            const { data } = await api.post<{ user: User; token: string }>(
                '/auth/register',
                payload,
            );
            persistAuth(data.user, data.token);
        },
        [persistAuth],
    );

    const logout = useCallback(async () => {
        try {
            await api.post('/auth/logout');
        } finally {
            clearAuth();
        }
    }, [clearAuth]);

    const value = useMemo<AuthContextValue>(
        () => ({
            user,
            token,
            isAuthenticated: Boolean(token && user),
            isAdmin: user?.role === 'admin',
            login,
            register,
            logout,
        }),
        [login, logout, register, token, user],
    );

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
}

export function useAuth(): AuthContextValue {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }

    return context;
}
