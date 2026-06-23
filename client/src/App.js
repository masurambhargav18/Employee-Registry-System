import React, { useState, useCallback } from 'react';
import { useEmployees } from './hooks/useEmployees';
import StatsBar from './components/StatsBar';
import FilterBar from './components/FilterBar';
import EmployeeCard from './components/EmployeeCard';
import EmployeeForm from './components/EmployeeForm';
import ConfirmDelete from './components/ConfirmDelete';
import Toast from './components/Toast';
import './App.css';

export default function App() {
  const {
    employees,
    stats,
    loading,
    error,
    filters,
    setFilters,
    createEmployee,
    updateEmployee,
    deleteEmployee,
  } = useEmployees();

  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({
      message,
      type,
      key: Date.now(),
    });
  }, []);

  const handleCreate = () => {
    setEditTarget({});
  };

  const handleEdit = (employee) => {
    setEditTarget(employee);
  };

  const handleDelete = (employee) => {
    setDeleteTarget(employee);
  };

  const handleFormSubmit = async (data) => {
    try {
      setActionLoading(true);

      if (editTarget?.id) {
        await updateEmployee(editTarget.id, data);
        showToast(
          `${data.firstName} ${data.lastName} updated successfully`
        );
      } else {
        await createEmployee(data);
        showToast(
          `${data.firstName} ${data.lastName} added successfully`
        );
      }

      setEditTarget(null);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    try {
      setActionLoading(true);

      await deleteEmployee(deleteTarget.id);

      showToast(
        `${deleteTarget.firstName} ${deleteTarget.lastName} removed`,
        'info'
      );

      setDeleteTarget(null);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__inner">
          <div className="app-header__brand">
            <div className="brand-logo">ER</div>

            <div>
              <h1 className="brand-title">
                Employee Registry
              </h1>
              <p className="brand-sub">
                Workforce Management System
              </p>
            </div>
          </div>

          <div className="app-header__meta">
            <span className="api-badge">REST API</span>
            <span className="api-badge api-badge--react">
              React 18
            </span>
          </div>
        </div>
      </header>

      <main className="app-main">
        <StatsBar stats={stats} />

        <FilterBar
          filters={filters}
          onChange={setFilters}
          onAdd={handleCreate}
        />

        {loading && (
          <div className="loading-state">
            <div className="spinner" />
            <p>Loading employees...</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <p>⚠️ {error}</p>
            <p className="error-hint">
              Make sure backend server is running.
            </p>
          </div>
        )}

        {!loading && !error && employees.length === 0 && (
          <div className="empty-state">
            <div className="empty-state__icon">🗂</div>
            <h3>No employees found</h3>
            <p>
              Try adjusting your filters or add a new employee.
            </p>

            <button
              className="btn btn--primary"
              onClick={handleCreate}
            >
              Add First Employee
            </button>
          </div>
        )}

        {!loading && !error && employees.length > 0 && (
          <>
            <div className="results-info">
              Showing <strong>{employees.length}</strong>{' '}
              employee
              {employees.length !== 1 ? 's' : ''}
            </div>

            <div className="employee-grid">
              {employees.map((employee) => (
                <EmployeeCard
                  key={employee.id}
                  employee={employee}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {editTarget !== null && (
        <EmployeeForm
          employee={editTarget?.id ? editTarget : null}
          onSubmit={handleFormSubmit}
          onClose={() => setEditTarget(null)}
          loading={actionLoading}
        />
      )}

      {deleteTarget && (
        <ConfirmDelete
          employee={deleteTarget}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTarget(null)}
          loading={actionLoading}
        />
      )}

      {toast && (
        <Toast
          key={toast.key}
          message={toast.message}
          type={toast.type}
          onDismiss={() => setToast(null)}
        />
      )}
    </div>
  );
}