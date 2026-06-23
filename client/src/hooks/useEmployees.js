import { useState, useEffect, useCallback } from 'react';
import { employeeService } from '../services/employeeService';

export const useEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    onLeave: 0,
    inactive: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    search: '',
    department: 'All',
    status: 'All',
  });

  const fetchEmployees = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const params = {};

      if (filters.search) {
        params.search = filters.search;
      }

      if (filters.department !== 'All') {
        params.department = filters.department;
      }

      if (filters.status !== 'All') {
        params.status = filters.status;
      }

      const [empRes, statsRes] = await Promise.all([
        employeeService.getAll(params),
        employeeService.getStats(),
      ]);

      // FIX FOR RENDER API RESPONSE
      setEmployees(empRes?.data || []);

      setStats(
        statsRes?.data || {
          total: 0,
          active: 0,
          onLeave: 0,
          inactive: 0,
        }
      );
    } catch (err) {
      console.error('API Error:', err);

      setEmployees([]);
      setStats({
        total: 0,
        active: 0,
        onLeave: 0,
        inactive: 0,
      });

      setError(err.message || 'Failed to load employees');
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
    return res;
  };

  const updateEmployee = async (id, data) => {
    const res = await employeeService.update(id, data);
    await fetchEmployees();
    return res;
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