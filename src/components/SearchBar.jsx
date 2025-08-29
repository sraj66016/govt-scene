const SearchBar = ({
  searchText,
  setSearchText,
  selectedState,
  setSelectedState,
  selectedSector,
  setSelectedSector,
  states,
  sectors,
}) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search scheme..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      {/* State Dropdown */}
      <select value={selectedState} onChange={(e) => setSelectedState(e.target.value)}>
        <option value="">All States</option>
        {states.map((st, i) => (
          <option key={i} value={st}>
            {st}
          </option>
        ))}
      </select>

      {/* Sector Dropdown */}
      <select value={selectedSector} onChange={(e) => setSelectedSector(e.target.value)}>
        <option value="">All Sectors</option>
        {sectors.map((sec, i) => (
          <option key={i} value={sec}>
            {sec}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SearchBar;
