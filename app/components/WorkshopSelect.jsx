export default function WorkshopSelect({ workshops, selectedId, onChange }) {
  return (
    <div className="mb-8">
      <label className="block text-sm font-medium text-gray-700 mb-1">Select Workshop</label>
      <select
        value={selectedId || ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full max-w-md px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        {workshops.map((w) => (
          <option key={w.id} value={w.id}>
            {w.name}
          </option>
        ))}
      </select>
    </div>
  );
}