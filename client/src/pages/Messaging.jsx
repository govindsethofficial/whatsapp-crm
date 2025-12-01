import { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { MessageComposer } from '../components/MessageComposer';
import { sendTextMessageRequest } from '../services/whatsappService';
import { useToast } from '../context/ToastContext';

export const MessagingPage = () => {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSend = async ({ message, phoneNumbers }) => {
    setLoading(true);
    try {
      await sendTextMessageRequest({ message, phoneNumbers });
      addToast({ type: 'success', message: 'Messages queued' });
    } catch (error) {
      addToast({
        type: 'error',
        message: error.response?.data?.message || 'Failed to send messages'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <section className="space-y-2">
        <h1 className="text-2xl font-semibold text-slate-900">
          Bulk Messaging
        </h1>
        <p className="text-sm text-slate-500">
          Type, review, and dispatch WhatsApp campaigns with queue safeguards.
        </p>
      </section>
      <MessageComposer onSubmit={handleSend} loading={loading} />
    </DashboardLayout>
  );
};

