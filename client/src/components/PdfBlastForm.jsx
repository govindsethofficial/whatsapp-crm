import { useState } from 'react';
import { FileUploadZone } from './FileUploadZone';

export const PdfBlastForm = ({ onSubmit, loading }) => {
  const [numbers, setNumbers] = useState('');
  const [files, setFiles] = useState([]);
  const [caption, setCaption] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const phoneNumbers = numbers
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    onSubmit({ phoneNumbers, files, caption });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5"
    >
      <FileUploadZone
        label="Upload up to 5 PDFs"
        accept="application/pdf"
        multiple
        onFiles={setFiles}
      />
      {files.length > 0 && (
        <p className="text-sm text-slate-600">
          Selected files: {files.map((file) => file.name).join(', ')}
        </p>
      )}
      <div>
        <label className="text-sm font-medium text-slate-700">
          Phone numbers (100-300)
        </label>
        <textarea
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          rows={4}
          value={numbers}
          onChange={(e) => setNumbers(e.target.value)}
        />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700">Caption</label>
        <input
          type="text"
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-50"
        disabled={loading}
      >
        {loading ? 'Sending PDFs...' : 'Send PDFs'}
      </button>
    </form>
  );
};

