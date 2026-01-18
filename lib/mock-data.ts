import type {
  User,
  Company,
  Department,
  Asset,
  AssetHistory,
  Ticket,
  TicketComment,
  DashboardStats,
  CategoryStats,
  MonthlyAssetData
} from './types';

// Current User (Mock - logged in as Admin)
export const currentUser: User = {
  id: 'user-1',
  companyId: 'company-1',
  email: 'admin@techcorp.kr',
  name: '김관리',
  role: 'ADMIN',
  departmentId: 'dept-1',
  departmentName: 'IT팀',
  createdAt: new Date('2024-01-01'),
};

// Company
export const currentCompany: Company = {
  id: 'company-1',
  name: '테크코프 주식회사',
  plan: 'PRO',
  createdAt: new Date('2024-01-01'),
};

// Departments
export const departments: Department[] = [
  { id: 'dept-1', companyId: 'company-1', name: 'IT팀', memberCount: 12 },
  { id: 'dept-2', companyId: 'company-1', name: '개발팀', parentId: 'dept-1', memberCount: 25 },
  { id: 'dept-3', companyId: 'company-1', name: '인프라팀', parentId: 'dept-1', memberCount: 8 },
  { id: 'dept-4', companyId: 'company-1', name: '경영지원팀', memberCount: 15 },
  { id: 'dept-5', companyId: 'company-1', name: '영업팀', memberCount: 20 },
  { id: 'dept-6', companyId: 'company-1', name: '마케팅팀', memberCount: 10 },
];

// Users
export const users: User[] = [
  currentUser,
  { id: 'user-2', companyId: 'company-1', email: 'manager@techcorp.kr', name: '이매니저', role: 'MANAGER', departmentId: 'dept-2', departmentName: '개발팀', createdAt: new Date('2024-02-15') },
  { id: 'user-3', companyId: 'company-1', email: 'dev1@techcorp.kr', name: '박개발', role: 'MEMBER', departmentId: 'dept-2', departmentName: '개발팀', createdAt: new Date('2024-03-01') },
  { id: 'user-4', companyId: 'company-1', email: 'dev2@techcorp.kr', name: '최개발', role: 'MEMBER', departmentId: 'dept-2', departmentName: '개발팀', createdAt: new Date('2024-03-15') },
  { id: 'user-5', companyId: 'company-1', email: 'infra@techcorp.kr', name: '정인프라', role: 'MEMBER', departmentId: 'dept-3', departmentName: '인프라팀', createdAt: new Date('2024-04-01') },
  { id: 'user-6', companyId: 'company-1', email: 'sales@techcorp.kr', name: '한영업', role: 'MEMBER', departmentId: 'dept-5', departmentName: '영업팀', createdAt: new Date('2024-04-15') },
  { id: 'user-7', companyId: 'company-1', email: 'marketing@techcorp.kr', name: '유마케팅', role: 'MEMBER', departmentId: 'dept-6', departmentName: '마케팅팀', createdAt: new Date('2024-05-01') },
  { id: 'user-8', companyId: 'company-1', email: 'hr@techcorp.kr', name: '송인사', role: 'MANAGER', departmentId: 'dept-4', departmentName: '경영지원팀', createdAt: new Date('2024-05-15') },
];

