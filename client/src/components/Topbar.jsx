import { useAuthContext } from '../context/AuthContext';

export const Topbar = () => {
  const { user, logout } = useAuthContext();

  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-white">
      <div>
        <p className="text-sm text-slate-500">Signed in as</p>
        <p className="font-semibold text-slate-900">
          {user?.name} • {user?.role}
        </p>
      </div>
      <button
        type="button"
        onClick={logout}
        className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
      >
        Logout
      </button>
    </header>
  );
};

