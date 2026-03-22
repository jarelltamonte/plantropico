import { FormEvent, useState, type ReactElement } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function LoginPage(): ReactElement {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('test@example.com');
    const [password, setPassword] = useState('password');
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSubmitting(true);
        setError(null);

        try {
            await login({ email, password });
            navigate('/store');
        } catch {
            setError('Login failed. Please check your credentials.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="panel auth-panel">
            <h1>Login</h1>
            <form onSubmit={handleSubmit} className="stacked-form">
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                />
                {error && <p className="error-text">{error}</p>}
                <button type="submit" disabled={submitting}>
                    {submitting ? 'Signing in...' : 'Sign In'}
                </button>
            </form>
        </section>
    );
}
