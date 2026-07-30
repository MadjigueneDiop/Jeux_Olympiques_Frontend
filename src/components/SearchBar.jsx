export default function SearchBar({
  search,
  setSearch,
}) {
  return (
    <input
      type="text"
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
      placeholder="Rechercher..."
      className="
        w-full
        border
        rounded-lg
        p-3
      "
    />
  );
}