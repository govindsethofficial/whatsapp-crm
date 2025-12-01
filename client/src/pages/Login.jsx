import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const initialState = {
  email: 'admin@crm.local',
  password: 'Admin@123'
};

export const LoginPage = () => {
  const { login } = useAuthContext();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);

    // Frontend-only demo mode: no backend or password required
    const demoUser = {
      id: 'demo-user',
      name: 'Demo Admin',
      email: formData.email || 'admin@crm.local',
      role: 'admin'
    };

    login({ token: 'demo-token', user: demoUser });
    addToast({ type: 'success', message: 'Logged in (frontend-only mode)' });
    navigate('/');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl space-y-4"
      >
        <div>
          <p className="text-2xl font-semibold text-slate-900">Pulse CRM</p>
          <p className="text-sm text-slate-500">Sign in to continue</p>
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Password</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-50"
          disabled={loading}
        >
          {loading ? 'Signing in...' : 'Login'}
        </button>
      </form>
    </div>
  );
};

