export default function SortDropdown({ sortKey, onChange }) {
  return (
    <div className="sort-container">
      <label htmlFor="sort-select">Sort by:</label>
      <select id="sort-select" value={sortKey} onChange={(e) => onChange(e.target.value)}>
        <option value="price">Price (Low to High)</option>
        <option value="vendor">Vendor (A-Z)</option>
        <option value="passengers">Passengers (High to Low)</option>
        <option value="model">Model (A-Z)</option>
      </select>
    </div>
  );
}
