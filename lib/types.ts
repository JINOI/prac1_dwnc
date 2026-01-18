// User & Organization Types
export type Role = 'ADMIN' | 'MANAGER' | 'MEMBER';
export type Plan = 'FREE' | 'PRO' | 'ENTERPRISE';

export interface Company {
  id: string;
  name: string;
  plan: Plan;
  createdAt: Date;
}

export interface Department {
  id: string;
  companyId: string;
  name: string;
  parentId?: string;
  memberCount: number;
}

export interface User {
  id: string;
  companyId: string;
  email: string;
  name: string;
  role: Role;
  departmentId?: string;
  departmentName?: string;
  avatar?: string;
  createdAt: Date;
}

// Asset Types
export type AssetType = 'PHYSICAL' | 'DIGITAL';
export type AssetStatus = 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE' | 'DISCARDED';
export type SubscriptionCycle = 'MONTHLY' | 'YEARLY';

export interface Asset {
  id: string;
  companyId: string;
  type: AssetType;
  category: string;
  name: string;
  managementNumber: string;
  serialNumber?: string;
  status: AssetStatus;
  currentUserId?: string;
  currentUserName?: string;
  location?: string;
  
  // Physical specifics
  modelName?: string;
  purchaseDate?: Date;
  purchasePrice?: number;
  depreciationYears?: number;
  
  // Digital specifics
  subscriptionCycle?: SubscriptionCycle;
  renewalDate?: Date;
  licenseKey?: string;
  
  qrCodeUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Asset History
export type ActionType = 'ASSIGN' | 'RETURN' | 'STATUS_CHANGE' | 'UPDATE_INFO' | 'CREATE';

export interface AssetHistory {
  id: string;
  assetId: string;
  actorId: string;
  actorName: string;
  actionType: ActionType;
  previousValue?: Record<string, unknown>;
  newValue?: Record<string, unknown>;
  description: string;
  createdAt: Date;
}

// Ticket Types
export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
export type TicketType = 'NEW_REQUEST' | 'REPAIR' | 'RETURN';

export interface Ticket {
  id: string;
  companyId: string;
  requesterId: string;
  requesterName: string;
  requesterEmail: string;
  assetId?: string;
  assetName?: string;
  status: TicketStatus;
  type: TicketType;
  title: string;
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  assigneeId?: string;
  assigneeName?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TicketComment {
  id: string;
  ticketId: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: Date;
}

// Dashboard Stats
export interface DashboardStats {
  totalAssets: number;
  inUseAssets: number;
  availableAssets: number;
  maintenanceAssets: number;
  totalValue: number;
  monthlyChange: number;
  openTickets: number;
  expiringLicenses: number;
}

export interface CategoryStats {
  category: string;
  count: number;
  value: number;
}

export interface MonthlyAssetData {
  month: string;
  acquired: number;
  disposed: number;
}
