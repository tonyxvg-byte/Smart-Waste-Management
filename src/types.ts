/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// User Roles
export type UserRole =
  | 'Super Admin'
  | 'CEO'
  | 'General Manager'
  | 'Finance Manager'
  | 'HR Manager'
  | 'Sales Manager'
  | 'Fleet Manager'
  | 'Route Planner'
  | 'Landfill Manager'
  | 'Dispatcher'
  | 'Driver'
  | 'Field Supervisor'
  | 'Customer Service'
  | 'Customer Portal User'
  | 'Provincial Admin';

// Supported Languages
export type Language = 'en' | 'lo' | 'th' | 'zh' | 'vi';

// Customer interface
export interface Customer {
  id: string;
  name: string;
  type: 'Residential' | 'Commercial' | 'Industrial' | 'Government';
  address: string;
  lat: number;
  lng: number;
  phone: string;
  email?: string;
  contractDetails: string;
  contractStart: string;
  contractEnd: string;
  servicePackage: 'Basic' | 'Standard' | 'Premium' | 'Custom Enterprise';
  monthlyBilling: number;
  outstandingDebt?: number;
  wasteVolume: number; // in tons/month
  wasteType: 'Municipal' | 'Recyclable' | 'Hazardous' | 'Organic' | 'Construction';
  satisfactionScore: number; // 1 to 5
  chargingType?: 'Bulk' | 'On Call' | 'Per Bags' | 'Per KG';
  serviceFrequency?: number; // 1-7 times/week
  collectionDays?: string[]; // Mon-Sun
  bagCount?: number;
  serviceRate?: number;
  serviceSum?: number;
}

// Sales Lead
export interface SalesLead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  value: number;
  stage: 'Lead' | 'Contacted' | 'Proposal' | 'Negotiation' | 'Won' | 'Lost';
  source: 'Website' | 'Referral' | 'Tender' | 'Cold Outreach';
  createdAt: string;
}

// Financial Transaction (General Ledger / Expense)
export interface Transaction {
  id: string;
  date: string;
  type: 'Revenue' | 'Expense';
  category: string;
  account: 'Accounts Receivable' | 'Accounts Payable' | 'Operating Cost' | 'Equipment' | 'Payroll' | 'Taxes';
  description: string;
  amount: number;
  department: 'Collection' | 'Recycling' | 'Landfill' | 'Administration' | 'Fleet';
}

// Employee Profile
export interface Employee {
  id: string;
  name: string;
  position: string;
  department: 'Operations' | 'Fleet' | 'Finance' | 'HR' | 'Sales' | 'Management' | 'Landfill' | 'Recycling';
  salary: number;
  attendanceRate: number; // percentage
  leaveDaysTaken: number;
  safetyTrainingCompleted: boolean;
  certifications: string[];
  licenseExpiry: string;
  certificationExpiry: string;
  status: 'Active' | 'On Leave' | 'Suspended';
}

// Fleet Vehicle
export interface Vehicle {
  id: string;
  plateNumber: string;
  type: 'Garbage Truck' | 'Compactor' | 'Roll-off Truck' | 'Excavator' | 'Bulldozer' | 'Landfill Equipment';
  fuelType: 'Diesel' | 'CNG' | 'Electric';
  capacity: number; // in tons
  driverAssignment: string; // Driver ID or Name
  fuelLevel: number; // percentage
  status: 'Available' | 'On Route' | 'In Maintenance' | 'Breakdown';
  nextMaintenance: string;
  totalKm: number;
  lastOdometerUpdate: string;
}

export interface RouteStop {
  name: string;
  x: number;
  y: number;
  lat: number;
  lng: number;
}

// Route Definition
export interface Route {
  id: string;
  name: string;
  driverId: string;
  vehicleId: string;
  stops: string[]; // Customer IDs or stop names
  stopsCoords?: RouteStop[]; // Detailed coordinates for stops/pick-up points
  totalDistance: number; // in km
  estimatedDuration: number; // in minutes
  startLocation: string;
  endLocation: string;
  fuelEstimated: number; // liters
  optimized: boolean;
  status: 'Pending' | 'Active' | 'Completed' | 'Deviated';
}

// Job Assignment (Collection / Maintenance / etc.)
export interface Job {
  id: string;
  title: string;
  type: 'Waste Collection' | 'Bin Delivery' | 'Bin Repair' | 'Complaint Resolution' | 'Site Inspection';
  status: 'Created' | 'Assigned' | 'Dispatched' | 'In Progress' | 'Completed';
  customerId: string;
  customerName: string;
  address: string;
  assignedTeam: string; // Employee ID or name
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  createdAt: string;
  completedAt?: string;
  photoUrl?: string;
  signatureName?: string;
  signatureSvg?: string;
  notes?: string;
  checkInTime?: string;
  checkOutTime?: string;
}

// Landfill Weighbridge Log
export interface LandfillLog {
  id: string;
  timestamp: string;
  truckId: string;
  driverName: string;
  wasteType: 'Municipal Solid Waste' | 'Commercial' | 'Construction' | 'Soil/Cover';
  weightIn: number; // metric tons
  weightOut: number; // metric tons
  netWeight: number; // tons
  cellLocation: string; // e.g., "Cell 4B"
  leachateLevel: number; // pH or meters
  methanePpm: number;
}

