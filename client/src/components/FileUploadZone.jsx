export const FileUploadZone = ({ label, accept, multiple = false, onFiles }) => {
  const handleChange = (event) => {
    const files = Array.from(event.target.files || []);
    onFiles(files);
  };

  return (
    <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-white px-6 py-10 text-center text-slate-500 cursor-pointer hover:border-brand">
      <input
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        className="hidden"
      />
      <span className="text-sm font-medium text-slate-600">{label}</span>
      <span className="text-xs text-slate-400">Click to select files</span>
    </label>
  );
};

