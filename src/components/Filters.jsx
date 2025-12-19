export default function Filters({ filters, setFilters }) {
  return (
    <div className="filters">
      <input
        placeholder="Search"
        onChange={e => setFilters({ ...filters, text: e.target.value })}
      />

      <select onChange={e => setFilters({ ...filters, category: e.target.value })}>
        <option value="all">All</option>
        <option value="sofa">Sofa</option>
        <option value="bed">Bed</option>
        <option value="table">Table</option>
        <option value="chair">Chair</option>
      </select>

      <select onChange={e => setFilters({ ...filters, company: e.target.value })}>
        <option value="all">All</option>
        <option value="modern">Modern</option>
        <option value="classic">Classic</option>
        <option value="kids">Kids</option>
        <option value="premium">Premium</option>
      </select>


      <input
        type="range"
        min="0"
        max="30000"
        onChange={e => setFilters({ ...filters, price: e.target.value })}
      />
    </div>
  );
};