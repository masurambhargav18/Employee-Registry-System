import React from 'react';

const statusColors = {
  Active: 'green',
  'On Leave': 'amber',
  Inactive: 'red',
};

const deptColors = {
  Engineering: '#6366f1',
  Product: '#8b5cf6',
  Design: '#ec4899',
  HR: '#f59e0b',
  Finance: '#10b981',
  Marketing: '#3b82f6',
  Sales: '#ef4444',
  Operations: '#64748b',
};

const formatSalary = (n) =>
  n ? `₹${(n / 100000).toFixed(1)}L` : '—';

const EmployeeCard = ({ employee, onEdit, onDelete }) => {
  const { firstName, lastName, email, phone, department, role, status, joinDate, salary, avatar } = employee;
  const color = statusColors[status] || 'gray';
  const deptColor = deptColors[department] || '#6366f1';

  return (
    <div className="emp-card">
      <div className="emp-card__header">
        <div className="emp-card__avatar" style={{ background: `${deptColor}22`, color: deptColor }}>
          {avatar}
        </div>
        <div className="emp-card__identity">
          <h3 className="emp-card__name">{firstName} {lastName}</h3>
          <p className="emp-card__role">{role}</p>
        </div>
        <span className={`badge badge--${color}`}>{status}</span>
      </div>

      <div className="emp-card__body">
        <div className="emp-card__dept" style={{ borderColor: deptColor, color: deptColor }}>
          {department}
        </div>
        <div className="emp-card__details">
          <span className="detail-row">
            <span className="detail-icon">✉</span>
            <a href={`mailto:${email}`} className="detail-text">{email}</a>
          </span>
          {phone && (
            <span className="detail-row">
              <span className="detail-icon">📞</span>
              <span className="detail-text">{phone}</span>
            </span>
          )}
          <span className="detail-row">
            <span className="detail-icon">📅</span>
            <span className="detail-text">Joined {new Date(joinDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
          </span>
          <span className="detail-row">
            <span className="detail-icon">💰</span>
            <span className="detail-text">{formatSalary(salary)} / year</span>
          </span>
        </div>
      </div>

      <div className="emp-card__actions">
        <button className="btn btn--sm btn--ghost" onClick={() => onEdit(employee)}>Edit</button>
        <button className="btn btn--sm btn--danger" onClick={() => onDelete(employee)}>Delete</button>
      </div>
    </div>
  );
};

export default EmployeeCard;
