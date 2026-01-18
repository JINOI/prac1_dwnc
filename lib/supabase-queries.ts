import { supabase } from './supabase';
import type { User, Company, Department, Asset, Ticket, DashboardStats, CategoryStats, MonthlyAssetData } from './types';

// Helper to transform database rows to types
function transformAsset(row: any): Asset {
  return {
    id: row.id,
    companyId: row.company_id,
    type: row.type,
    category: row.category,
    name: row.name,
    managementNumber: row.management_number,
    serialNumber: row.serial_number,
    status: row.status,
    currentUserId: row.current_user_id,
    location: row.location,
    modelName: row.model_name,
    purchaseDate: row.purchase_date ? new Date(row.purchase_date) : undefined,
    purchasePrice: row.purchase_price,
    depreciationYears: row.depreciation_years,
    subscriptionCycle: row.subscription_cycle,
    renewalDate: row.renewal_date ? new Date(row.renewal_date) : undefined,
    licenseKey: row.license_key,
    qrCodeUrl: row.qr_code_url,
    createdAt: new Date(row.created_at),
    updatedAt: new Date(row.updated_at),
    // Join with users table for currentUserName
    currentUserName: row.current_user?.name,
  };
}

function transformUser(row: any): User {
  return {
    id: row.id,
    companyId: row.company_id,
    email: row.email,
    name: row.name,
    role: row.role,
    departmentId: row.department_id,
    departmentName: row.department?.name,
    avatar: row.avatar,
    createdAt: new Date(row.created_at),
  };
}

// Get current user (hardcoded for now, in production this would come from auth)
export async function getCurrentUser(): Promise<User | null> {
  try {
    if (!supabase) {
      console.error('Supabase client is not initialized');
      return null;
    }

    const { data, error } = await supabase
      .from('users')
      .select('*, department:departments(*)')
      .eq('id', 'user-1')
      .single();

    if (error || !data) {
      console.error('Error fetching user:', error);
      return null;
    }

    return transformUser(data);
  } catch (err) {
    console.error('Unexpected error in getCurrentUser:', err);
    return null;
  }
}

// Get current company
export async function getCurrentCompany(): Promise<Company | null> {
  try {
    if (!supabase) {
      console.error('Supabase client is not initialized');
      return null;
    }

    const { data, error } = await supabase
      .from('companies')
      .select('*')
      .eq('id', 'company-1')
      .single();

    if (error || !data) {
      console.error('Error fetching company:', error);
      return null;
    }

    return {
      id: data.id,
      name: data.name,
      plan: data.plan,
      createdAt: new Date(data.created_at),
    };
  } catch (err) {
    console.error('Unexpected error in getCurrentCompany:', err);
    return null;
  }
}

// Get all assets
export async function getAssets(filters?: {
  type?: string;
  status?: string;
  category?: string;
}): Promise<Asset[]> {
  let query = supabase
    .from('assets')
    .select('*, current_user:users!assets_current_user_id_fkey(*)')
    .order('created_at', { ascending: false });

  if (filters?.type === 'physical') {
    query = query.eq('type', 'PHYSICAL');
  } else if (filters?.type === 'digital') {
    query = query.eq('type', 'DIGITAL');
  }

  if (filters?.status && filters.status !== 'all') {
    query = query.eq('status', filters.status);
  }

  if (filters?.category && filters.category !== 'all') {
    query = query.eq('category', filters.category);
  }

  const { data, error } = await query;

  if (error || !data) return [];
  return data.map(transformAsset);
}

// Get single asset
export async function getAsset(id: string): Promise<Asset | null> {
  const { data, error } = await supabase
    .from('assets')
    .select('*, current_user:users!assets_current_user_id_fkey(*)')
    .eq('id', id)
    .single();

  if (error || !data) return null;
  return transformAsset(data);
}

// Get all tickets
export async function getTickets(): Promise<Ticket[]> {
  const { data, error } = await supabase
    .from('tickets')
    .select(`
      *,
      requester:users!tickets_requester_id_fkey(id, name, email),
      assignee:users!tickets_assignee_id_fkey(id, name),
      asset:assets(id, name)
    `)
    .order('created_at', { ascending: false });

  if (error || !data) return [];
  
  return data.map((row: any) => ({
    id: row.id,
    companyId: row.company_id,
    requesterId: row.requester_id,
    requesterName: row.requester?.name || '',
    requesterEmail: row.requester?.email || '',
    assetId: row.asset_id,
    assetName: row.asset?.name,
    status: row.status,
    type: row.type,
    title: row.title,
    description: row.description,
    priority: row.priority,
    assigneeId: row.assignee_id,
    assigneeName: row.assignee?.name,
    createdAt: new Date(row.created_at),
    updatedAt: new Date(row.updated_at),
  }));
}

