import { formatDate } from '../utils/formatters';

export const ContactsTable = ({ contacts, onTagEdit, onFollowUpEdit }) => (
  <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
    <table className="min-w-full divide-y divide-slate-200 text-sm">
      <thead className="bg-slate-50">
        <tr>
          <th className="px-4 py-2 text-left font-medium text-slate-600">
            Name
          </th>
          <th className="px-4 py-2 text-left font-medium text-slate-600">
            Phone
          </th>
          <th className="px-4 py-2 text-left font-medium text-slate-600">
            Tags
          </th>
          <th className="px-4 py-2 text-left font-medium text-slate-600">
            Follow-up
          </th>
          <th className="px-4 py-2 text-left font-medium text-slate-600">
            Notes
          </th>
          <th className="px-4 py-2 text-left font-medium text-slate-600">
            Actions
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {contacts.map((contact) => (
          <tr key={contact._id}>
            <td className="px-4 py-3">
              <p className="font-medium text-slate-900">{contact.name || '—'}</p>
              <p className="text-xs text-slate-500">{contact.status}</p>
            </td>
            <td className="px-4 py-3">{contact.phoneNumber}</td>
            <td className="px-4 py-3">
              <div className="flex flex-wrap gap-1">
                {contact.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full bg-brand/10 px-2 py-0.5 text-xs text-brand"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </td>
            <td className="px-4 py-3">{formatDate(contact.followUpDate)}</td>
            <td className="px-4 py-3">{contact.notes || '—'}</td>
            <td className="px-4 py-3 space-x-2">
              <button
                type="button"
                onClick={() => onTagEdit(contact)}
                className="text-brand text-sm"
              >
                Tags
              </button>
              <button
                type="button"
                onClick={() => onFollowUpEdit(contact)}
                className="text-brand text-sm"
              >
                Follow-up
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

