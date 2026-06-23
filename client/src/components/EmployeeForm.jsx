import React, { useState, useEffect } from 'react';

const DEPARTMENTS = [
  'Engineering',
  'Product',
  'Design',
  'HR',
  'Finance',
  'Marketing',
  'Sales',
  'Operations'
];

const STATUSES = ['Active', 'On Leave', 'Inactive'];

const EMPTY_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  department: '',
  role: '',
  status: 'Active',
  joinDate: '',
  salary: '',
};

const EmployeeForm = ({ employee, onSubmit, onClose, loading }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (employee) {
      setForm({
        ...employee,
        salary: employee.salary?.toString() || '',
      });
    } else {
      setForm({
        ...EMPTY_FORM,
        joinDate: new Date().toISOString().split('T')[0],
      });
    }
  }, [employee]);

  const validate = () => {
    const errs = {};

    if (!form.firstName.trim()) errs.firstName = 'Required';
    if (!form.lastName.trim()) errs.lastName = 'Required';

    if (!form.email.trim()) {
      errs.email = 'Required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Invalid email';
    }

    if (!form.department) errs.department = 'Required';
    if (!form.role.trim()) errs.role = 'Required';

    if (form.salary && isNaN(Number(form.salary))) {
      errs.salary = 'Must be a number';
    }

    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const errs = validate();

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    onSubmit({
      ...form,
      salary: Number(form.salary) || 0,
    });
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal">
        <div className="modal__header">
          <h2 className="modal__title">
            {employee ? 'Edit Employee' : 'Add New Employee'}
          </h2>

          <button
            type="button"
            className="modal__close"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal__body">
          <div className="form-grid">

            <div className="form-field">
              <label className="form-label">
                First Name <span className="required">*</span>
              </label>
              <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                className="form-input"
                placeholder="First Name"
              />
              {errors.firstName && (
                <span className="form-error">{errors.firstName}</span>
              )}
            </div>

            <div className="form-field">
              <label className="form-label">
                Last Name <span className="required">*</span>
              </label>
              <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                className="form-input"
                placeholder="Last Name"
              />
              {errors.lastName && (
                <span className="form-error">{errors.lastName}</span>
              )}
            </div>

            <div className="form-field">
              <label className="form-label">
                Email Address <span className="required">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="form-input"
                placeholder="Email Address"
              />
              {errors.email && (
                <span className="form-error">{errors.email}</span>
              )}
            </div>

            <div className="form-field">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="form-input"
                placeholder="Phone Number"
              />
            </div>

            <div className="form-field">
              <label className="form-label">
                Department <span className="required">*</span>
              </label>

              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                className="form-input"
              >
                <option value="">Select Department</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>

              {errors.department && (
                <span className="form-error">{errors.department}</span>
              )}
            </div>

            <div className="form-field">
              <label className="form-label">
                Job Title <span className="required">*</span>
              </label>
              <input
                type="text"
                name="role"
                value={form.role}
                onChange={handleChange}
                className="form-input"
                placeholder="Job Title"
              />
              {errors.role && (
                <span className="form-error">{errors.role}</span>
              )}
            </div>

            <div className="form-field">
              <label className="form-label">Status</label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="form-input"
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label className="form-label">Join Date</label>
              <input
                type="date"
                name="joinDate"
                value={form.joinDate}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-field">
              <label className="form-label">Annual Salary (₹)</label>
              <input
                type="number"
                name="salary"
                value={form.salary}
                onChange={handleChange}
                className="form-input"
                placeholder="Annual Salary"
              />
              {errors.salary && (
                <span className="form-error">{errors.salary}</span>
              )}
            </div>

          </div>

          <div className="modal__footer">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn--primary"
              disabled={loading}
            >
              {loading
                ? 'Saving...'
                : employee
                ? 'Save Changes'
                : 'Add Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;