// Assets
export const assets: Asset[] = [
  // Physical Assets - Laptops
  { id: 'asset-1', companyId: 'company-1', type: 'PHYSICAL', category: 'LAPTOP', name: 'MacBook Pro 16인치', managementNumber: 'LP-2024-001', serialNumber: 'C02ZX1Y2MD6R', status: 'IN_USE', currentUserId: 'user-3', currentUserName: '박개발', location: '본사 3층', modelName: 'MacBook Pro 16" M3 Max', purchaseDate: new Date('2024-01-15'), purchasePrice: 4500000, depreciationYears: 4, createdAt: new Date('2024-01-15'), updatedAt: new Date('2024-01-20') },
  { id: 'asset-2', companyId: 'company-1', type: 'PHYSICAL', category: 'LAPTOP', name: 'MacBook Pro 14인치', managementNumber: 'LP-2024-002', serialNumber: 'C02ZX1Y3MD6R', status: 'IN_USE', currentUserId: 'user-4', currentUserName: '최개발', location: '본사 3층', modelName: 'MacBook Pro 14" M3 Pro', purchaseDate: new Date('2024-02-01'), purchasePrice: 3200000, depreciationYears: 4, createdAt: new Date('2024-02-01'), updatedAt: new Date('2024-02-05') },
  { id: 'asset-3', companyId: 'company-1', type: 'PHYSICAL', category: 'LAPTOP', name: 'ThinkPad X1 Carbon', managementNumber: 'LP-2024-003', serialNumber: 'PF3ABCDE', status: 'AVAILABLE', location: 'IT자산 보관실', modelName: 'ThinkPad X1 Carbon Gen 11', purchaseDate: new Date('2024-03-01'), purchasePrice: 2800000, depreciationYears: 4, createdAt: new Date('2024-03-01'), updatedAt: new Date('2024-03-01') },
  { id: 'asset-4', companyId: 'company-1', type: 'PHYSICAL', category: 'LAPTOP', name: 'Dell XPS 15', managementNumber: 'LP-2024-004', serialNumber: 'DELL12345', status: 'MAINTENANCE', location: '수리센터', modelName: 'Dell XPS 15 9530', purchaseDate: new Date('2023-06-15'), purchasePrice: 2500000, depreciationYears: 4, createdAt: new Date('2023-06-15'), updatedAt: new Date('2025-01-10') },
  
  // Physical Assets - Monitors
  { id: 'asset-5', companyId: 'company-1', type: 'PHYSICAL', category: 'MONITOR', name: 'LG 울트라파인 27인치', managementNumber: 'MN-2024-001', serialNumber: 'LG27UK850', status: 'IN_USE', currentUserId: 'user-3', currentUserName: '박개발', location: '본사 3층', modelName: 'LG 27UK850-W', purchaseDate: new Date('2024-01-15'), purchasePrice: 650000, depreciationYears: 5, createdAt: new Date('2024-01-15'), updatedAt: new Date('2024-01-20') },
  { id: 'asset-6', companyId: 'company-1', type: 'PHYSICAL', category: 'MONITOR', name: 'Dell U2723QE', managementNumber: 'MN-2024-002', serialNumber: 'DELLU2723', status: 'IN_USE', currentUserId: 'user-4', currentUserName: '최개발', location: '본사 3층', modelName: 'Dell U2723QE 27인치 4K', purchaseDate: new Date('2024-02-01'), purchasePrice: 850000, depreciationYears: 5, createdAt: new Date('2024-02-01'), updatedAt: new Date('2024-02-05') },
  { id: 'asset-7', companyId: 'company-1', type: 'PHYSICAL', category: 'MONITOR', name: 'Samsung Odyssey G7', managementNumber: 'MN-2024-003', serialNumber: 'SAMG7001', status: 'AVAILABLE', location: 'IT자산 보관실', modelName: 'Samsung Odyssey G7 32인치', purchaseDate: new Date('2024-04-01'), purchasePrice: 750000, depreciationYears: 5, createdAt: new Date('2024-04-01'), updatedAt: new Date('2024-04-01') },
  
  // Physical Assets - Office Equipment
  { id: 'asset-8', companyId: 'company-1', type: 'PHYSICAL', category: 'PRINTER', name: 'HP LaserJet Pro', managementNumber: 'PR-2024-001', serialNumber: 'HPLJ5678', status: 'IN_USE', location: '본사 2층 사무실', modelName: 'HP LaserJet Pro M404dn', purchaseDate: new Date('2023-08-01'), purchasePrice: 450000, depreciationYears: 5, createdAt: new Date('2023-08-01'), updatedAt: new Date('2023-08-01') },
  { id: 'asset-9', companyId: 'company-1', type: 'PHYSICAL', category: 'PHONE', name: 'iPhone 15 Pro', managementNumber: 'PH-2024-001', serialNumber: 'IPHONE15001', status: 'IN_USE', currentUserId: 'user-6', currentUserName: '한영업', location: '본사', modelName: 'iPhone 15 Pro 256GB', purchaseDate: new Date('2024-09-20'), purchasePrice: 1550000, depreciationYears: 3, createdAt: new Date('2024-09-20'), updatedAt: new Date('2024-09-25') },
  
  // Digital Assets - SaaS
  { id: 'asset-10', companyId: 'company-1', type: 'DIGITAL', category: 'SAAS', name: 'Slack Business+', managementNumber: 'SW-2024-001', status: 'IN_USE', subscriptionCycle: 'YEARLY', renewalDate: new Date('2025-03-15'), purchasePrice: 15000000, createdAt: new Date('2024-03-15'), updatedAt: new Date('2024-03-15') },
  { id: 'asset-11', companyId: 'company-1', type: 'DIGITAL', category: 'SAAS', name: 'Notion Team', managementNumber: 'SW-2024-002', status: 'IN_USE', subscriptionCycle: 'YEARLY', renewalDate: new Date('2025-02-01'), purchasePrice: 8000000, createdAt: new Date('2024-02-01'), updatedAt: new Date('2024-02-01') },
  { id: 'asset-12', companyId: 'company-1', type: 'DIGITAL', category: 'SAAS', name: 'Figma Organization', managementNumber: 'SW-2024-003', status: 'IN_USE', subscriptionCycle: 'YEARLY', renewalDate: new Date('2025-06-01'), purchasePrice: 12000000, createdAt: new Date('2024-06-01'), updatedAt: new Date('2024-06-01') },
  { id: 'asset-13', companyId: 'company-1', type: 'DIGITAL', category: 'SAAS', name: 'GitHub Enterprise', managementNumber: 'SW-2024-004', status: 'IN_USE', subscriptionCycle: 'YEARLY', renewalDate: new Date('2025-01-25'), purchasePrice: 20000000, createdAt: new Date('2024-01-25'), updatedAt: new Date('2024-01-25') },
  
  // Digital Assets - Licenses
  { id: 'asset-14', companyId: 'company-1', type: 'DIGITAL', category: 'LICENSE', name: 'Microsoft 365 E3', managementNumber: 'LIC-2024-001', status: 'IN_USE', subscriptionCycle: 'YEARLY', renewalDate: new Date('2025-04-01'), purchasePrice: 25000000, licenseKey: '****-****-****-****', createdAt: new Date('2024-04-01'), updatedAt: new Date('2024-04-01') },
  { id: 'asset-15', companyId: 'company-1', type: 'DIGITAL', category: 'LICENSE', name: 'JetBrains All Products', managementNumber: 'LIC-2024-002', status: 'IN_USE', subscriptionCycle: 'YEARLY', renewalDate: new Date('2025-05-15'), purchasePrice: 5000000, licenseKey: '****-****-****-****', createdAt: new Date('2024-05-15'), updatedAt: new Date('2024-05-15') },
  
  // Digital Assets - Domain & SSL
  { id: 'asset-16', companyId: 'company-1', type: 'DIGITAL', category: 'DOMAIN', name: 'techcorp.kr', managementNumber: 'DOM-2024-001', status: 'IN_USE', subscriptionCycle: 'YEARLY', renewalDate: new Date('2025-12-01'), purchasePrice: 30000, createdAt: new Date('2020-12-01'), updatedAt: new Date('2024-12-01') },
  { id: 'asset-17', companyId: 'company-1', type: 'DIGITAL', category: 'SSL', name: 'SSL 인증서 (*.techcorp.kr)', managementNumber: 'SSL-2024-001', status: 'IN_USE', renewalDate: new Date('2025-06-15'), purchasePrice: 500000, createdAt: new Date('2024-06-15'), updatedAt: new Date('2024-06-15') },
];

