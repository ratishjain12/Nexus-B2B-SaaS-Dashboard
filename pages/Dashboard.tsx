import React, { useState, useEffect } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';
import { ArrowUpRight, Plus, Download, Play, Pause, Clock, CalendarDays, MoreHorizontal } from 'lucide-react';
import { Card } from '../components/ui/Card';
import Skeleton from '../components/ui/Skeleton';
import Button from '../components/ui/Button';
import { MOCK_REVENUE_DATA } from '../constants';

const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  // Custom data for the visual
  const projectStatusData = [
    { name: 'Completed', value: 41, color: '#059669' },
    { name: 'In Progress', value: 35, color: '#34d399' },
    { name: 'Pending', value: 24, color: '#e2e8f0' },
  ];

  const weeklyActivity = [
    { name: 'S', val: 30 },
    { name: 'M', val: 55 },
    { name: 'T', val: 40 },
    { name: 'W', val: 70 },
    { name: 'T', val: 50 },
    { name: 'F', val: 60 },
    { name: 'S', val: 45 },
  ];

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Dashboard</h1>
          <p className="text-slate-500 font-medium mt-1">Plan, prioritize, and accomplish your tasks with ease.</p>
        </div>
        <div className="flex gap-3">
            <Button variant="secondary" leftIcon={<Download size={16} />}>Import Data</Button>
            <Button leftIcon={<Plus size={18} />}>Add Project</Button>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Main KPI Card - Dark Emerald Color */}
        {/* Added !bg-emerald-900 to override default white background from Card component */}
        <Card className="!bg-emerald-900 border-none text-white relative overflow-hidden group shadow-xl shadow-emerald-900/20" noPadding>
          <div className="absolute top-0 right-0 p-32 bg-emerald-800 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:opacity-75 transition-opacity"></div>
          <div className="p-6 relative z-10 h-full flex flex-col justify-between min-h-[180px]">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-emerald-100 font-medium text-sm">Total Projects</p>
                <h3 className="text-4xl font-bold mt-2 text-white">24</h3>
              </div>
              <div className="bg-white/10 p-2 rounded-full backdrop-blur-sm">
                <ArrowUpRight size={20} className="text-emerald-100" />
              </div>
            </div>
            <div className="inline-flex items-center gap-2 bg-white/10 w-fit px-3 py-1.5 rounded-lg backdrop-blur-sm">
              <span className="bg-emerald-500 text-white text-[10px] font-bold px-1.5 rounded-sm">5+</span>
              <span className="text-xs font-medium text-emerald-100">Increased from last month</span>
            </div>
          </div>
        </Card>

        {/* Standard White KPI Cards */}
        <Card className="hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <p className="text-slate-500 font-medium">Ended Projects</p>
            <div className="p-2 rounded-full border border-slate-100">
               <ArrowUpRight size={16} className="text-slate-400" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-slate-900 mb-2">10</h3>
          <p className="text-xs font-medium text-green-600 flex items-center gap-1">
             <span className="bg-green-100 px-1.5 rounded text-green-700 font-bold py-0.5">+2</span> 
             <span className="text-slate-400">from last month</span>
          </p>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
           <div className="flex justify-between items-start mb-4">
            <p className="text-slate-500 font-medium">Running Projects</p>
            <div className="p-2 rounded-full border border-slate-100">
               <ArrowUpRight size={16} className="text-slate-400" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-slate-900 mb-2">12</h3>
          <p className="text-xs font-medium text-green-600 flex items-center gap-1">
             <span className="bg-green-100 px-1.5 rounded text-green-700 font-bold py-0.5">+8%</span> 
             <span className="text-slate-400">efficiency rate</span>
          </p>
        </Card>

        {/* Time Tracker Mini Card */}
        {/* Added !bg-slate-900 to override default white background */}
        <Card className="!bg-slate-900 text-white border-none relative overflow-hidden" noPadding>
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
             <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-600 rounded-full blur-3xl opacity-40"></div>
             <div className="p-6 relative z-10 flex flex-col h-full justify-between">
                <div className="flex justify-between items-center">
                    <span className="text-slate-300 text-sm font-medium">Time Tracker</span>
                    <span className="h-2 w-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.6)]"></span>
                </div>
                <div>
                    <h3 className="text-3xl font-mono font-bold tracking-wider text-white">01:24:08</h3>
                    <div className="flex gap-3 mt-4">
                        <button className="h-10 w-10 bg-white rounded-full flex items-center justify-center text-slate-900 hover:scale-105 transition-transform">
                            <Pause size={18} fill="currentColor" />
                        </button>
                        <button className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                            <div className="h-3 w-3 bg-red-500 rounded-sm"></div>
                        </button>
                    </div>
                </div>
             </div>
        </Card>
      </div>

      {/* Charts & Content Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Project Analytics (Bar Chart) */}
        <Card className="lg:col-span-2">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="text-lg font-bold text-slate-900">Project Analytics</h3>
                </div>
                <div className="flex gap-2">
                    {['1W', '1M', '3M', '1Y'].map((t, i) => (
                        <button key={t} className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${i===1 ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-100'}`}>
                            {t}
                        </button>
                    ))}
                </div>
            </div>
            <div className="h-[250px] w-full">
                {loading ? (
                    <div className="h-full w-full flex items-end gap-2">
                        {[1,2,3,4,5,6,7].map(i => <Skeleton key={i} className="flex-1 rounded-t-2xl h-1/2" />)}
                    </div>
                ) : (
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={weeklyActivity}>
                            <CartesianGrid vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} dy={10} />
                            <Tooltip cursor={{fill: '#f8fafc', radius: 8}} contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}} />
                            <Bar dataKey="val" radius={[20, 20, 20, 20]} barSize={40}>
                                {weeklyActivity.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={index === 3 ? '#064e3b' : '#cbd5e1'} /> 
                                    // Highlight Wednesday with dark brand color
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                )}
            </div>
        </Card>

        {/* Project Progress (Donut) */}
        <Card>
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold text-slate-900">Project Progress</h3>
                <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={20} /></button>
            </div>
            
            <div className="relative h-[220px] flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={projectStatusData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            startAngle={90}
                            endAngle={450}
                            stroke="none"
                            cornerRadius={10}
                        >
                            {projectStatusData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-4xl font-extrabold text-slate-900">41%</span>
                    <span className="text-xs font-semibold text-slate-400 mt-1">Project Ended</span>
                </div>
            </div>
            <div className="flex justify-center gap-4 mt-2">
                <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
                    <span className="text-xs font-bold text-slate-600">Done</span>
                </div>
                 <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-300"></span>
                    <span className="text-xs font-bold text-slate-600">In Progress</span>
                </div>
            </div>
        </Card>
      </div>
      
      {/* Bottom Section: Team & Reminders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Team Collaboration */}
          <Card>
              <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold">Team Collaboration</h3>
                  <Button variant="outline" size="sm" leftIcon={<Plus size={14} />}>Add Member</Button>
              </div>
              <div className="space-y-4">
                  {[
                      {name: "Alexandra Deff", role: "Frontend Dev", status: "Completed", img: "https://i.pravatar.cc/150?img=1"},
                      {name: "Edwin Adenike", role: "UI Designer", status: "In Progress", img: "https://i.pravatar.cc/150?img=2"},
                      {name: "Isaac Oluwatemilorun", role: "Backend Dev", status: "Pending", img: "https://i.pravatar.cc/150?img=3"},
                  ].map((member, i) => (
                      <div key={i} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-2xl transition-colors group">
                          <div className="flex items-center gap-3">
                              <img src={member.img} className="h-10 w-10 rounded-full border-2 border-white shadow-sm" alt="" />
                              <div>
                                  <p className="text-sm font-bold text-slate-900">{member.name}</p>
                                  <p className="text-xs text-slate-500 font-medium">{member.role}</p>
                              </div>
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${
                              member.status === 'Completed' ? 'bg-green-100 text-green-700' :
                              member.status === 'In Progress' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-slate-100 text-slate-600'
                          }`}>
                              {member.status}
                          </span>
                      </div>
                  ))}
              </div>
          </Card>

          {/* Meeting Reminder */}
          <Card className="bg-white flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-wide">Next Meeting</p>
                        <h3 className="text-xl font-bold text-slate-900 mt-2">Marketing Campaign Review</h3>
                    </div>
                    <div className="h-10 w-10 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600">
                        <CalendarDays size={20} />
                    </div>
                </div>
                <div className="space-y-3 mb-8">
                     <div className="flex items-center gap-3 text-slate-600">
                        <Clock size={16} />
                        <span className="text-sm font-medium">10:00 AM - 11:30 AM</span>
                     </div>
                     <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                            {[1,2,3].map(i => (
                                <img key={i} src={`https://i.pravatar.cc/150?img=${i+10}`} className="h-8 w-8 rounded-full border-2 border-white" />
                            ))}
                        </div>
                        <span className="text-xs font-bold text-slate-500">+4 others</span>
                     </div>
                </div>
              </div>
              <Button className="w-full" leftIcon={<Play size={16} fill="currentColor" />}>
                  Join Meeting
              </Button>
          </Card>
      </div>
    </div>
  );
};

export default Dashboard;