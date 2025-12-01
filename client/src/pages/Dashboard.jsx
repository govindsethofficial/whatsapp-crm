import { useEffect, useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { StatCard } from '../components/StatCard';
import { fetchDashboardStats } from '../services/dashboardService';
import { useToast } from '../context/ToastContext';
import { formatDate } from '../utils/formatters';

export const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const { addToast } = useToast();

  useEffect(() => {
    const loadStats = async () => {
      try {
        const response = await fetchDashboardStats();
        setStats(response.data);
      } catch (error) {
        addToast({
          type: 'error',
          message: error.response?.data?.message || 'Failed to load stats'
        });
      }
    };
    loadStats();
  }, [addToast]);

  return (
    <DashboardLayout>
      <section>
        <h1 className="text-2xl font-semibold text-slate-900">
          Control Tower
        </h1>
        <p className="text-sm text-slate-500">
          Monitor contacts, messages, and follow-ups
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <StatCard label="Contacts" value={stats?.totalContacts || 0} />
        <StatCard label="Messages sent" value={stats?.totalMessages || 0} />
        <StatCard label="PDFs sent" value={stats?.totalPdfMessages || 0} />
        <StatCard
          label="Follow-ups (7d)"
          value={stats?.pendingFollowUps?.dueNextSeven || 0}
        />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-slate-900">
          Upcoming Follow-ups
        </h2>
        <div className="grid gap-4 md:grid-cols-3 mt-4">
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-sm text-slate-500">Due today</p>
            <p className="text-2xl font-semibold text-slate-900">
              {stats?.pendingFollowUps?.dueToday || 0}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-sm text-slate-500">Due tomorrow</p>
            <p className="text-2xl font-semibold text-slate-900">
              {stats?.pendingFollowUps?.dueTomorrow || 0}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-sm text-slate-500">Next 7 days</p>
            <p className="text-2xl font-semibold text-slate-900">
              {stats?.pendingFollowUps?.dueNextSeven || 0}
            </p>
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
};

