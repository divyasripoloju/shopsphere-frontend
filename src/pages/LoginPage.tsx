import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContextValue';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as { from?: string } | null)?.from ?? '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login({ email, password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role: 'customer' | 'admin') => {
    if (role === 'admin') {
      setEmail('admin@shopsphere.dev');
      setPassword('admin123');
    } else {
      setEmail('customer@shopsphere.dev');
      setPassword('customer123');
    }
  };

  return (
    <div className="auth-page">
      <form className="panel-card auth-card" onSubmit={handleSubmit}>
        <h1>Sign In</h1>
        <p className="auth-subtitle">
          Access your ShopSphere account, cart, and order history.
        </p>

        {error && (
          <div className="alert-box error" role="alert">
            {error}
          </div>
        )}

        <label className="field">
          <span>Email</span>
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            required
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <button
          type="submit"
          className="btn-primary btn-block"
          disabled={loading}
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        <div className="demo-box">
          <span>Demo quick-fill (UI mode):</span>
          <div className="demo-actions">
            <button
              type="button"
              className="btn-ghost btn-sm"
              onClick={() => fillDemo('customer')}
            >
              Customer
            </button>
            <button
              type="button"
              className="btn-ghost btn-sm"
              onClick={() => fillDemo('admin')}
            >
              Admin
            </button>
          </div>
        </div>

        <p className="auth-switch">
          New to ShopSphere? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </div>
  );
}
