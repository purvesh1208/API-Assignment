import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, User, Mail, Phone, Shield, Loader2, AlertCircle } from 'lucide-react';

interface UserData {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role?: string;
}

export const UserDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSingleUser = async () => {
      if (!id) return;
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`https://api.escuelajs.co/api/v1/users/${id}`);
        if (!response.ok) {
          throw new Error('User record not found on server.');
        }
        const data = await response.json();

        setUserData({
          id: data.id.toString(),
          name: data.name || 'Anonymous User',
          email: data.email || 'N/A',
          phone: data.phone || '+1 (555) 019-2834',
          avatar: data.avatar?.includes('http')
            ? data.avatar
            : 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
          role: data.role || 'Customer',
        });
      } catch (err: any) {
        setError(err.message || 'Unable to load user details.');
      } finally {
        setLoading(false);
      }
    };

    fetchSingleUser();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-3">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
        <p className="text-sm text-slate-500 font-medium">Fetching user profile...</p>
      </div>
    );
  }

  if (error || !userData) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 bg-white border border-slate-200 rounded-2xl shadow-sm text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-500 mx-auto flex items-center justify-center">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-slate-900">User Record Details Unavailable</h3>
          <p className="text-sm text-slate-500">
            {error || 'The requested user profile could not be located.'}
          </p>
        </div>
        <button
          onClick={() => navigate('/users')}
          className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-colors shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Directory</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top Header / Back link */}
      <div className="flex items-center justify-between">
        <Link
          to="/users"
          className="inline-flex items-center space-x-2 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Directory</span>
        </Link>
        <span className="text-xs font-mono bg-slate-100 text-slate-600 px-3 py-1 rounded-full border border-slate-200">
          ID: #{userData.id}
        </span>
      </div>

      {/* Main Profile Card */}
      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
        {/* Banner */}
        <div className="h-32 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600" />

        {/* Profile Content */}
        <div className="px-6 pb-6 relative">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between -mt-16 mb-6 gap-4">
            <img
              src={userData.avatar}
              alt={userData.name}
              className="w-28 h-28 rounded-2xl object-cover border-4 border-white shadow-md bg-white"
            />
            <div className="sm:mb-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                Active Account
              </span>
            </div>
          </div>

          <div className="space-y-1 mb-6">
            <h1 className="text-2xl font-bold text-slate-900">{userData.name}</h1>
            <p className="text-sm text-slate-500">{userData.email}</p>
          </div>

          {/* User Information Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start space-x-3">
              <User className="w-5 h-5 text-indigo-500 mt-0.5" />
              <div>
                <p className="text-xs font-semibold uppercase text-slate-400">Full Name</p>
                <p className="text-sm font-medium text-slate-800">{userData.name}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start space-x-3">
              <Mail className="w-5 h-5 text-purple-500 mt-0.5" />
              <div>
                <p className="text-xs font-semibold uppercase text-slate-400">Email Address</p>
                <p className="text-sm font-medium text-slate-800">{userData.email}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start space-x-3">
              <Phone className="w-5 h-5 text-emerald-500 mt-0.5" />
              <div>
                <p className="text-xs font-semibold uppercase text-slate-400">Phone Number</p>
                <p className="text-sm font-medium text-slate-800">{userData.phone}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start space-x-3">
              <Shield className="w-5 h-5 text-amber-500 mt-0.5" />
              <div>
                <p className="text-xs font-semibold uppercase text-slate-400">Account Role</p>
                <p className="text-sm font-medium text-slate-800 capitalize">{userData.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;