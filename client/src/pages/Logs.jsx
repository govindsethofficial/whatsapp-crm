import { useEffect, useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { getMessageLogsRequest } from '../services/whatsappService';
import { formatDateTime } from '../utils/formatters';
import { useToast } from '../context/ToastContext';

export const LogsPage = () => {
  const { addToast } = useToast();
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await getMessageLogsRequest({ limit: 50 });
        setLogs(response.data.items);
      } catch (error) {
        addToast({
          type: 'error',
          message: error.response?.data?.message || 'Unable to load logs'
        });
      }
    };
    load();
  }, [addToast]);

  return (
    <DashboardLayout>
      <section className="space-y-2">
        <h1 className="text-2xl font-semibold text-slate-900">
          Conversation Log
        </h1>
        <p className="text-sm text-slate-500">
          Auditable record of every outgoing message.
        </p>
      </section>
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-2 text-left font-medium text-slate-600">
                Phone
              </th>
              <th className="px-4 py-2 text-left font-medium text-slate-600">
                Type
              </th>
              <th className="px-4 py-2 text-left font-medium text-slate-600">
                Message
              </th>
              <th className="px-4 py-2 text-left font-medium text-slate-600">
                Status
              </th>
              <th className="px-4 py-2 text-left font-medium text-slate-600">
                Timestamp
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {logs.map((log) => (
              <tr key={log._id}>
                <td className="px-4 py-3 font-medium text-slate-900">
                  {log.phoneNumber}
                </td>
                <td className="px-4 py-3">{log.messageType}</td>
                <td className="px-4 py-3">{log.messageText || 'PDF batch'}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      log.status === 'failed'
                        ? 'bg-red-50 text-red-600'
                        : 'bg-emerald-50 text-emerald-600'
                    }`}
                  >
                    {log.status}
                  </span>
                </td>
                <td className="px-4 py-3">{formatDateTime(log.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