// Get all users
export async function getUsers(): Promise<User[]> {
  const { data, error } = await supabase
    .from('users')
    .select('*, department:departments(*)')
    .order('created_at', { ascending: false });

  if (error || !data) return [];
  return data.map(transformUser);
}

// Get all departments
export async function getDepartments(): Promise<Department[]> {
  const { data: departments, error } = await supabase
    .from('departments')
    .order('name', { ascending: true });

  if (error || !departments) return [];

  // Count members for each department
  const { data: users } = await supabase
    .from('users')
    .select('department_id');

  const memberCounts = (users || []).reduce((acc: Record<string, number>, user) => {
    if (user.department_id) {
      acc[user.department_id] = (acc[user.department_id] || 0) + 1;
    }
    return acc;
  }, {});

  return departments.map((dept: any) => ({
    id: dept.id,
    companyId: dept.company_id,
    name: dept.name,
    parentId: dept.parent_id,
    memberCount: memberCounts[dept.id] || 0,
  }));
}

// Get dashboard stats
export async function getDashboardStats(): Promise<DashboardStats> {
  const { data: assets, error: assetsError } = await supabase
    .from('assets')
    .select('status, purchase_price');

  if (assetsError || !assets) {
    return {
      totalAssets: 0,
      inUseAssets: 0,
      availableAssets: 0,
      maintenanceAssets: 0,
      totalValue: 0,
      monthlyChange: 0,
      openTickets: 0,
      expiringLicenses: 0,
    };
  }

  const stats = {
    totalAssets: assets.length,
    inUseAssets: assets.filter(a => a.status === 'IN_USE').length,
    availableAssets: assets.filter(a => a.status === 'AVAILABLE').length,
    maintenanceAssets: assets.filter(a => a.status === 'MAINTENANCE').length,
    totalValue: assets.reduce((sum, a) => sum + (a.purchase_price || 0), 0),
  };

  const { data: tickets } = await supabase
    .from('tickets')
    .select('status')
    .in('status', ['OPEN', 'IN_PROGRESS']);

  const { data: expiringAssets } = await supabase
    .from('assets')
    .select('renewal_date')
    .not('renewal_date', 'is', null)
    .gte('renewal_date', new Date().toISOString().split('T')[0])
    .lte('renewal_date', new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);

  return {
    ...stats,
    monthlyChange: 5.2, // This would be calculated based on historical data
    openTickets: tickets?.length || 0,
    expiringLicenses: expiringAssets?.length || 0,
  };
}

// Get category stats
export async function getCategoryStats(): Promise<CategoryStats[]> {
  const { data, error } = await supabase
    .from('assets')
    .select('category, purchase_price');

  if (error || !data) return [];

  const categoryMap = new Map<string, { count: number; value: number }>();
  
  data.forEach((asset) => {
    const existing = categoryMap.get(asset.category) || { count: 0, value: 0 };
    categoryMap.set(asset.category, {
      count: existing.count + 1,
      value: existing.value + (asset.purchase_price || 0),
    });
  });

  return Array.from(categoryMap.entries()).map(([category, stats]) => ({
    category,
    ...stats,
  }));
}

// Get monthly asset data (simplified - would need proper aggregation in production)
export async function getMonthlyAssetData(): Promise<MonthlyAssetData[]> {
  const { data, error } = await supabase
    .from('assets')
    .select('created_at, status')
    .order('created_at', { ascending: true });

  if (error || !data) return [];

  // Group by month
  const monthlyMap = new Map<string, { acquired: number; disposed: number }>();
  
  data.forEach((asset) => {
    const date = new Date(asset.created_at);
    const month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    
    const existing = monthlyMap.get(month) || { acquired: 0, disposed: 0 };
    existing.acquired += 1;
    if (asset.status === 'DISCARDED') {
      existing.disposed += 1;
    }
    monthlyMap.set(month, existing);
  });

  return Array.from(monthlyMap.entries())
    .map(([month, stats]) => ({ month, ...stats }))
    .sort((a, b) => a.month.localeCompare(b.month))
    .slice(-7); // Last 7 months
}

