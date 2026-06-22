import React, { useState, useEffect } from 'react';

const DEPARTMENTS = ['Engineering', 'Product', 'Design', 'HR', 'Finance', 'Marketing', 'Sales', 'Operations'];
const STATUSES = ['Active', 'On Leave', 'Inactive'];

const EMPTY_FORM = {
  firstName: '', lastName: '', email: '', phone: '',
  department: '', role: '', status: 'Active', joinDate: '', salary: '',
};

const EmployeeForm = ({ employee, onSubmit, onClose, loading }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (employee) {
      setForm({ ...employee, salary: employee.salary?.toString() || '' });
    } else {
      setForm({ ...EMPTY_FORM, joinDate: new Date().toISOString().split('T')[0] });
    }
  }, [employee]);

  const validate = () => {
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = 'Required';
    if (!form.lastName.trim()) errs.lastName = 'Required';
    if (!form.email.trim()) errs.email = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email';
    if (!form.department) errs.department = 'Required';
    if (!form.role.trim()) errs.role = 'Required';
    if (form.salary && isNaN(Number(form.salary))) errs.salary = 'Must be a number';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit({ ...form, salary: Number(form.salary) || 0 });
  };

  const Field = ({ name, label, type = 'text', required, children }) => (
    <div className={`form-field ${errors[name] ? 'form-field--error' : ''}`}>
      <label className="form-label">{label}{required && <span className="required">*</span>}</label>
      {children || (
        <input
          type={type}
          name={name}
          value={form[name]}
          onChange={handleChange}
          className="form-input"
          placeholder={label}
        />
      )}
      {errors[name] && <span className="form-error">{errors[name]}</span>}
    </div>
  );

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal__header">
          <h2 className="modal__title">{employee ? 'Edit Employee' : 'Add New Employee'}</h2>
          <button className="modal__close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal__body">
          <div className="form-grid">
            <Field name="firstName" label="First Name" required />
            <Field name="lastName" label="Last Name" required />
            <Field name="email" label="Email Address" type="email" required />
            <Field name="phone" label="Phone Number" type="tel" />
            <Field name="department" label="Department" required>
              <select name="department" value={form.department} onChange={handleChange} className="form-input">
                <option value="">Select department</option>
                {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
              </select>
            </Field>
            <Field name="role" label="Job Title" required />
            <Field name="status" label="Status">
              <select name="status" value={form.status} onChange={handleChange} className="form-input">
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </Field>
            <Field name="joinDate" label="Join Date" type="date" />
            <Field name="salary" label="Annual Salary (₹)" />
          </div>

          <div className="modal__footer">
            <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn--primary" disabled={loading}>
              {loading ? 'Saving…' : employee ? 'Save Changes' : 'Add Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;
