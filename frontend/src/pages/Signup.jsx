import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { AuthPageLayout } from '../components/AuthPageLayout';

const inputClass =
  'w-full rounded-xl border border-slate-200/90 bg-stone-50/70 px-4 py-3.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100';

export function Signup() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/signup', { email, password });
      login(data.token, data.user);
      toast.success('Account created');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      let msg = 'Could not sign up';
      if (!err.response) {
        msg =
          err.code === 'ERR_NETWORK' || err.message === 'Network Error'
            ? 'Cannot reach the API. Start the backend (cd backend → npm run dev) on port 5000, then try again.'
            : err.message || msg;
      } else if (err.response.status === 502 || err.response.status === 504) {
        msg =
          'Backend not reachable (proxy 502). Open a terminal, run: cd backend && npm run dev — API must be on port 5000 with PostgreSQL configured.';
      } else if (err.response.status === 409) {
        msg = 'Email already exists';
      } else if (err.response.status === 503 || err.response.data?.error === 'Database unavailable') {
        msg =
          'Database unavailable. Check PostgreSQL is running and DATABASE_URL in backend/.env matches your setup.';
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
      variant="signup"
      title="Create your account"
      subtitle="Build a polished resume with a live preview and export to PDF in seconds."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="email"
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
          <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
            placeholder="At least 6 characters"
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
              Creating account…
            </span>
          ) : (
            'Sign up'
          )}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-indigo-800 underline decoration-indigo-300/70 underline-offset-2 hover:text-indigo-950"
        >
          Log in
        </Link>
      </p>
    </AuthPageLayout>
  );
}
