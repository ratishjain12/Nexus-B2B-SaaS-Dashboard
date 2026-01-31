import { User, UserStatus, Role, ActivityLog, RevenueData, Metric } from './types';

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Alex Morgan', email: 'alex@nexus.com', role: Role.Admin, status: UserStatus.Active, lastActive: '2 min ago', avatarUrl: 'https://picsum.photos/32/32?random=1' },
  { id: '2', name: 'Sarah Chen', email: 'sarah@design.co', role: Role.Editor, status: UserStatus.Active, lastActive: '1 hour ago', avatarUrl: 'https://picsum.photos/32/32?random=2' },
  { id: '3', name: 'James Wilson', email: 'james@tech.net', role: Role.Viewer, status: UserStatus.Inactive, lastActive: '2 days ago', avatarUrl: 'https://picsum.photos/32/32?random=3' },
  { id: '4', name: 'Maria Garcia', email: 'maria@global.org', role: Role.Editor, status: UserStatus.Pending, lastActive: 'Never', avatarUrl: 'https://picsum.photos/32/32?random=4' },
  { id: '5', name: 'David Kim', email: 'david@startup.io', role: Role.Viewer, status: UserStatus.Active, lastActive: '5 hours ago', avatarUrl: 'https://picsum.photos/32/32?random=5' },
];

export const MOCK_METRICS: Metric[] = [
  { label: 'Total Revenue', value: '$45,231.89', change: 20.1, trend: 'up' },
  { label: 'Active Users', value: '2,350', change: 18.2, trend: 'up' },
  { label: 'Bounce Rate', value: '42.3%', change: -5.4, trend: 'down' }, // Down is good for bounce rate, but visually we might want to handle it specifically
  { label: 'Avg. Session', value: '4m 32s', change: 1.2, trend: 'neutral' },
];

export const MOCK_REVENUE_DATA: RevenueData[] = [
  { name: 'Jan', revenue: 4000, expenses: 2400 },
  { name: 'Feb', revenue: 3000, expenses: 1398 },
  { name: 'Mar', revenue: 2000, expenses: 9800 },
  { name: 'Apr', revenue: 2780, expenses: 3908 },
  { name: 'May', revenue: 1890, expenses: 4800 },
  { name: 'Jun', revenue: 2390, expenses: 3800 },
  { name: 'Jul', revenue: 3490, expenses: 4300 },
];

export const MOCK_LOGS: ActivityLog[] = [
  { id: '101', user: 'Alex Morgan', action: 'updated settings', target: 'Billing Config', timestamp: 'Just now', type: 'update' },
  { id: '102', user: 'Sarah Chen', action: 'created project', target: 'Q4 Marketing', timestamp: '15 min ago', type: 'create' },
  { id: '103', user: 'System', action: 'automated backup', target: 'Database', timestamp: '1 hour ago', type: 'update' },
  { id: '104', user: 'James Wilson', action: 'deleted file', target: 'Old_Report.pdf', timestamp: '3 hours ago', type: 'delete' },
  { id: '105', user: 'Maria Garcia', action: 'logged in', target: 'Web Client', timestamp: '5 hours ago', type: 'login' },
];
