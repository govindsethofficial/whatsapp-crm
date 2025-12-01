import { useCallback, useEffect, useMemo, useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { FileUploadZone } from '../components/FileUploadZone';
import { ContactsTable } from '../components/ContactsTable';
import { Modal } from '../components/Modal';
import { TagSelector } from '../components/TagSelector';
import {
  uploadContactsRequest,
  getContactsRequest,
  updateTagsRequest,
  updateFollowUpRequest
} from '../services/contactService';
import { TAG_OPTIONS, STATUS_OPTIONS } from '../utils/constants';
import { useToast } from '../context/ToastContext';

export const ContactsPage = () => {
  const { addToast } = useToast();
  const [contacts, setContacts] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1 });
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedTagsContact, setSelectedTagsContact] = useState(null);
  const [selectedFollowUpContact, setSelectedFollowUpContact] = useState(null);
  const [pendingTags, setPendingTags] = useState([]);
  const [followUpForm, setFollowUpForm] = useState({
    followUpDate: '',
    status: 'follow-up',
    notes: ''
  });
  const [manualEntries, setManualEntries] = useState('');
  const [manualTag, setManualTag] = useState(TAG_OPTIONS[0]);

  const loadContacts = useCallback(
    async (page = 1) => {
      setLoading(true);
      try {
        const response = await getContactsRequest({ page, search });
        setContacts(response.data.items);
        setPagination({
          page: response.data.page,
          pages: response.data.pages,
          total: response.data.total
        });
      } catch (error) {
        addToast({
          type: 'error',
          message: error.response?.data?.message || 'Unable to load contacts'
        });
      } finally {
        setLoading(false);
      }
    },
    [addToast, search]
  );

  useEffect(() => {
    loadContacts(1);
  }, [loadContacts]);

  const handleCsvUpload = async (files) => {
    const [file] = files;
    if (!file) return;
    setLoading(true);
    try {
      await uploadContactsRequest({ file });
      addToast({ type: 'success', message: 'Contacts uploaded' });
      loadContacts(pagination.page);
    } catch (error) {
      addToast({
        type: 'error',
        message: error.response?.data?.message || 'Upload failed'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleManualUpload = async () => {
    const items = manualEntries
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((phoneNumber) => ({
        phoneNumber,
        tags: [manualTag]
      }));

    if (!items.length) return;

    setLoading(true);
    try {
      await uploadContactsRequest({ contacts: items });
      addToast({ type: 'success', message: 'Contacts added' });
      setManualEntries('');
      loadContacts(pagination.page);
    } catch (error) {
      addToast({
        type: 'error',
        message: error.response?.data?.message || 'Manual import failed'
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedTagsContact) {
      setPendingTags(selectedTagsContact.tags || []);
    }
  }, [selectedTagsContact]);

  useEffect(() => {
    if (selectedFollowUpContact) {
      setFollowUpForm({
        followUpDate: selectedFollowUpContact.followUpDate
          ? selectedFollowUpContact.followUpDate.split('T')[0]
          : '',
        status: selectedFollowUpContact.status,
        notes: selectedFollowUpContact.notes || ''
      });
    }
  }, [selectedFollowUpContact]);

  const handleTagsSave = async () => {
    if (!selectedTagsContact) return;
    try {
      await updateTagsRequest(selectedTagsContact._id, pendingTags);
      setSelectedTagsContact(null);
      loadContacts(pagination.page);
      addToast({ type: 'success', message: 'Tags updated' });
    } catch (error) {
      addToast({
        type: 'error',
        message: error.response?.data?.message || 'Unable to update tags'
      });
    }
  };

  const handleFollowUpSave = async () => {
    if (!selectedFollowUpContact) return;
    try {
      await updateFollowUpRequest(selectedFollowUpContact._id, followUpForm);
      setSelectedFollowUpContact(null);
      loadContacts(pagination.page);
      addToast({ type: 'success', message: 'Follow-up updated' });
    } catch (error) {
      addToast({
        type: 'error',
        message: error.response?.data?.message || 'Unable to update follow-up'
      });
    }
  };

  const renderPagination = useMemo(() => {
    if (pagination.pages <= 1) return null;
    return (
      <div className="flex items-center justify-between text-sm text-slate-600">
        <p>
          Page {pagination.page} of {pagination.pages}
        </p>
        <div className="space-x-2">
          <button
            type="button"
            className="rounded border border-slate-200 px-3 py-1"
            disabled={pagination.page <= 1}
            onClick={() => loadContacts(pagination.page - 1)}
          >
            Prev
          </button>
          <button
            type="button"
            className="rounded border border-slate-200 px-3 py-1"
            disabled={pagination.page >= pagination.pages}
            onClick={() => loadContacts(pagination.page + 1)}
          >
            Next
          </button>
        </div>
      </div>
    );
  }, [pagination.page, pagination.pages, loadContacts]);

  return (
    <DashboardLayout>
      <section className="space-y-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">
              Contact Desk
            </h1>
            <p className="text-sm text-slate-500">
              Upload CSVs, tag contacts, and manage follow-up cadence
            </p>
          </div>
          <div className="flex gap-2">
            <input
              type="search"
              placeholder="Search contacts"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={() => loadContacts(1)}
              className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white"
            >
              Search
            </button>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-semibold text-slate-900">
            CSV upload (50-300 numbers)
          </p>
          <FileUploadZone
            label="Drop CSV file"
            accept=".csv"
            onFiles={handleCsvUpload}
          />
        </div>
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-semibold text-slate-900">
            Manual entry (quick add)
          </p>
          <textarea
            rows={5}
            value={manualEntries}
            onChange={(e) => setManualEntries(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            placeholder="One number per line"
          />
          <div>
            <label className="text-xs font-medium text-slate-500">
              Default tag
            </label>
            <select
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              value={manualTag}
              onChange={(e) => setManualTag(e.target.value)}
            >
              {TAG_OPTIONS.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={handleManualUpload}
            className="w-full rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white"
          >
            Add contacts
          </button>
        </div>
      </section>

      <section className="space-y-4">
        {loading && <p className="text-sm text-slate-500">Loading...</p>}
        <ContactsTable
          contacts={contacts}
          onTagEdit={setSelectedTagsContact}
          onFollowUpEdit={setSelectedFollowUpContact}
        />
        {renderPagination}
      </section>

      <Modal
        open={Boolean(selectedTagsContact)}
        title="Update tags"
        onClose={() => setSelectedTagsContact(null)}
      >
        <div className="space-y-4">
          <TagSelector
            options={TAG_OPTIONS}
            selected={pendingTags}
            onChange={setPendingTags}
          />
          <button
            type="button"
            onClick={handleTagsSave}
            className="w-full rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white"
          >
            Save tags
          </button>
        </div>
      </Modal>

      <Modal
        open={Boolean(selectedFollowUpContact)}
        title="Follow-up plan"
        onClose={() => setSelectedFollowUpContact(null)}
      >
        {selectedFollowUpContact && (
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              handleFollowUpSave();
            }}
          >
            <div>
              <label className="text-sm font-medium text-slate-600">
                Follow-up date
              </label>
              <input
                type="date"
                name="followUpDate"
                value={followUpForm.followUpDate}
                onChange={(e) =>
                  setFollowUpForm((prev) => ({
                    ...prev,
                    followUpDate: e.target.value
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Status</label>
              <select
                name="status"
                value={followUpForm.status}
                onChange={(e) =>
                  setFollowUpForm((prev) => ({
                    ...prev,
                    status: e.target.value
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Notes</label>
              <textarea
                name="notes"
                rows={3}
                value={followUpForm.notes}
                onChange={(e) =>
                  setFollowUpForm((prev) => ({
                    ...prev,
                    notes: e.target.value
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white"
            >
              Save
            </button>
          </form>
        )}
      </Modal>
    </DashboardLayout>
  );
};

