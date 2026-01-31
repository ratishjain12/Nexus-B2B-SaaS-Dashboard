export enum UserStatus {
  Active = 'Active',
  Pending = 'Pending',
  Inactive = 'Inactive',
}

export enum Role {
  Admin = 'Admin',
  Editor = 'Editor',
  Viewer = 'Viewer',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
  lastActive: string;
  avatarUrl: string;
}

export interface Metric {
  label: string;
  value: string;
  change: number; // Percentage
  trend: 'up' | 'down' | 'neutral';
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: string;
  type: 'create' | 'update' | 'delete' | 'login';
}

export interface RevenueData {
  name: string;
  revenue: number;
  expenses: number;
}
