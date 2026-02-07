import React from 'react';

const SearchBar = ({ value, onChange }) => {
  return (
    <input
      className="search-input"
      type="search"
      placeholder="Filter by sensor id"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
};

export default React.memo(SearchBar);
