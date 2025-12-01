export const TagSelector = ({ options, selected, onChange }) => {
  const toggleTag = (tag) => {
    if (selected.includes(tag)) {
      onChange(selected.filter((item) => item !== tag));
    } else {
      onChange([...selected, tag]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          type="button"
          key={option}
          onClick={() => toggleTag(option)}
          className={`rounded-full border px-3 py-1 text-sm ${
            selected.includes(option)
              ? 'border-brand bg-brand/10 text-brand'
              : 'border-slate-200 text-slate-600'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

