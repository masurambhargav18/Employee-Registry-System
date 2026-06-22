import { useState, useEffect, useCallback } from 'react';
import { employeeService } from '../services/employeeService';

export const useEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ search: '', department: 'All', status: 'All' });

  const fetchEmployees = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.department !== 'All') params.department = filters.department;
      if (filters.status !== 'All') params.status = filters.status;

      const [empRes, statsRes] = await Promise.all([
        employeeService.getAll(params),
        employeeService.getStats(),
      ]);
      setEmployees(empRes.data);
      setStats(statsRes.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const createEmployee = async (data) => {
    const res = await employeeService.create(data);
    await fetchEmployees();
    return res.data;
  };

  const updateEmployee = async (id, data) => {
    const res = await employeeService.update(id, data);
    await fetchEmployees();
    return res.data;
  };

  const deleteEmployee = async (id) => {
    await employeeService.delete(id);
    await fetchEmployees();
  };

  return {
    employees,
    stats,
    loading,
    error,
    filters,
    setFilters,
    createEmployee,
    updateEmployee,
    deleteEmployee,
    refetch: fetchEmployees,
  };
};
