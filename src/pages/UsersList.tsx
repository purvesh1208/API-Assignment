import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useDebounce from '../hooks/useDebounce';
import UserForm from '../components/UserForm';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
}

export const UsersList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isOpenM, setIsOpenM] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

 
  const debouncedSearch = useDebounce(search, 500);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      
     
      let url = `https://api.escuelajs.co/api/v1/users?limit=20&offset=${(page - 1) * 20}`;
      if (debouncedSearch) {
        url = `https://api.escuelajs.co/api/v1/users?name=${encodeURIComponent(debouncedSearch)}`;
      }

      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to retrieve system user index.');
      const data = await response.json();

      const mappedUsers = data.map((item: any) => ({
        id: item.id.toString(),
        name: item.name || 'Anonymous User',
        email: item.email || 'N/A',
        phone: item.phone || 'Not Registered',
        avatar: item.avatar && item.avatar.includes('http') ? item.avatar : 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
      }));

      setUsers(mappedUsers);
      setTotalPages(debouncedSearch ? 1 : 3); 
    } catch (err: any) {
      setError(err.message || 'An unexpected operational fault occurred.');
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchUsers();
  }, [page, debouncedSearch]);

 
  const filteredUsers = users.filter((user) => {
    const query = debouncedSearch.toLowerCase();
    return (
      user.name.toLowerCase().includes(query) || 
      user.email.toLowerCase().includes(query)
    );
  });

  const handleDelete = (id: string) => {
    if (window.confirm('Are you absolutely certain you wish to purge this user?')) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
    }
  };

  const handleFormSubmit = (formData: any) => {
    if (editingUser) {
      setUsers((prev) => prev.map((u) => (u.id === editingUser.id ? { ...u, ...formData } : u)));
    } else {
      const newUser: User = {
        id: Math.random().toString(36).substring(2, 9),
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
        ...formData
      };
      setUsers((prev) => [newUser, ...prev]);
    }
    setIsOpenM(false);
    setEditingUser(null);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
     
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-950 tracking-tight">User Directory</h1>
          <p className="text-sm text-slate-500 mt-1">Maintain, structure, and verify connected global user profiles.</p>
        </div>
        <button
          onClick={() => { setEditingUser(null); setIsOpenM(true); }}
          className="inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-all transform active:scale-95 cursor-pointer"
        >
          Add New User
        </button>
      </div>

     
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      
        <div className="p-4 bg-slate-50/70 border-b border-slate-200">
          <div className="max-w-md relative">
            <input
              type="text"
              placeholder="Search records by name or email..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                if (page !== 1) setPage(1); 
              }}
              className="w-full px-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center text-sm font-medium text-slate-400 animate-pulse">
            Querying directory database...
          </div>
        ) : error ? (
          <div className="py-20 text-center text-sm font-medium text-red-500">{error}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left border-collapse table-fixed">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider w-[12%]">Profile</th>
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider w-[38%]">Identity Details</th>
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider w-[30%]">Communication String</th>
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right w-[20%]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150">
               
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-16 text-center">
                      <div className="text-slate-400 font-medium text-sm">No users found</div>
                      <p className="text-xs text-slate-400 mt-1">No profiles match the criteria "{debouncedSearch}"</p>
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                 
                    <td className="p-4 align-middle">
                      <Link 
                        to={`/users/${user.id}`} 
                        className="group block hover:text-indigo-600 transition-colors cursor-pointer"
                      >
                        <div className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 truncate">
                          {user.name}
                        </div>
                        <div className="text-xs text-slate-400 font-mono mt-0.5">
                          UID: {user.id}
                        </div>
                      </Link>
                    </td>
                      <td className="p-4 align-middle">
                        <div className="text-sm font-semibold text-slate-900 truncate">{user.name}</div>
                        <div className="text-xs text-slate-400 font-mono mt-0.5">UID: {user.id}</div>
                      </td>
                      <td className="p-4 align-middle">
                        <div className="text-sm text-slate-700 truncate font-mono">{user.email}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{user.phone}</div>
                      </td>
                      <td className="p-4 text-right space-x-2 whitespace-nowrap align-middle">
                        <Link 
                          to={`/users/${user.id}`} 
                          className="inline-flex items-center px-2.5 py-1.5 border border-slate-200 text-xs font-semibold rounded-lg text-slate-700 bg-white hover:bg-slate-50 transition-all"
                        >
                          View
                        </Link>
                        <button
                          onClick={() => { setEditingUser(user); setIsOpenM(true); }}
                          className="inline-flex items-center px-2.5 py-1.5 text-xs font-semibold rounded-lg text-amber-700 bg-amber-50 hover:bg-amber-100 transition-all cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="inline-flex items-center px-2.5 py-1.5 text-xs font-semibold rounded-lg text-red-700 bg-red-50 hover:bg-red-100 transition-all cursor-pointer"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        
        {!debouncedSearch && (
          <div className="p-4 border-t border-slate-200 flex items-center justify-between bg-slate-50/50">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white transition-all shadow-sm cursor-pointer"
            >
              Previous
            </button>
            <span className="text-xs font-medium text-slate-500">Page {page} of {totalPages}</span>
            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white transition-all shadow-sm cursor-pointer"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {isOpenM && (
        <UserForm
          initialData={editingUser || null}
          onSubmit={handleFormSubmit}
          onCancel={() => { setIsOpenM(false); setEditingUser(null); }}
          title={editingUser ? 'Update Profile Settings' : 'Create New User Entry'}
        />
      )}
    </div>
  );
};

export default UsersList;