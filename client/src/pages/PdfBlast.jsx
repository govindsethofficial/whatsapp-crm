import { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { PdfBlastForm } from '../components/PdfBlastForm';
import { sendPdfMessageRequest } from '../services/whatsappService';
import { useToast } from '../context/ToastContext';

export const PdfBlastPage = () => {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async ({ phoneNumbers, files, caption }) => {
    if (!files.length) {
      addToast({ type: 'error', message: 'Select at least one PDF' });
      return;
    }
    setLoading(true);
    try {
      await sendPdfMessageRequest({ phoneNumbers, files, caption });
      addToast({ type: 'success', message: 'PDFs queued' });
    } catch (error) {
      addToast({
        type: 'error',
        message: error.response?.data?.message || 'PDF send failed'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <section className="space-y-2">
        <h1 className="text-2xl font-semibold text-slate-900">Bulk PDF Push</h1>
        <p className="text-sm text-slate-500">
          Upload up to five PDFs and broadcast across 300 numbers.
        </p>
      </section>
      <PdfBlastForm onSubmit={handleSubmit} loading={loading} />
    </DashboardLayout>
  );
};

