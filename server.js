const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory data store (replace with a real DB in production)
let employees = [
  {
    id: uuidv4(),
    firstName: 'Priya',
    lastName: 'Sharma',
    email: 'priya.sharma@company.com',
    phone: '+91 98765 43210',
    department: 'Engineering',
    role: 'Senior Software Engineer',
    status: 'Active',
    joinDate: '2021-03-15',
    salary: 1850000,
    avatar: 'PS',
  },
  {
    id: uuidv4(),
    firstName: 'Rahul',
    lastName: 'Mehta',
    email: 'rahul.mehta@company.com',
    phone: '+91 87654 32109',
    department: 'Product',
    role: 'Product Manager',
    status: 'Active',
    joinDate: '2020-07-01',
    salary: 2100000,
    avatar: 'RM',
  },
  {
    id: uuidv4(),
    firstName: 'Ananya',
    lastName: 'Reddy',
    email: 'ananya.reddy@company.com',
    phone: '+91 76543 21098',
    department: 'Design',
    role: 'UI/UX Designer',
    status: 'Active',
    joinDate: '2022-01-10',
    salary: 1400000,
    avatar: 'AR',
  },
  {
    id: uuidv4(),
    firstName: 'Vikram',
    lastName: 'Nair',
    email: 'vikram.nair@company.com',
    phone: '+91 65432 10987',
    department: 'Engineering',
    role: 'DevOps Engineer',
    status: 'On Leave',
    joinDate: '2019-11-20',
    salary: 1600000,
    avatar: 'VN',
  },
  {
    id: uuidv4(),
    firstName: 'Sneha',
    lastName: 'Gupta',
    email: 'sneha.gupta@company.com',
    phone: '+91 54321 09876',
    department: 'HR',
    role: 'HR Manager',
    status: 'Active',
    joinDate: '2018-05-14',
    salary: 1250000,
    avatar: 'SG',
  },
  {
    id: uuidv4(),
    firstName: 'Arjun',
    lastName: 'Patel',
    email: 'arjun.patel@company.com',
    phone: '+91 43210 98765',
    department: 'Finance',
    role: 'Financial Analyst',
    status: 'Inactive',
    joinDate: '2023-02-28',
    salary: 1100000,
    avatar: 'AP',
  },
];

// GET all employees (with optional search & filter)
app.get('/api/employees', (req, res) => {
  const { search, department, status } = req.query;
  let result = [...employees];

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (e) =>
        e.firstName.toLowerCase().includes(q) ||
        e.lastName.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.role.toLowerCase().includes(q)
    );
  }
  if (department && department !== 'All') {
    result = result.filter((e) => e.department === department);
  }
  if (status && status !== 'All') {
    result = result.filter((e) => e.status === status);
  }

  res.json({ success: true, count: result.length, data: result });
});

// GET single employee
app.get('/api/employees/:id', (req, res) => {
  const employee = employees.find((e) => e.id === req.params.id);
  if (!employee) {
    return res.status(404).json({ success: false, message: 'Employee not found' });
  }
  res.json({ success: true, data: employee });
});

// POST create employee
app.post('/api/employees', (req, res) => {
  const { firstName, lastName, email, phone, department, role, status, joinDate, salary } = req.body;

  if (!firstName || !lastName || !email || !department || !role) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  if (employees.find((e) => e.email === email)) {
    return res.status(409).json({ success: false, message: 'Email already exists' });
  }

  const newEmployee = {
    id: uuidv4(),
    firstName,
    lastName,
    email,
    phone: phone || '',
    department,
    role,
    status: status || 'Active',
    joinDate: joinDate || new Date().toISOString().split('T')[0],
    salary: Number(salary) || 0,
    avatar: `${firstName[0]}${lastName[0]}`.toUpperCase(),
  };

  employees.push(newEmployee);
  res.status(201).json({ success: true, data: newEmployee });
});

// PUT update employee
app.put('/api/employees/:id', (req, res) => {
  const idx = employees.findIndex((e) => e.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ success: false, message: 'Employee not found' });
  }

  const { firstName, lastName, email } = req.body;
  if (email && email !== employees[idx].email) {
    const duplicate = employees.find((e) => e.email === email && e.id !== req.params.id);
    if (duplicate) {
      return res.status(409).json({ success: false, message: 'Email already in use' });
    }
  }

  employees[idx] = {
    ...employees[idx],
    ...req.body,
    id: employees[idx].id,
    avatar:
      firstName && lastName
        ? `${firstName[0]}${lastName[0]}`.toUpperCase()
        : employees[idx].avatar,
  };

  res.json({ success: true, data: employees[idx] });
});

// DELETE employee
app.delete('/api/employees/:id', (req, res) => {
  const idx = employees.findIndex((e) => e.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ success: false, message: 'Employee not found' });
  }
  const deleted = employees.splice(idx, 1)[0];
  res.json({ success: true, data: deleted });
});

// GET stats
app.get('/api/stats', (req, res) => {
  const departments = [...new Set(employees.map((e) => e.department))];
  const stats = {
    total: employees.length,
    active: employees.filter((e) => e.status === 'Active').length,
    onLeave: employees.filter((e) => e.status === 'On Leave').length,
    inactive: employees.filter((e) => e.status === 'Inactive').length,
    byDepartment: departments.map((dept) => ({
      name: dept,
      count: employees.filter((e) => e.department === dept).length,
    })),
  };
  res.json({ success: true, data: stats });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📋 API endpoints:`);
  console.log(`   GET    /api/employees`);
  console.log(`   GET    /api/employees/:id`);
  console.log(`   POST   /api/employees`);
  console.log(`   PUT    /api/employees/:id`);
  console.log(`   DELETE /api/employees/:id`);
  console.log(`   GET    /api/stats`);
});

module.exports = app;
