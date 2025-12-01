import { useEffect, useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { ContactsTable } from '../components/ContactsTable';
import { getContactsRequest } from '../services/contactService';
import { useToast } from '../context/ToastContext';

export const FollowUpsPage = () => {
  const { addToast } = useToast();
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await getContactsRequest({
          limit: 50,
          sort: 'followUpDate'
        });
        setContacts(response.data.items);
      } catch (error) {
        addToast({
          type: 'error',
          message: error.response?.data?.message || 'Failed to load follow-ups'
        });
      }
    };
    load();
  }, [addToast]);

  return (
    <DashboardLayout>
      <section className="space-y-2">
        <h1 className="text-2xl font-semibold text-slate-900">
          Follow-up Radar
        </h1>
        <p className="text-sm text-slate-500">
          Track upcoming commitments across all agents.
        </p>
      </section>
      <ContactsTable
        contacts={contacts}
        onTagEdit={() => {}}
        onFollowUpEdit={() => {}}
      />
    </DashboardLayout>
  );
};

