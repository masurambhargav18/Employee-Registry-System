import React from 'react';

const ConfirmDelete = ({ employee, onConfirm, onCancel, loading }) => {
  if (!employee) return null;
  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal modal--sm">
        <div className="modal__header">
          <h2 className="modal__title">Remove Employee</h2>
          <button className="modal__close" onClick={onCancel}>✕</button>
        </div>
        <div className="modal__body confirm-body">
          <div className="confirm-icon">⚠️</div>
          <p className="confirm-text">
            Are you sure you want to remove <strong>{employee.firstName} {employee.lastName}</strong>?
            This action cannot be undone.
          </p>
        </div>
        <div className="modal__footer">
          <button className="btn btn--ghost" onClick={onCancel}>Cancel</button>
          <button className="btn btn--danger" onClick={onConfirm} disabled={loading}>
            {loading ? 'Removing…' : 'Yes, Remove'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDelete;
