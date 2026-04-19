import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { AuthPageLayout } from '../components/AuthPageLayout';

const inputClass =
  'w-full rounded-xl border border-slate-200/90 bg-stone-50/70 px-4 py-3.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100';

export function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || '/dashboard';

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      login(data.token, data.user);
      toast.success('Welcome back');
      navigate(from, { replace: true });
    } catch (err) {
      let msg = 'Invalid email or password';
      if (!err.response) {
        msg =
          err.code === 'ERR_NETWORK' || err.message === 'Network Error'
            ? 'Cannot reach the API. Start the backend on port 5000 and try again.'
            : err.message || msg;
      } else if (err.response?.status === 502 || err.response?.status === 504) {
        msg =
          'Backend not reachable. Start the API: cd backend && npm run dev (port 5000, with PostgreSQL).';
      } else {
        msg = err.response?.data?.error || msg;
      }
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthPageLayout
      variant="login"
      title="Welcome back"
      subtitle="Sign in to continue editing your resume."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
            placeholder="you@university.edu"
          />
        </div>
        <div>
          <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-slate-700">
            Password
          </label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-indigo-800 to-indigo-950 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-950/15 transition hover:from-indigo-900 hover:to-indigo-950 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Signing in…
            </span>
          ) : (
            'Log in'
          )}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">
        New here?{' '}
        <Link
          to="/signup"
          className="font-semibold text-indigo-800 underline decoration-indigo-300/70 underline-offset-2 hover:text-indigo-950"
        >
          Create an account
        </Link>
      </p>
    </AuthPageLayout>
  );
}
