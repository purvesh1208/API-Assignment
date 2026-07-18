import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

interface UserDetail {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  role: string;
  address: {
    street: string;
    city: string;
    zipcode: string;
    country: string;
  };
}

export const UserDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [user, setUser] = useState<UserDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserDetail = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`https://api.escuelajs.co/api/v1/users/${id}`);
        if (!response.ok) throw new Error('User profile record could not be found.');
        const data = await response.json();

        setUser({
          id: data.id.toString(),
          name: data.name || 'Anonymous User',
          email: data.email || 'N/A',
          phone: '+1 (555) 014-7892', // Inject default profile phone placeholder mapping
          avatar: data.avatar && data.avatar.includes('http') ? data.avatar : 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=250&h=250&fit=crop&crop=face',
          role: data.role || 'User',
          address: {
            street: '742 Evergreen Terrace',
            city: 'Springfield',
            zipcode: '62704',
            country: 'United States'
          }
        });
      } catch (err: any) {
        setError(err.message || 'Operational failure accessing profile index.');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchUserDetail();
  }, [id]);

  if (loading) {
    return <div className="py-20 text-center text-sm font-medium text-slate-400">Retrieving operational profile specification...</div>;
  }

  if (error || !user) {
    return (
      <div className="max-w-md mx-auto text-center py-12 space-y-4">
        <div className="text-red-500 font-medium text-sm">{error || 'User not found'}</div>
        <button onClick={() => navigate('/users')} className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 transition-all cursor-pointer">
          Return to Directory
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/users" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">
          &larr; Back to Directory
        </Link>
        <span className="text-xs font-mono text-slate-400 bg-slate-100 px-2.5 py-1 rounded-md">UID: {user.id}</span>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600 w-full" />
        
        <div className="px-8 pb-6 relative flex flex-col sm:flex-row sm:items-end sm:space-x-6 -mt-16">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-md bg-slate-100 flex-shrink-0">
            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
          </div>
          <div className="mt-4 sm:mt-0 pb-2 space-y-1">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{user.name}</h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 capitalize">
              {user.role}
            </span>
          </div>
        </div>

        <div className="border-t border-slate-100 p-8 divide-y divide-slate-100 text-sm">
          <div className="py-4 flex flex-col sm:flex-row justify-between first:pt-0">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 sm:w-1/3">Full Identity Name</span>
            <span className="font-semibold text-slate-800 sm:w-2/3">{user.name}</span>
          </div>
          <div className="py-4 flex flex-col sm:flex-row justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 sm:w-1/3">Email Address</span>
            <span className="font-mono text-slate-600 sm:w-2/3">{user.email}</span>
          </div>
          <div className="py-4 flex flex-col sm:flex-row justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 sm:w-1/3">Phone Vector</span>
            <span className="text-slate-700 sm:w-2/3">{user.phone}</span>
          </div>
          <div className="py-4 flex flex-col sm:flex-row justify-between last:pb-0">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 sm:w-1/3">Physical Address</span>
            <div className="text-slate-700 sm:w-2/3 space-y-0.5">
              <p className="font-medium text-slate-800">{user.address.street}</p>
              <p className="text-slate-500">{user.address.city}, {user.address.zipcode}</p>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide mt-1">{user.address.country}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;