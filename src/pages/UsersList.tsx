import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye, Edit2, Trash2, UserPlus, ChevronLeft, ChevronRight } from 'lucide-react';
import { userService } from '../services/api';
import UserForm from '../components/UserForm';

export const UserList: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);

  const fetchUsers = async (p = page, q = search) => {
    try {
      setLoading(true);
      setError(null);
      const res: any = await userService.getUsers(p, 10, q);
      const raw = res?.data;
      const list = raw?.data?.data || raw?.data || raw?.users || (Array.isArray(raw) ? raw : []);
      setUsers(Array.isArray(list) ? list : []);
      setTotalPages(raw?.data?.totalPages || raw?.totalPages || res?.totalPages || 5);
    } catch {
      setError('Failed to load users from the server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(page, search); }, [page]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearch(val);
    setPage(1);
    const timer = setTimeout(() => fetchUsers(1, val), 400);
    return () => clearTimeout(timer);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this user entry?')) return;
    try { await userService.deleteUser(id); } catch {}
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const handleFormSubmit = async (data: any) => {
    if (editingUser) {
      try { await userService.updateUser(editingUser.id, data); } catch {}
      setUsers((prev) => prev.map((u) => (u.id === editingUser.id ? { ...u, ...data } : u)));
    } else {
      let newUser = { id: Date.now().toString(), ...data, avatar: '' };
      try {
        const res: any = await userService.createUser(data);
        newUser = res?.data || newUser;
      } catch {}
      setUsers((prev) => [newUser, ...prev]);
    }
    setIsOpen(false);
    setEditingUser(null);
  };

  const getInitials = (n: string) => (n ? n.trim().split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase() : 'U');

  return (
    <div className="user-directory-container">
      <div className="directory-card ">
        <div className="banner-content">
          <div>
            <h2 className="directory-header-title">User Directory</h2>
            <p className="directory-subtitle">Maintain, structure, and verify global user profiles.</p>
          </div>
          <button onClick={() => { setEditingUser(null); setIsOpen(true); }} className="btn-add-new-user">
            <UserPlus size={16} /> <span>Add New User</span>
          </button>
        </div>
        <div className="search-container">
          <Search size={16} className="search-icon" />
          <input type="text" className="search-field-input" placeholder="Search records by name or email..." value={search} onChange={handleSearch} />
        </div>
      </div>

      <div className="table-card">
        {loading ? (
          <div className="loading-state-container"><div className="spinner" /><span>Querying directory database...</span></div>
        ) : error ? (
          <div className="error-container"><p>{error}</p><button onClick={() => fetchUsers()}>Retry</button></div>
        ) : (
          <>
            <div className="table-responsive">
              <table className="user-table">
                <thead>
                  <tr>
                    <th style={{ width: '15%' }}>PROFILE</th>
                    <th style={{ width: '30%' }}>IDENTITY DETAILS</th>
                    <th style={{ width: '40%' }}>COMMUNICATION STRING</th>
                    <th style={{ width: '15%', textAlign: 'right' }}>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td>
                        <div className="avatar-outer-container">
                          {u.avatar ? (
                            <img src={u.avatar} alt={u.name || u.fullName} className="avatar-img" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; (e.target as HTMLElement).nextElementSibling?.classList.remove('hidden'); }} />
                          ) : null}
                          <div className={`avatar-initials ${u.avatar ? 'hidden' : ''}`}>{getInitials(u.name || u.fullName)}</div>
                        </div>
                      </td>
                      <td>
                        <div className="user-name">{u.name || u.fullName}</div>
                        <div className="user-id">User ID: {u.id}</div>
                      </td>
                      <td>
                        <div className="user-email">{u.email}</div>
                        <div className="user-phone">{u.phone || '+1 (555) 019-2834'}</div>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div className="actions-cell-wrapper">
                          <Link to={`/users/${u.id}`} state={{ user: u }} className="btn-icon-action" title="View Profile"><Eye size={16} /></Link>
                          <button onClick={() => { setEditingUser(u); setIsOpen(true); }} className="btn-icon-action" title="Edit User"><Edit2 size={16} /></button>
                          <button onClick={() => handleDelete(u.id)} className="btn-icon-action delete" title="Delete User"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="pagination-container">
              <span className="pagination-text">Page <strong>{page}</strong> of <strong>{totalPages}</strong></span>
              <div className="pagination-controls">
                <button disabled={page <= 1} onClick={() => setPage((p) => Math.max(p - 1, 1))} className="pagination-btn"><ChevronLeft size={16} /></button>
                <button disabled={page >= totalPages} onClick={() => setPage((p) => Math.min(p + 1, totalPages))} className="pagination-btn"><ChevronRight size={16} /></button>
              </div>
            </div>
          </>
        )}
      </div>

      {isOpen && (
          <UserForm
                  initialData={editingUser}
                  onSubmit={handleFormSubmit}
                  onCancel={() => {
                    setIsOpen(false);
                    setEditingUser(null);
                  } } title={''}  />
        )}
    </div>
  );
};

export default UserList;