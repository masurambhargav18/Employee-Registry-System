import React from 'react';

const DEPARTMENTS = ['All', 'Engineering', 'Product', 'Design', 'HR', 'Finance', 'Marketing', 'Sales', 'Operations'];
const STATUSES = ['All', 'Active', 'On Leave', 'Inactive'];

const FilterBar = ({ filters, onChange, onAdd }) => {
  const handleChange = (key) => (e) => onChange({ ...filters, [key]: e.target.value });

  return (
    <div className="filter-bar">
      <div className="filter-bar__search">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search by name, email, or role…"
          value={filters.search}
          onChange={handleChange('search')}
          className="search-input"
        />
        {filters.search && (
          <button className="search-clear" onClick={() => onChange({ ...filters, search: '' })}>✕</button>
        )}
      </div>

      <div className="filter-bar__controls">
        <select value={filters.department} onChange={handleChange('department')} className="filter-select">
          {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
        </select>

        <select value={filters.status} onChange={handleChange('status')} className="filter-select">
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>

        <button className="btn btn--primary" onClick={onAdd}>
          <span>+</span> Add Employee
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