// Asset History
export const assetHistory: AssetHistory[] = [
  { id: 'history-1', assetId: 'asset-1', actorId: 'user-1', actorName: '김관리', actionType: 'CREATE', description: '자산 등록', createdAt: new Date('2024-01-15') },
  { id: 'history-2', assetId: 'asset-1', actorId: 'user-1', actorName: '김관리', actionType: 'ASSIGN', previousValue: { currentUserId: null }, newValue: { currentUserId: 'user-3', currentUserName: '박개발' }, description: '박개발님에게 할당', createdAt: new Date('2024-01-20') },
  { id: 'history-3', assetId: 'asset-4', actorId: 'user-1', actorName: '김관리', actionType: 'STATUS_CHANGE', previousValue: { status: 'IN_USE' }, newValue: { status: 'MAINTENANCE' }, description: '수리를 위해 상태 변경', createdAt: new Date('2025-01-10') },
  { id: 'history-4', assetId: 'asset-2', actorId: 'user-1', actorName: '김관리', actionType: 'CREATE', description: '자산 등록', createdAt: new Date('2024-02-01') },
  { id: 'history-5', assetId: 'asset-2', actorId: 'user-2', actorName: '이매니저', actionType: 'ASSIGN', previousValue: { currentUserId: null }, newValue: { currentUserId: 'user-4', currentUserName: '최개발' }, description: '최개발님에게 할당', createdAt: new Date('2024-02-05') },
];

