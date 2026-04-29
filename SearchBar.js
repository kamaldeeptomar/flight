export default function SearchBar({ search, setSearch }) {
  return (
    <input
      placeholder="Search flight, origin, destination..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}