import React from 'react';

function FilterBar({
  bloodGroups,
  selectedBloodGroup,
  onBloodGroupChange,
  searchCity,
  onSearchChange,
  sortByAvailability,
  onSortChange,
}) {
  return (
    <div className="filterBar">
      <div className="filterGroup">
        <label htmlFor="bloodGroup">Blood Group :</label>
        <select id="bloodGroup" value={selectedBloodGroup} onChange={onBloodGroupChange}>
          <option value="All">All</option>
          {bloodGroups.map(bg => (
            <option key={bg} value={bg}>{bg}</option>
          ))}
        </select>
      </div>

      <div className="filterGroup">
        <label htmlFor="searchCity">Search by City :</label>
        <input
          type="text"
          id="searchCity"
          placeholder="e.g. Ahmedabad"
          value={searchCity}
          onChange={onSearchChange}
        />
      </div>

      <div className="filterGroup checkbox">
        <input
          type="checkbox"
          id="sortAvailable"
          checked={sortByAvailability}
          onChange={onSortChange}
        />
        <label htmlFor="sortAvailable">Show available donors first</label>
      </div>
    </div>
  );
}

export default FilterBar;