// Tickets
export const tickets: Ticket[] = [
  { id: 'ticket-1', companyId: 'company-1', requesterId: 'user-3', requesterName: '박개발', requesterEmail: 'dev1@techcorp.kr', assetId: 'asset-1', assetName: 'MacBook Pro 16인치', status: 'OPEN', type: 'REPAIR', title: '키보드 불량 수리 요청', description: '스페이스바 키가 간헐적으로 작동하지 않습니다. 수리 또는 교체를 요청드립니다.', priority: 'MEDIUM', createdAt: new Date('2025-01-15'), updatedAt: new Date('2025-01-15') },
  { id: 'ticket-2', companyId: 'company-1', requesterId: 'user-7', requesterName: '유마케팅', requesterEmail: 'marketing@techcorp.kr', status: 'IN_PROGRESS', type: 'NEW_REQUEST', title: '업무용 노트북 신규 요청', description: '신규 입사자 업무용 노트북이 필요합니다. MacBook Pro 14인치 또는 동급 사양 요청드립니다.', priority: 'HIGH', assigneeId: 'user-1', assigneeName: '김관리', createdAt: new Date('2025-01-10'), updatedAt: new Date('2025-01-12') },
  { id: 'ticket-3', companyId: 'company-1', requesterId: 'user-6', requesterName: '한영업', requesterEmail: 'sales@techcorp.kr', assetId: 'asset-9', assetName: 'iPhone 15 Pro', status: 'RESOLVED', type: 'REPAIR', title: '업무폰 화면 깨짐', description: '업무용 아이폰 화면이 깨졌습니다. 수리 요청드립니다.', priority: 'HIGH', assigneeId: 'user-1', assigneeName: '김관리', createdAt: new Date('2025-01-05'), updatedAt: new Date('2025-01-08') },
  { id: 'ticket-4', companyId: 'company-1', requesterId: 'user-4', requesterName: '최개발', requesterEmail: 'dev2@techcorp.kr', status: 'OPEN', type: 'NEW_REQUEST', title: '외장 모니터 추가 요청', description: '업무 효율을 위해 듀얼 모니터 환경이 필요합니다. 27인치 4K 모니터 요청드립니다.', priority: 'LOW', createdAt: new Date('2025-01-14'), updatedAt: new Date('2025-01-14') },
  { id: 'ticket-5', companyId: 'company-1', requesterId: 'user-5', requesterName: '정인프라', requesterEmail: 'infra@techcorp.kr', assetId: 'asset-4', assetName: 'Dell XPS 15', status: 'CLOSED', type: 'RETURN', title: '노트북 반납', description: '부서 이동으로 인해 기존 노트북을 반납합니다.', priority: 'MEDIUM', assigneeId: 'user-1', assigneeName: '김관리', createdAt: new Date('2025-01-02'), updatedAt: new Date('2025-01-03') },
];

