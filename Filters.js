export default function Filters({ filters, setFilters }) {
  return (
    <div>
      <select
        onChange={(e) =>
          setFilters({ ...filters, status: e.target.value })
        }
      >
        <option value="">All Status</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>

      <button onClick={() => setFilters({})}>
        Clear All
      </button>
    </div>
  );
}