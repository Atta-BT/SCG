// Dropdown.jsx
export default function Dropdown({
  label,
  icon,
  value,
  onChange,
  options,
}) {
  return (
    <div className="mb-4">
      <label className="flex items-center gap-2 mb-1 text-sm font-medium text-gray-700">
        {icon}
        {label}
      </label>

      <select
        className="w-full p-2.5 rounded-lg border bg-gray-50 text-gray-800 text-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o, i) => (
          <option key={i} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