// Recycling Material recovery log
export interface RecyclingLog {
  id: string;
  date: string;
  plasticTons: number;
  paperTons: number;
  metalTons: number;
  glassTons: number;
  organicTons: number;
  baleInventoryCount: {
    plastic: number;
    paper: number;
    metal: number;
  };
  revenueGenerated: number;
}

// Warehouse Inventory item
export interface InventoryItem {
  id: string;
  name: string;
  category: 'Spare Parts' | 'Fuel' | 'PPE' | 'Bins';
  quantity: number;
  unit: string;
  minAlertThreshold: number;
  supplier: string;
  lastRestocked: string;
}

// Multi-language Translation dictionary
export const translations: Record<Language, Record<string, string>> = {
  en: {
    dashboard: "Dashboard",
    crm: "CRM & Customers",
    sales: "Sales & Marketing",
    finance: "Finance & Accounts",
    hr: "Human Resources",
    fleet: "Fleet Management",
    gps: "Live GPS Map",
    route: "Route Planner",
    jobs: "Job Assignments",
    landfill: "Landfill Operations",
    recycling: "Recycling Facility",
    inventory: "Inventory & Stock",
    docs: "Technical Specs",
    language: "Language",
    userRole: "User Role",
    carbonReduction: "Carbon Offset",
    remainingCapacity: "Remaining Landfill Capacity",
    recoveryRate: "Material Recovery Rate",
    fleetAvailability: "Fleet Availability",
    revenue: "Total Revenue",
    collectionEfficiency: "Collection Efficiency",
    customerGrowth: "Customer Growth",
    activeJobs: "Active Tasks",
    aiForecasting: "AI Diagnostic Predictors",
    driverApp: "Driver Mobile App",
    supervisorApp: "Supervisor Portal",
    technicianApp: "Field Technician",
    roleAccess: "Role-Based Access Control Active",
    createJob: "Assign New Task",
    submit: "Confirm",
    cancel: "Cancel",
    search: "Search...",
    exportReport: "Export BI Report",
    aiInsight: "Smart Predictive AI Analysis"
  },
  lo: {
    dashboard: "ແຜງຄວບຄຸມ",
    crm: "ລູກຄ້າ & CRM",
    sales: "ການຂາຍ & ການຕະຫຼາດ",
    finance: "ການເງິນ & ບັນຊີ",
    hr: "ການຄຸ້ມຄອງບຸກຄະລາກອນ",
    fleet: "ຄຸ້ມຄອງຍານພາຫະນະ",
    gps: "ແຜນທີ່ GPS ສົດ",
    route: "ວາງແຜນເສັ້ນທາງ",
    jobs: "ມອບໝາຍວຽກງານ",
    landfill: "ການຄຸ້ມຄອງຂີ້ເຫຍື້ອ",
    recycling: "ໂຮງງານລີໄຊເຄິນ",
    inventory: "ຄັງສິນຄ້າ & ອຸປະກອນ",
    docs: "ເອກະສານເຕັກນິກ",
    language: "ພາສາ",
    userRole: "ບົດບາດຜູ້ໃຊ້",
    carbonReduction: "ການຫຼຸດຄາບອນ",
    remainingCapacity: "ຄວາມຈຸທີ່ເຫຼືອຂອງສະໜາມຂີ້ເຫຍື້ອ",
    recoveryRate: "ອັດຕາການຟື້ນຟູວັດສະດຸ",
    fleetAvailability: "ຄວາມພ້ອມຂອງລົດ",
    revenue: "ລາຍຮັບທັງໝົດ",
    collectionEfficiency: "ປະສິດທິພາບການເກັບ",
    customerGrowth: "ການເຕີບໂຕຂອງລູກຄ້າ",
    activeJobs: "ວຽກງານທີ່ກຳລັງເຮັດ",
    aiForecasting: "ການຄາດຄະເນດ້ວຍ AI",
    driverApp: "ແອັບມືຖືຄົນຂັບ",
    supervisorApp: "ແອັບຜູ້ກວດກາ",
    technicianApp: "ແອັບຊ່າງເຕັກນິກ",
    roleAccess: "ກຳລັງໃຊ້ລະບົບຈຳກັດສິດ",
    createJob: "ສ້າງວຽກໃໝ່",
    submit: "ຢືນຢັນ",
    cancel: "ຍົກເລີກ",
    search: "ຄົ້ນຫາ...",
    exportReport: "ສົ່ງອອກລາຍງານ BI",
    aiInsight: "ການວິເຄາະ AI ອັດສະລິຍະ"
  },
  th: {
    dashboard: "แดชบอร์ด",
    crm: "ฐานข้อมูลลูกค้า CRM",
    sales: "การขายและการตลาด",
    finance: "การเงินและบัญชี",
    hr: "การจัดการทรัพยากรบุคคล",
    fleet: "การบริหารกองยานพาหนะ",
    gps: "แผนที่ GPS เรียลไทม์",
    route: "การเพิ่มประสิทธิภาพเส้นทาง",
    jobs: "ระบบสั่งงานและคุมงาน",
    landfill: "การจัดการบ่อฝังกลบ",
    recycling: "การจัดการรีไซเคิล",
    inventory: "คลังสินค้าและจัดซื้อ",
    docs: "เอกสารทางเทคนิค",
    language: "ภาษา",
    userRole: "บทบาทผู้ใช้งาน",
    carbonReduction: "ลดการปล่อยคาร์บอน",
    remainingCapacity: "ความจุบ่อฝังกลบที่เหลือ",
    recoveryRate: "อัตราการกู้คืนวัสดุ",
    fleetAvailability: "ความพร้อมของยานพาหนะ",
    revenue: "รายได้รวม",
    collectionEfficiency: "ประสิทธิภาพการเก็บขยะ",
    customerGrowth: "การเติบโตของลูกค้า",
    activeJobs: "งานที่อยู่ระหว่างดำเนินการ",
    aiForecasting: "ปัญญาประดิษฐ์พยากรณ์ AI",
    driverApp: "แอปพลิเคชันคนขับรถ",
    supervisorApp: "แอปพลิเคชันผู้ควบคุมงาน",
    technicianApp: "แอปพลิเคชันช่างเทคนิค",
    roleAccess: "เปิดใช้งานระบบจำกัดสิทธิ์",
    createJob: "มอบหมายงานใหม่",
    submit: "ยืนยัน",
    cancel: "ยกเลิก",
    search: "ค้นหา...",
    exportReport: "ส่งออกรายงาน BI",
    aiInsight: "ระบบวิเคราะห์เชิงคาดการณ์ AI"
  },
  zh: {
    dashboard: "主控制台",
    crm: "CRM 客户数据库",
    sales: "销售与市场营销",
    finance: "财务与会计科目",
    hr: "人力资源与考勤",
    fleet: "车队与重型设备",
    gps: "实时 GPS 监控",
    route: "智能路径规划",
    jobs: "工单派发与调度",
    landfill: "垃圾填埋场管理",
    recycling: "回收与循环处理",
    inventory: "仓储与采购库存",
    docs: "系统架构与规范",
    language: "语言选择",
    userRole: "角色切换",
    carbonReduction: "碳减排估算",
    remainingCapacity: "填埋场剩余容量",
    recoveryRate: "资源回收利用率",
    fleetAvailability: "车队出勤可用率",
    revenue: "累计总营收",
    collectionEfficiency: "垃圾清运效率",
    customerGrowth: "新增客户增长",
    activeJobs: "进行中的工单",
    aiForecasting: "AI 智能预测引擎",
    driverApp: "司机端移动 App",
    supervisorApp: "主管端监控 App",
    technicianApp: "技术员外勤 App",
    roleAccess: "基于角色的权限访问控制(RBAC)已启用",
    createJob: "新建指派工单",
    submit: "提交确认",
    cancel: "取消返回",
    search: "搜索...",
    exportReport: "导出商业智能(BI)报告",
    aiInsight: "AI 智能决策支持"
  },
  vi: {
    dashboard: "Bảng Điều Khiển",
    crm: "CSDL Khách Hàng CRM",
    sales: "Bán Hàng & Tiếp Thị",
    finance: "Tài Chính & Kế Toán",
    hr: "Quản Trị Nhân Sự",
    fleet: "Quản Lý Đội Xe & Thiết Bị",
    gps: "Bản Đồ GPS Trực Tuyến",
    route: "Tối Ưu Hóa Tuyến Đường",
    jobs: "Phân Công Công Việc",
    landfill: "Vận Hành Bãi Chôn Lấp",
    recycling: "Quản Lý Tái Chế",
    inventory: "Kho Vật Tư & Mua Sắm",
    docs: "Đặc Tả Kỹ Thuật ERP",
    language: "Ngôn Ngữ",
    userRole: "Vai Trò Người Dùng",
    carbonReduction: "Khấu Hao Carbon Offset",
    remainingCapacity: "Dung Tích Bãi Chôn Lấp Còn Lại",
    recoveryRate: "Tỷ Lệ Thu Hồi Tái Chế",
    fleetAvailability: "Khả Dụng Đội Xe",
    revenue: "Tổng Doanh Thu",
    collectionEfficiency: "Hiệu Suất Thu Gom",
    customerGrowth: "Tăng Trưởng Khách Hàng",
    activeJobs: "Công Việc Đang Chạy",
    aiForecasting: "Công Cụ Dự Đoán AI",
    driverApp: "Mobile App Tài Xế",
    supervisorApp: "Mobile App Giám Sát",
    technicianApp: "Mobile App Kỹ Thuật Viên",
    roleAccess: "Đã Kích Hoạt Kiểm Soát Quyền RBAC",
    createJob: "Giao Việc Mới",
    submit: "Xác Nhận",
    cancel: "Hủy Bỏ",
    search: "Tìm kiếm...",
    exportReport: "Xuất Báo Cáo BI",
    aiInsight: "Phân Tích Dự Đoán Trí Tuệ Nhân Tạo AI"
  }
};
