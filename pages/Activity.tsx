import React from 'react';
import { FileText, Settings, UserPlus, Trash2, Shield } from 'lucide-react';
import { Card, CardHeader } from '../components/ui/Card';
import { MOCK_LOGS } from '../constants';
import { ActivityLog } from '../types';

const ActivityPage: React.FC = () => {
  const getIcon = (type: ActivityLog['type']) => {
    switch (type) {
      case 'create': return <UserPlus size={16} className="text-indigo-600" />;
      case 'delete': return <Trash2 size={16} className="text-red-600" />;
      case 'update': return <Settings size={16} className="text-slate-600" />;
      case 'login': return <Shield size={16} className="text-green-600" />;
      default: return <FileText size={16} className="text-slate-600" />;
    }
  };

  const getBackground = (type: ActivityLog['type']) => {
    switch (type) {
      case 'create': return 'bg-indigo-100';
      case 'delete': return 'bg-red-100';
      case 'update': return 'bg-slate-100';
      case 'login': return 'bg-green-100';
      default: return 'bg-slate-100';
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Activity Log</h1>
        <p className="text-slate-500">Track team actions and system events.</p>
      </div>

      <Card>
        <CardHeader title="Timeline" />
        <div className="relative pl-4 border-l border-slate-200 space-y-8 my-4">
          {MOCK_LOGS.map((log) => (
            <div key={log.id} className="relative pl-6 group">
              {/* Dot on line */}
              <span className={`
                absolute -left-[25px] top-1 flex h-8 w-8 items-center justify-center rounded-full ring-4 ring-white
                ${getBackground(log.type)}
              `}>
                {getIcon(log.type)}
              </span>

              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                <div className="text-sm">
                  <span className="font-semibold text-slate-900">{log.user}</span>
                  <span className="text-slate-600 mx-1">{log.action}</span>
                  <span className="font-medium text-slate-900 px-1.5 py-0.5 bg-slate-100 rounded text-xs border border-slate-200">
                    {log.target}
                  </span>
                </div>
                <span className="text-xs text-slate-400 whitespace-nowrap">{log.timestamp}</span>
              </div>
            </div>
          ))}
          
          {/* End of line indicator */}
           <div className="relative pl-6 pt-4">
              <span className="absolute -left-[21px] top-5 h-2 w-2 rounded-full bg-slate-200"></span>
              <p className="text-xs text-slate-400">End of history</p>
           </div>
        </div>
      </Card>
    </div>
  );
};

export default ActivityPage;