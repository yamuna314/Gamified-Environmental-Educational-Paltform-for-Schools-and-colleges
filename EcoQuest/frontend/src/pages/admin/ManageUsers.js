import React, { useEffect, useState } from 'react';
import { Table, Button, Badge, Form } from 'react-bootstrap';
import { toast } from 'react-toastify';
import DashboardLayout from '../../components/common/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getAllUsers, deactivateUser, activateUser, deleteUser } from '../../api/adminApi';
import { adminSidebarItems } from './adminSidebarItems';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState('ALL');

  const load = () => {
    setLoading(true);
    getAllUsers().then((res) => setUsers(res.data.data)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const toggleStatus = async (user) => {
    if (user.isActive) {
      await deactivateUser(user.id);
      toast.info(`${user.fullName} deactivated`);
    } else {
      await activateUser(user.id);
      toast.success(`${user.fullName} activated`);
    }
    load();
  };

  const handleDelete = async (user) => {
    if (!window.confirm(`Delete user ${user.fullName}? This cannot be undone.`)) return;
    await deleteUser(user.id);
    toast.success('User deleted');
    load();
  };

  const filtered = roleFilter === 'ALL' ? users : users.filter((u) => u.role === roleFilter);

  return (
    <DashboardLayout sidebarItems={adminSidebarItems}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Manage Users</h3>
        <Form.Select style={{ width: 200 }} value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
          <option value="ALL">All Roles</option>
          <option value="ADMIN">Admin</option>
          <option value="TEACHER">Teacher</option>
          <option value="STUDENT">Student</option>
        </Form.Select>
      </div>
      {loading ? <LoadingSpinner /> : (
        <Table hover responsive className="card-eco">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Points</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id}>
                <td>{u.fullName}</td><td>{u.email}</td>
                <td><Badge bg="info">{u.role}</Badge></td>
                <td>{u.totalPoints}</td>
                <td><Badge bg={u.isActive ? 'success' : 'secondary'}>{u.isActive ? 'Active' : 'Inactive'}</Badge></td>
                <td>
                  <Button size="sm" variant={u.isActive ? 'outline-warning' : 'outline-success'} className="me-2" onClick={() => toggleStatus(u)}>
                    {u.isActive ? 'Deactivate' : 'Activate'}
                  </Button>
                  <Button size="sm" variant="outline-danger" onClick={() => handleDelete(u)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </DashboardLayout>
  );
};

export default ManageUsers;