// Ticket Comments
export const ticketComments: TicketComment[] = [
  { id: 'comment-1', ticketId: 'ticket-2', authorId: 'user-1', authorName: '김관리', content: '확인했습니다. 재고 현황 확인 후 안내드리겠습니다.', createdAt: new Date('2025-01-11') },
  { id: 'comment-2', ticketId: 'ticket-2', authorId: 'user-1', authorName: '김관리', content: 'MacBook Pro 14인치 재고가 있습니다. 내일 지급 예정입니다.', createdAt: new Date('2025-01-12') },
  { id: 'comment-3', ticketId: 'ticket-3', authorId: 'user-1', authorName: '김관리', content: '애플 서비스센터에 수리 접수 완료했습니다. 예상 수리 기간은 3-5일입니다.', createdAt: new Date('2025-01-06') },
  { id: 'comment-4', ticketId: 'ticket-3', authorId: 'user-1', authorName: '김관리', content: '수리 완료되어 반환했습니다.', createdAt: new Date('2025-01-08') },
];

// Dashboard Stats
export const dashboardStats: DashboardStats = {
  totalAssets: 17,
  inUseAssets: 14,
  availableAssets: 2,
  maintenanceAssets: 1,
  totalValue: 102280000,
  monthlyChange: 5.2,
  openTickets: 2,
  expiringLicenses: 2, // GitHub Enterprise and Notion (expiring within 30 days)
};

// Category Stats
export const categoryStats: CategoryStats[] = [
  { category: 'LAPTOP', count: 4, value: 13000000 },
  { category: 'MONITOR', count: 3, value: 2250000 },
  { category: 'SAAS', count: 4, value: 55000000 },
  { category: 'LICENSE', count: 2, value: 30000000 },
  { category: 'PRINTER', count: 1, value: 450000 },
  { category: 'PHONE', count: 1, value: 1550000 },
  { category: 'DOMAIN', count: 1, value: 30000 },
  { category: 'SSL', count: 1, value: 500000 },
];

// Monthly Asset Data (for charts)
export const monthlyAssetData: MonthlyAssetData[] = [
  { month: '2024-07', acquired: 2, disposed: 0 },
  { month: '2024-08', acquired: 1, disposed: 0 },
  { month: '2024-09', acquired: 2, disposed: 1 },
  { month: '2024-10', acquired: 1, disposed: 0 },
  { month: '2024-11', acquired: 3, disposed: 0 },
  { month: '2024-12', acquired: 1, disposed: 1 },
  { month: '2025-01', acquired: 2, disposed: 0 },
];

// Category labels in Korean
export const categoryLabels: Record<string, string> = {
  'LAPTOP': '노트북',
  'MONITOR': '모니터',
  'PRINTER': '프린터',
  'PHONE': '업무폰',
  'SAAS': 'SaaS 구독',
  'LICENSE': '소프트웨어 라이선스',
  'DOMAIN': '도메인',
  'SSL': 'SSL 인증서',
};

// Status labels in Korean
export const statusLabels: Record<string, string> = {
  'AVAILABLE': '대기',
  'IN_USE': '사용중',
  'MAINTENANCE': '수리중',
  'DISCARDED': '폐기',
};

// Ticket status labels in Korean
export const ticketStatusLabels: Record<string, string> = {
  'OPEN': '접수',
  'IN_PROGRESS': '처리중',
  'RESOLVED': '완료',
  'CLOSED': '종료',
};

// Ticket type labels in Korean
export const ticketTypeLabels: Record<string, string> = {
  'NEW_REQUEST': '신규 요청',
  'REPAIR': '수리 요청',
  'RETURN': '반납',
};

// Role labels in Korean
export const roleLabels: Record<string, string> = {
  'ADMIN': '관리자',
  'MANAGER': '매니저',
  'MEMBER': '멤버',
};
