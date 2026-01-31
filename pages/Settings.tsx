import React, { useState } from 'react';
import { Card, CardHeader } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { User, Lock, CreditCard, Bell } from 'lucide-react';

const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'General', icon: <User size={18} /> },
    { id: 'security', label: 'Security', icon: <Lock size={18} /> },
    { id: 'billing', label: 'Billing', icon: <CreditCard size={18} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500">Manage your account preferences and workspace.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-64 flex-shrink-0">
          <nav className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-1 overflow-x-auto pb-2 md:pb-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap
                  ${activeTab === tab.id 
                    ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200' 
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                  }
                `}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1 space-y-6">
          {activeTab === 'general' && (
            <Card>
              <CardHeader title="Profile Information" description="Update your public profile and details." />
              <div className="space-y-4 max-w-lg">
                <div className="grid gap-2">
                  <label className="text-sm font-medium text-slate-700">Display Name</label>
                  <input type="text" defaultValue="John Doe" className="h-10 rounded-md border border-slate-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium text-slate-700">Email Address</label>
                  <input type="email" defaultValue="john@nexus.com" className="h-10 rounded-md border border-slate-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium text-slate-700">Bio</label>
                  <textarea rows={4} className="rounded-md border border-slate-300 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" defaultValue="Senior Product Manager." />
                </div>
                <div className="pt-2">
                  <Button>Save Changes</Button>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'billing' && (
             <Card>
                <CardHeader title="Current Plan" description="Manage your subscription and billing method." />
                <div className="bg-slate-50 rounded-lg p-4 border border-slate-200 flex items-center justify-between mb-6">
                    <div>
                        <p className="font-semibold text-slate-900">Pro Plan</p>
                        <p className="text-sm text-slate-500">$29/month • Renews on Dec 12, 2024</p>
                    </div>
                    <Button variant="outline" size="sm">Manage Subscription</Button>
                </div>
                
                <h4 className="text-sm font-medium text-slate-900 mb-4">Payment Method</h4>
                <div className="flex items-center gap-4 p-3 border border-slate-200 rounded-lg mb-6">
                    <div className="h-8 w-12 bg-slate-100 rounded border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-500">VISA</div>
                    <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900">Visa ending in 4242</p>
                        <p className="text-xs text-slate-500">Expiry 12/28</p>
                    </div>
                    <Button variant="ghost" size="sm">Edit</Button>
                </div>
             </Card>
          )}

           {activeTab === 'security' && (
             <Card>
                <CardHeader title="Password" description="Ensure your account is using a long, random password." />
                <div className="space-y-4 max-w-lg mb-8">
                     <div className="grid gap-2">
                        <label className="text-sm font-medium text-slate-700">Current Password</label>
                        <input type="password" className="h-10 rounded-md border border-slate-300 px-3" />
                     </div>
                     <div className="grid gap-2">
                        <label className="text-sm font-medium text-slate-700">New Password</label>
                        <input type="password" className="h-10 rounded-md border border-slate-300 px-3" />
                     </div>
                     <Button variant="outline">Update Password</Button>
                </div>
                <div className="border-t border-slate-200 pt-6">
                     <h4 className="text-sm font-medium text-red-600 mb-2">Danger Zone</h4>
                     <p className="text-sm text-slate-500 mb-4">Permanently delete your account and all of your content.</p>
                     <Button variant="danger">Delete Account</Button>
                </div>
             </Card>
           )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;