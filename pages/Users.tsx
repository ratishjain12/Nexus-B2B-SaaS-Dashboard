import React, { useState, useEffect } from 'react';
import { 
  Search, Filter, MoreHorizontal, ArrowUpDown, ChevronLeft, ChevronRight, Plus
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Skeleton from '../components/ui/Skeleton';
import { MOCK_USERS } from '../constants';
import { User, UserStatus } from '../types';

const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Simulate Fetch
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setUsers(MOCK_USERS);
      setLoading(false);
    }, 800);
  }, []);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusVariant = (status: UserStatus) => {
    switch (status) {
      case UserStatus.Active: return 'success';
      case UserStatus.Inactive: return 'neutral';
      case UserStatus.Pending: return 'warning';
      default: return 'neutral';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Customers</h1>
          <p className="text-slate-500 font-medium mt-1">Manage user access and details.</p>
        </div>
        <Button leftIcon={<Plus size={16} />}>Add Customer</Button>
      </div>

      <Card noPadding className="overflow-hidden border-none shadow-soft">
        {/* Table Toolbar */}
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between items-center bg-white">
          <div className="relative w-full sm:w-80 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
            <input
              type="text"
              placeholder="Search customers..."
              className="h-11 w-full rounded-full border border-slate-200 pl-10 pr-4 text-sm font-medium focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/10 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
             <div className="relative">
                <select 
                  className="h-11 appearance-none rounded-full border border-slate-200 bg-white pl-5 pr-10 text-sm font-bold text-slate-600 focus:outline-none focus:ring-4 focus:ring-slate-100 transition-all cursor-pointer"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Inactive">Inactive</option>
                </select>
                <Filter className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
             </div>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50/50 border-b border-slate-100 text-slate-500">
              <tr>
                <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs flex items-center gap-2 cursor-pointer hover:text-slate-700">
                  Customer <ArrowUpDown size={12} />
                </th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Role</th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Status</th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Last Active</th>
                <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 bg-white">
              {loading ? (
                // Skeletons
                Array(5).fill(0).map((_, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4"><div className="flex items-center gap-3"><Skeleton className="h-10 w-10 rounded-full" /><div className="space-y-2"><Skeleton className="h-4 w-32" /><Skeleton className="h-3 w-24" /></div></div></td>
                    <td className="px-6 py-4"><Skeleton className="h-4 w-20" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-6 w-16 rounded-full" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-4 w-24" /></td>
                    <td className="px-6 py-4 text-right"><Skeleton className="h-8 w-8 ml-auto rounded" /></td>
                  </tr>
                ))
              ) : filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="group hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img src={user.avatarUrl} alt="" className="h-10 w-10 rounded-full bg-slate-100 object-cover ring-2 ring-white shadow-sm" />
                        <div>
                          <div className="font-bold text-slate-900">{user.name}</div>
                          <div className="text-slate-500 font-medium text-xs">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 font-medium">{user.role}</td>
                    <td className="px-6 py-4">
                      <Badge variant={getStatusVariant(user.status)}>{user.status}</Badge>
                    </td>
                    <td className="px-6 py-4 text-slate-500 font-medium">{user.lastActive}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-brand-600 p-2 hover:bg-brand-50 rounded-lg transition-colors">
                        <MoreHorizontal size={20} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center gap-3">
                        <div className="h-16 w-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 mb-2">
                            <Search size={32} />
                        </div>
                        <p className="font-bold text-lg text-slate-900">No users found</p>
                        <p className="text-sm font-medium">Try adjusting your search or filters</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 bg-white">
          <div className="text-sm text-slate-500 font-medium">
            Showing <span className="font-bold text-slate-900">1-5</span> of <span className="font-bold text-slate-900">120</span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>
              <ChevronLeft size={16} />
            </Button>
            <Button variant="outline" size="sm">
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default UsersPage;