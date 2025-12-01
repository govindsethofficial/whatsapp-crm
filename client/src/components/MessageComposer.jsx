import { useState } from 'react';

export const MessageComposer = ({ onSubmit, loading }) => {
  const [message, setMessage] = useState('');
  const [numbers, setNumbers] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const phoneNumbers = numbers
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    onSubmit({ message, phoneNumbers });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5"
    >
      <div>
        <label className="text-sm font-medium text-slate-700">Message</label>
        <textarea
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your WhatsApp message"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700">
          Phone numbers (one per line)
        </label>
        <textarea
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          rows={4}
          value={numbers}
          onChange={(e) => setNumbers(e.target.value)}
          placeholder="e.g. 919812345678"
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-50"
        disabled={loading}
      >
        {loading ? 'Sending...' : 'Send WhatsApp Message'}
      </button>
    </form>
  );
};

