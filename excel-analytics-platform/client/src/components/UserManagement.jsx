import React, { useEffect, useState } from 'react';
import { adminAPI } from '../utils/api';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await adminAPI.getUsers();
      setUsers(response.data);
    } catch (err) {
      setError('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await adminAPI.deleteUser(userId);
      fetchUsers(); // Refresh the list
    } catch (err) {
      setError('Failed to delete user');
    }
  };

  const disableUser = async (userId) => {
    try {
      await adminAPI.disableUser(userId);
      fetchUsers();
    } catch (err) {
      setError('Failed to disable user');
    }
  };

  const enableUser = async (userId) => {
    try {
      await adminAPI.enableUser(userId);
      fetchUsers();
    } catch (err) {
      setError('Failed to enable user');
    }
  };

  const handleView = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedUser(null);
  };

  if (loading) return <div>Loading users...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="user-management">
      <h3>User Management</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Profession</th>
            <th>Role</th>
            <th>Status</th>
            <th>Registered</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.profession || '-'}</td>
              <td>{user.role}</td>
              <td>{user.disabled ? 'Disabled' : 'Active'}</td>
              <td>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '-'}</td>
              <td style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => handleView(user)}>View</button>
                <button onClick={() => deleteUser(user._id)}>Delete</button>
                {user.disabled ? (
                  <button onClick={() => enableUser(user._id)}>Enable</button>
                ) : (
                  <button onClick={() => disableUser(user._id)}>Disable</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* User Details Modal */}
      {showModal && selectedUser && (
        <div className="user-modal-overlay" onClick={closeModal}>
          <div className="user-modal" onClick={e => e.stopPropagation()}>
            <h4>User Details</h4>
            <ul>
              <li><strong>Name:</strong> {selectedUser.name}</li>
              <li><strong>Email:</strong> {selectedUser.email}</li>
              <li><strong>Profession:</strong> {selectedUser.profession || '-'}</li>
              <li><strong>Role:</strong> {selectedUser.role}</li>
              <li><strong>Status:</strong> {selectedUser.disabled ? 'Disabled' : 'Active'}</li>
              <li><strong>Registered:</strong> {selectedUser.createdAt ? new Date(selectedUser.createdAt).toLocaleString() : '-'}</li>
              <li><strong>User ID:</strong> {selectedUser._id}</li>
            </ul>
            <button onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement; 