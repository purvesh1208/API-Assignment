import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Eye, Edit2, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import UserForm from '../components/UserForm';

export const UserList: React.FC = () => {
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);

  const [users, setUsers] = useState([
    { id: '1', name: 'Jhon', email: 'jhon@mail.com', phone: '+1 (555) 019-2834', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&fit=crop&crop=face' },
    { id: '2', name: 'Maria', email: 'maria@mail.com', phone: '+1 (555) 019-2834', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&fit=crop&crop=face' },
    { id: '3', name: 'Admin', email: 'admin@mail.com', phone: '+1 (555) 019-2834', avatar: '' },
    { id: '7', name: 'Tony Ramirez', email: 'banksjoseph@example.com', phone: '+1 (555) 019-2834', avatar: '' },
    { id: '10', name: 'Nicolas', email: 'nico@gmail.com', phone: '+1 (555) 019-2834', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&fit=crop&crop=face' },
    { id: '11', name: 'MisterTest', email: 'test@test.com', phone: '+1 (555) 019-2834', avatar: '' }
  ]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setLoading(true);
    setTimeout(() => setLoading(false), 300);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this user entry?')) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  const handleFormSubmit = (data: any) => {
    if (editingUser) {
      setUsers(users.map((u) => (u.id === editingUser.id ? { ...u, ...data } : u)));
    } else {
      const newUser = {
        id: String(Date.now()).slice(-4),
        ...data,
        avatar: '',
      };
      setUsers([newUser, ...users]);
    }
    setIsOpen(false);
    setEditingUser(null);
  };

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="manage-banner-card">
        <div className="directory-header">
          <div>
            <h1 className="directory-title">User Directory</h1>
            <p className="directory-subtitle">Maintain, structure, and verify global user profiles.</p>
          </div>
          <button
            onClick={() => {
              setEditingUser(null);
              setIsOpen(true);
            }}
            className="btn-add-user"
          >
            <Plus size={18} />
            <span>Add New User</span>
          </button>
        </div>
      

        <div className="search-container">
          <div className="input-container">
            <div className="input-icon">
              <Search size={18} />
            </div>
            <input
              type="text"
              className="input-field has-icon"
              placeholder="Search records by name or email..."
              value={search}
              onChange={handleSearchChange}
            />
          </div>
        </div>
      </div>

      <div className="table-card">
        {loading ? (
          <div className="loading-state-container">
            <div className="spinner"></div>
            <span>Querying directory database...</span>
          </div>
        ) : (
          <table className="user-table">
            <thead>
              <tr>
                <th>Profile</th>
                <th>Identity Details</th>
                <th>Communication String</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => {
                const initials = user.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .substring(0, 2)
                  .toUpperCase();

                return (
                  <tr key={user.id}>
                    <td>
                      <div className="avatar-container">
                        {user.avatar ? (
                          <img src={user.avatar} alt={user.name} className="avatar-img" />
                        ) : (
                          <span>{initials}</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <div className="user-name">{user.name}</div>
                      <div className="user-uid">User ID: {user.id}</div>
                    </td>
                    <td>
                      <div className="user-email">{user.email}</div>
                      <div className="user-phone">{user.phone}</div>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <Link to={`/users/${user.id}`} className="btn-icon-action" title="View">
                          <Eye size={16} />
                        </Link>
                        <button
                          onClick={() => {
                            setEditingUser(user);
                            setIsOpen(true);
                          }}
                          className="btn-icon-action"
                          title="Edit"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="btn-icon-action delete"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}

        <div className="pagination-container">
          <span className="pagination-text">Page 1 of 1</span>
          <div className="pagination-controls">
            <button className="pagination-btn" disabled>
              <ChevronLeft size={16} />
            </button>
            <button className="pagination-btn" disabled>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <UserForm
          initialData={editingUser}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setIsOpen(false);
            setEditingUser(null);
          }}
          title={editingUser ? 'Update Profile Settings' : 'Create New User Entry'}
        />
      )}
    </div>
  );
};

export default UserList;