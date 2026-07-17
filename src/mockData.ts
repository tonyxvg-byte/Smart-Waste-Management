/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Customer, SalesLead, Transaction, Employee, Vehicle, Route, Job, LandfillLog, RecyclingLog, InventoryItem } from './types';

// Mock Customers
export const initialCustomers: Customer[] = [
  {
    id: 'CUST-101',
    name: 'Vientiane Capital Municipal Council',
    type: 'Government',
    address: 'Lane Xang Avenue, Vientiane, Laos',
    lat: 17.9632,
    lng: 102.6135,
    phone: '+856 21 213456',
    email: 'contact@vientiane.gov.la',
    contractDetails: 'Municipal solid waste management contract for Chanthabouly & Sisattanak districts.',
    contractStart: '2024-01-01',
    contractEnd: '2028-12-31',
    servicePackage: 'Custom Enterprise',
    monthlyBilling: 18500,
    outstandingDebt: 18500,
    wasteVolume: 420,
    wasteType: 'Municipal',
    satisfactionScore: 4.8,
    chargingType: 'Bulk',
    serviceFrequency: 7,
    collectionDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    bagCount: 0,
    serviceRate: 2640,
    serviceSum: 18480
  },
  {
    id: 'CUST-102',
    name: 'Champasak Industrial Estate Corp',
    type: 'Industrial',
    address: 'Sikhottabong Industrial Road, Champasak, Laos',
    lat: 14.1234,
    lng: 105.7623,
    phone: '+856 31 212 345',
    email: 'logistics@champasakindustrial.la',
    contractDetails: 'Daily industrial metal & toxic-free polymer sludge disposal collection.',
    contractStart: '2025-06-01',
    contractEnd: '2027-05-31',
    servicePackage: 'Premium',
    monthlyBilling: 12400,
    outstandingDebt: 0,
    wasteVolume: 280,
    wasteType: 'Hazardous',
    satisfactionScore: 4.5,
    chargingType: 'Per KG',
    serviceFrequency: 5,
    collectionDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    bagCount: 0,
    serviceRate: 2480,
    serviceSum: 12400
  },
  {
    id: 'CUST-103',
    name: 'Sino-Laos Railway Logistics Depot',
    type: 'Commercial',
    address: '450 Years Road, Vientiane, Laos',
    lat: 18.0245,
    lng: 102.6844,
    phone: '+856 20 55112233',
    email: 'env@laosrailway.com',
    contractDetails: 'Bi-weekly commercial packaging waste and wood pallet recovery.',
    contractStart: '2025-03-10',
    contractEnd: '2026-03-09',
    servicePackage: 'Standard',
    monthlyBilling: 6200,
    outstandingDebt: 6200,
    wasteVolume: 110,
    wasteType: 'Recyclable',
    satisfactionScore: 4.2,
    chargingType: 'Bulk',
    serviceFrequency: 2,
    collectionDays: ['Tue', 'Thu'],
    bagCount: 0,
    serviceRate: 3100,
    serviceSum: 6200
  },
  {
    id: 'CUST-104',
    name: 'Mekong Riverside Plaza & Residences',
    type: 'Residential',
    address: 'Quai Fa Ngum, Vientiane, Laos',
    lat: 17.9598,
    lng: 102.6021,
    phone: '+856 21 889922',
    email: 'facilities@mekongplaza.la',
    contractDetails: 'Daily residential organic & general dry waste collection with segregation bins.',
    contractStart: '2023-09-15',
    contractEnd: '2026-09-14',
    servicePackage: 'Standard',
    monthlyBilling: 4500,
    outstandingDebt: 4500,
    wasteVolume: 95,
    wasteType: 'Organic',
    satisfactionScore: 4.7,
    chargingType: 'Per Bags',
    serviceFrequency: 3,
    collectionDays: ['Mon', 'Wed', 'Fri'],
    bagCount: 50,
    serviceRate: 30,
    serviceSum: 4500
  },
  {
    id: 'CUST-105',
    name: 'Luang Prabang Tech Park Facility',
    type: 'Industrial',
    address: 'Phou Vao Road, Luang Prabang, Laos',
    lat: 19.8864,
    lng: 102.1345,
    phone: '+856 71 343 456',
    email: 'safety@luangprabangtp.la',
    contractDetails: 'E-waste segregation and certified circular recycling logs routing.',
    contractStart: '2025-01-15',
    contractEnd: '2026-12-31',
    servicePackage: 'Premium',
    monthlyBilling: 15800,
    outstandingDebt: 0,
    wasteVolume: 310,
    wasteType: 'Recyclable',
    satisfactionScore: 4.9,
    chargingType: 'On Call',
    serviceFrequency: 4,
    collectionDays: ['Mon', 'Tue', 'Thu', 'Fri'],
    bagCount: 0,
    serviceRate: 3950,
    serviceSum: 15800
  }
];

// Sales Leads
export const initialLeads: SalesLead[] = [
  {
    id: 'LEAD-501',
    name: 'Khamphouy Sayasene',
    company: 'Lao National Brewery Corp',
    email: 'khamphouy@laobeer.com',
    phone: '+856 20 99882211',
    value: 75000,
    stage: 'Proposal',
    source: 'Tender',
    createdAt: '2026-06-12',
  },
  {
    id: 'LEAD-502',
    name: 'Somchai Prasert',
    company: 'Thai Agri Foods PCL',
    email: 'somchai.p@thaiagri.co.th',
    phone: '+66 81 234 5678',
    value: 48000,
    stage: 'Negotiation',
    source: 'Website',
    createdAt: '2026-07-01',
  },
  {
    id: 'LEAD-503',
    name: 'Nguyen Van Thao',
    company: 'Vinamilk Processing Plant B',
    email: 'nvthao@vinamilk.com.vn',
    phone: '+84 90 876 5432',
    value: 120000,
    stage: 'Lead',
    source: 'Referral',
    createdAt: '2026-07-10',
  },
  {
    id: 'LEAD-504',
    name: 'Somsack Phomvihane',
    company: 'Savannakhet Special Economic Zone',
    email: 'director@sassez.gov.la',
    phone: '+856 41 211022',
    value: 230000,
    stage: 'Won',
    source: 'Tender',
    createdAt: '2026-05-20',
  }
];

// Financial Ledger Transactions
export const initialTransactions: Transaction[] = [
  {
    id: 'TX-2001',
    date: '2026-07-01',
    type: 'Revenue',
    category: 'Municipal Collections',
    account: 'Accounts Receivable',
    description: 'Vientiane Capital MSW Monthly Collection Invoice Payout',
    amount: 18500,
    department: 'Collection',
  },
  {
    id: 'TX-2002',
    date: '2026-07-02',
    type: 'Expense',
    category: 'Fleet Fueling',
    account: 'Accounts Payable',
    description: 'Bulk ultra-low-sulfur diesel restocking (15,000 Liters)',
    amount: 12200,
    department: 'Fleet',
  },
  {
    id: 'TX-2003',
    date: '2026-07-04',
    type: 'Revenue',
    category: 'Recyclables Sales',
    account: 'Accounts Receivable',
    description: 'Export of 80 tons bundled PET Bottle bales to Savannakhet Recyclers',
    amount: 9400,
    department: 'Recycling',
  },
  {
    id: 'TX-2004',
    date: '2026-07-06',
    type: 'Expense',
    category: 'Equipment Rental',
    account: 'Operating Cost',
    description: 'Landfill Bulldozer CAT D8T monthly lease fee payment',
    amount: 5400,
    department: 'Landfill',
  },
  {
    id: 'TX-2005',
    date: '2026-07-10',
    type: 'Expense',
    category: 'Staff Compensation',
    account: 'Payroll',
    description: 'Bi-weekly operations staff and driver payroll ledger',
    amount: 22400,
    department: 'Administration',
  },
  {
    id: 'TX-2006',
    date: '2026-07-12',
    type: 'Revenue',
    category: 'Hazardous Disposal',
    account: 'Accounts Receivable',
    description: 'Bangkok Industrial estate complex hazardous waste sorting fee',
    amount: 12400,
    department: 'Collection',
  }
];

// HR Employee Database
export const initialEmployees: Employee[] = [
  {
    id: 'EMP-001',
    name: 'Somphone Keobandith',
    position: 'Chief of Fleet Operations',
    department: 'Fleet',
    salary: 4200,
    attendanceRate: 98.4,
    leaveDaysTaken: 2,
    safetyTrainingCompleted: true,
    certifications: ['Heavy Fleet Safety Level 4', 'First Aid First Responder'],
    licenseExpiry: '2028-11-20',
    certificationExpiry: '2027-06-15',
    status: 'Active',
  },
  {
    id: 'EMP-002',
    name: 'Ketsana Vongphachanh',
    position: 'Lead Route Planner & Dispatcher',
    department: 'Operations',
    salary: 3100,
    attendanceRate: 99.1,
    leaveDaysTaken: 1,
    safetyTrainingCompleted: true,
    certifications: ['Logistics GIS Systems Specialist', 'OSHA Safety Standards'],
    licenseExpiry: '2030-05-14',
    certificationExpiry: '2026-12-10',
    status: 'Active',
  },
  {
    id: 'EMP-003',
    name: 'Bounmy Sisoulith',
    position: 'Heavy Equipment Compactor Operator',
    department: 'Operations',
    salary: 1900,
    attendanceRate: 94.5,
    leaveDaysTaken: 4,
    safetyTrainingCompleted: true,
    certifications: ['Class A Commercial License', 'Crane & Winch Operations'],
    licenseExpiry: '2026-10-01',
    certificationExpiry: '2026-09-15',
    status: 'Active',
  },
  {
    id: 'EMP-004',
    name: 'Noy Phommasone',
    position: 'Landfill Site Environmental Tech',
    department: 'Landfill',
    salary: 2800,
    attendanceRate: 97.2,
    leaveDaysTaken: 3,
    safetyTrainingCompleted: true,
    certifications: ['Methane gas sensor tech', 'Hazardous Waste Spill Protocols'],
    licenseExpiry: '2029-01-22',
    certificationExpiry: '2027-02-18',
    status: 'Active',
  },
  {
    id: 'EMP-005',
    name: 'Santi Douangdara',
    position: 'Recycling Sort Line Supervisor',
    department: 'Recycling',
    salary: 2300,
    attendanceRate: 96.0,
    leaveDaysTaken: 6,
    safetyTrainingCompleted: false, // Needs training alert!
    certifications: ['MRF Baler Machine Safety'],
    licenseExpiry: '2027-04-12',
    certificationExpiry: '2026-08-30', // Alert: expiring soon!
    status: 'Active',
  }
];

// Fleet Vehicles
export const initialVehicles: Vehicle[] = [
  {
    id: 'TRK-301',
    plateNumber: 'ກກ 7721 (Vientiane)',
    type: 'Compactor',
    fuelType: 'Diesel',
    capacity: 12.5,
    driverAssignment: 'Bounmy Sisoulith',
    fuelLevel: 84,
    status: 'Available',
    nextMaintenance: '2026-08-10',
    totalKm: 148200,
    lastOdometerUpdate: '2026-07-14',
  },
  {
    id: 'TRK-302',
    plateNumber: 'ກກ 5543 (Vientiane)',
    type: 'Roll-off Truck',
    fuelType: 'CNG',
    capacity: 18.0,
    driverAssignment: 'Anousone Chanthavong',
    fuelLevel: 32,
    status: 'On Route',
    nextMaintenance: '2026-07-20',
    totalKm: 98150,
    lastOdometerUpdate: '2026-07-15',
  },
  {
    id: 'TRK-303',
    plateNumber: 'EV-8840 (Vientiane)',
    type: 'Garbage Truck',
    fuelType: 'Electric',
    capacity: 8.0,
    driverAssignment: 'Phetsamone Thonglit',
    fuelLevel: 68,
    status: 'Available',
    nextMaintenance: '2026-09-01',
    totalKm: 24100,
    lastOdometerUpdate: '2026-07-15',
  },
  {
    id: 'EQ-04',
    plateNumber: 'LND-FL-4',
    type: 'Bulldozer',
    fuelType: 'Diesel',
    capacity: 25.0,
    driverAssignment: 'Sengaloun Sithideth',
    fuelLevel: 45,
    status: 'On Route', // actively pushing cover soil
    nextMaintenance: '2026-07-18', // soon!
    totalKm: 6800, // hours
    lastOdometerUpdate: '2026-07-15',
  },
  {
    id: 'TRK-305',
    plateNumber: 'ກກ 9910 (Vientiane)',
    type: 'Compactor',
    fuelType: 'Diesel',
    capacity: 14.0,
    driverAssignment: 'Phoutthasone Keo',
    fuelLevel: 10,
    status: 'In Maintenance', // Needs fuel & piston seal check
    nextMaintenance: '2026-07-15', // today!
    totalKm: 210500,
    lastOdometerUpdate: '2026-07-15',
  }
];

// Optimal Routing Simulations
export const initialRoutes: Route[] = [
  {
    id: 'RTE-701',
    name: 'Vientiane Central Commercial Route A',
    driverId: 'EMP-003',
    vehicleId: 'TRK-301',
    stops: ['Mekong Riverside Plaza', 'Lane Xang Ministry Zone', 'Sino-Laos Depot'],
    stopsCoords: [
      { name: 'Mekong Riverside Plaza', x: 350, y: 310, lat: 17.9625, lng: 102.6012 },
      { name: 'Lane Xang Ministry Zone', x: 210, y: 160, lat: 17.9734, lng: 102.6105 },
      { name: 'Sino-Laos Depot', x: 170, y: 110, lat: 17.9812, lng: 102.6189 }
    ],
    totalDistance: 24.8,
    estimatedDuration: 120,
    startLocation: 'Vientiane Depot Station North',
    endLocation: 'Phoukhyo Landfill Base Cell 4',
    fuelEstimated: 32,
    optimized: true,
    status: 'Active',
  },
  {
    id: 'RTE-702',
    name: 'Industrial Heavy Metal Collection Route',
    driverId: 'EMP-001',
    vehicleId: 'TRK-302',
    stops: ['Champasak Industrial Estate', 'Pakse Smelter Depot'],
    stopsCoords: [
      { name: 'Champasak Industrial Estate', x: 430, y: 180, lat: 15.1245, lng: 105.8123 },
      { name: 'Pakse Smelter Depot', x: 460, y: 260, lat: 15.1121, lng: 105.8234 }
    ],
    totalDistance: 112.5,
    estimatedDuration: 280,
    startLocation: 'Vientiane Central Logistics Hub',
    endLocation: 'Secured Hazardous Cell 1A',
    fuelEstimated: 145,
    optimized: true,
    status: 'Completed',
  },
  {
    id: 'RTE-703',
    name: 'Mekong Eco-Friendly Sweep',
    driverId: 'EMP-005',
    vehicleId: 'EV-8840',
    stops: ['Mekong Sector Residencies', 'Sisattanak Market Node', 'Chanthabouly Green Base'],
    stopsCoords: [
      { name: 'Mekong Sector Residencies', x: 300, y: 285, lat: 17.9542, lng: 102.5985 },
      { name: 'Sisattanak Market Node', x: 220, y: 240, lat: 17.9610, lng: 102.6020 },
      { name: 'Chanthabouly Green Base', x: 140, y: 200, lat: 17.9695, lng: 102.6075 }
    ],
    totalDistance: 15.4,
    estimatedDuration: 75,
    startLocation: 'Vientiane Depot Station North',
    endLocation: 'Recycling Facility (MRF)',
    fuelEstimated: 0,
    optimized: true,
    status: 'Pending',
  }
];

// Jobs Registry
export const initialJobs: Job[] = [
  {
    id: 'JOB-9001',
    title: 'Mekong Riverside Commercial Organic Purge',
    type: 'Waste Collection',
    status: 'In Progress',
    customerId: 'CUST-104',
    customerName: 'Mekong Riverside Plaza & Residences',
    address: 'Quai Fa Ngum, Vientiane, Laos',
    assignedTeam: 'Bounmy Sisoulith (Truck EV-8840)',
    priority: 'High',
    createdAt: '2026-07-15T08:00:00Z',
    notes: 'Access card is with guard gate. Container must be disinfected after loading.',
    checkInTime: '2026-07-15T09:12:00Z',
  },
  {
    id: 'JOB-9002',
    title: 'Bin Replacement at Sino-Laos Railway Depot',
    type: 'Bin Delivery',
    status: 'Assigned',
    customerId: 'CUST-103',
    customerName: 'Sino-Laos Railway Logistics Depot',
    address: '450 Years Road, Vientiane, Laos',
    assignedTeam: 'Phetsamone Thonglit',
    priority: 'Medium',
    createdAt: '2026-07-15T07:15:00Z',
    notes: 'Deliver 5 units of 1100L heavy-duty HDPE Blue Recycling containers.',
  },
  {
    id: 'JOB-9003',
    title: 'Customer Complaint: Odor issue at Lane Xang Corner',
    type: 'Complaint Resolution',
    status: 'Completed',
    customerId: 'CUST-101',
    customerName: 'Vientiane Capital Municipal Council',
    address: 'Lane Xang Avenue, Vientiane, Laos',
    assignedTeam: 'Santi Douangdara',
    priority: 'Critical',
    createdAt: '2026-07-14T10:00:00Z',
    completedAt: '2026-07-14T14:30:00Z',
    notes: 'Cleaned overflowing catch bin, applied bio-deodorizer compound. Photo uploaded.',
    photoUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=400&q=80',
    signatureName: 'K. Somvixay (Municipal Inspect)',
    signatureSvg: 'M10,20 Q15,10 30,30 T60,10',
    checkInTime: '2026-07-14T11:20:00Z',
    checkOutTime: '2026-07-14T14:25:00Z',
  }
];

// Landfill Weighbridge Logs
export const initialLandfillLogs: LandfillLog[] = [
  {
    id: 'LFL-8001',
    timestamp: '2026-07-15 09:34',
    truckId: 'TRK-301',
    driverName: 'Bounmy Sisoulith',
    wasteType: 'Municipal Solid Waste',
    weightIn: 24.12,
    weightOut: 12.80,
    netWeight: 11.32,
    cellLocation: 'Cell 4B (Active)',
    leachateLevel: 6.8, // pH
    methanePpm: 120,
  },
  {
    id: 'LFL-8002',
    timestamp: '2026-07-15 11:12',
    truckId: 'TRK-302',
    driverName: 'Anousone Chanthavong',
    wasteType: 'Commercial',
    weightIn: 32.40,
    weightOut: 14.50,
    netWeight: 17.90,
    cellLocation: 'Cell 3C (Dry Rubble)',
    leachateLevel: 7.1,
    methanePpm: 85,
  }
];

// Recycling Material Logs
export const initialRecyclingLogs: RecyclingLog[] = [
  {
    id: 'REC-2026-07',
    date: '2026-07',
    plasticTons: 85.4,
    paperTons: 142.1,
    metalTons: 44.5,
    glassTons: 62.8,
    organicTons: 210.0,
    baleInventoryCount: {
      plastic: 120,
      paper: 185,
      metal: 64,
    },
    revenueGenerated: 34500,
  }
];

// Warehouse Spare parts & inventories
export const initialInventoryItems: InventoryItem[] = [
  {
    id: 'INV-401',
    name: 'Hydraulic Compactor Piston Cylinder Seal V4',
    category: 'Spare Parts',
    quantity: 14,
    unit: 'pcs',
    minAlertThreshold: 5,
    supplier: 'CAT Heavy Parts Bangkok',
    lastRestocked: '2026-06-20',
  },
  {
    id: 'INV-402',
    name: 'Ultra-Low Sulfur Diesel (Storage Tank A)',
    category: 'Fuel',
    quantity: 18500,
    unit: 'Liters',
    minAlertThreshold: 5000,
    supplier: 'Plus Lao Fuel Distributor',
    lastRestocked: '2026-07-10',
  },
  {
    id: 'INV-403',
    name: '1100L Blue Heavy Duty Mobile Waste Bin with Wheels',
    category: 'Bins',
    quantity: 120,
    unit: 'Units',
    minAlertThreshold: 30,
    supplier: 'Zhejiang Environmental Molding Ltd',
    lastRestocked: '2026-05-14',
  },
  {
    id: 'INV-404',
    name: 'Industrial Nitrile Acid-Resistant Gloves (Box of 50)',
    category: 'PPE',
    quantity: 4, // Critical alert! Under threshold of 10!
    unit: 'Boxes',
    minAlertThreshold: 10,
    supplier: 'Safety First Bangkok Co',
    lastRestocked: '2026-04-01',
  }
];

// Technical specifications templates
export const documentationContent = {
  architecture: `
  [Smart Waste ERP Platform] - System Integration Map
  =============================================================

          +-------------------------------------------------+
          |            CLIENT LAYER (Vite SPA React)       |
          |  - Multi-lingual Desktop Hub (Admin, Execs)     |
          |  - Companion Mobile App Simulation (Drivers)     |
          +------------------------+------------------------+
                                   |
                                   v  (JSON / REST over SSL)
          +------------------------+------------------------+
          |             GATEWAY & AUTHENTICATION            |
          |  - Nginx Reverse Proxy (Port 3000 Ingress)     |
          |  - JWT Bearer Verification & Role-Based RBAC    |
          +------------------------+------------------------+
                                   |
                                   v  (Internal VPC Route)
          +------------------------+------------------------+
          |       ENTERPRISE BACKEND SERVICE (NestJS/Node)  |
          |  - CRM, Fleet Scheduling & AI Dispatching Logics  |
          |  - Weighbridge API & Environmental Compliance    |
          +------------------------+------------------------+
                                   |
          +------------------------+------------------------+
          |            DATABASE SCHEMA & GEOSPATIAL         |
          |  - PostgreSQL Database (Durable State)          |
          |  - PostGIS Extension (GPS breadcrumbs & Geo)    |
          +-------------------------------------------------+
  `,
  erd: `
  [DATABASE ENTITY RELATIONSHIP DIAGRAM (ERD)]
  ========================================================================

  +------------------+         +------------------+         +------------------+
  |    CUSTOMERS     |         |      JOBS        |         |  WEIGHBRIDGE LOG |
  +------------------+         +------------------+         +------------------+
  | id (PK, UUID)    |<--------| id (PK, UUID)    |         | id (PK, UUID)    |
  | name             |         | title            |         | timestamp        |
  | type (enum)      |         | type (enum)      |         | truck_id (FK)    |------>+
  | address          |         | status (enum)    |         | driver_name      |       |
  | gps_loc (POINT)  |         | customer_id (FK) |         | waste_type       |       |
  | service_package  |         | assigned_team    |         | weight_in        |       |
  | monthly_billing  |         | notes            |         | weight_out       |       |
  | waste_volume     |         | photo_url        |         | net_weight       |       |
  +------------------+         | signature_name   |         | cell_location    |       |
                               +------------------+         +------------------+       |
                                                                                       |
  +------------------+         +------------------+         +------------------+       |
  |    EMPLOYEES     |         |     VEHICLES     |         |    VEHICLES      |       |
  +------------------+         +------------------+         +------------------+       |
  | id (PK)          |<--------| id (PK)          |<--------| id (PK)          |       |
  | name             |         | plate_number     |         | status (enum)    |<------+
  | position         |         | type (enum)      |         | total_km         |
  | department       |         | fuel_type        |         | fuel_level       |
  | safety_training  |         | driver_id (FK)   |         | driver_id (FK)   |
  +------------------+         +------------------+         +------------------+
  `,
  api: [
    { method: 'POST', path: '/api/v1/auth/login', desc: 'Secure login, returns JWT and user roles/RBAC boundaries.' },
    { method: 'GET', path: '/api/v1/customers', desc: 'Fetch all branch customers, filter by type or active billing range.' },
    { method: 'POST', path: '/api/v1/customers', desc: 'Create a customer node, geocode address coordinates via Mapbox/OSM.' },
    { method: 'GET', path: '/api/v1/fleet/status', desc: 'Return live telemetry updates for compactors, fuel levels, and alerts.' },
    { method: 'POST', path: '/api/v1/routes/optimize', desc: 'Trigger AI Route Optimizer, geocode constraints, calculate best ETA & fuel reduction.' },
    { method: 'GET', path: '/api/v1/jobs/active', desc: 'Fetch task dispatch logs for drivers and technicians.' },
    { method: 'PUT', path: '/api/v1/jobs/:id/complete', desc: 'Post sign-off signature SVG, check-out GPS coords, and active photo asset.' },
    { method: 'POST', path: '/api/v1/landfill/weighbridge', desc: 'Create real-time weighbridge reading with net tonnage subtraction.' }
  ],
  roadmap: [
    { phase: 'Phase 1: Foundation (Q3-Q4 2026)', items: ['Provision Cloud SQL PostgreSQL / PostGIS databases.', 'Build NestJS backend boilerplate with multi-tenant CRM, HR modules, & JWT Auth.', 'Deploy Vite frontend React framework with multi-lingual support Lao, English, Chinese, French.'] },
    { phase: 'Phase 2: Fleet GPS & AI Dispatch (Q1-Q2 2027)', items: ['Integrate IoT GPS hardware protocols into Heavy Garbage Trucks & Bulldozers.', 'Launch Route Optimization algorithm based on fuel consumption coefficients.', 'Implement interactive companion mobile app views for collection drivers.'] },
    { phase: 'Phase 3: Weighbridge & Circular Economy (Q3-Q4 2027)', items: ['Integrate digital serial scales in landfill weighbridges directly via MQTT.', 'Launch Recycling MRF tracking, material recovery analytics, & automated packaging sales invoicing.', 'Embed methane telemetry alerts and leachate groundwater environmental reports.'] },
    { phase: 'Phase 4: Advanced ERP & Scale (Q1-Q2 2028)', items: ['Connect SAP/Oracle Financial GL ledger APIs for automated tax filings & balance sheets.', 'Deploy predictive AI engines for Customer Churn & landfill compaction remaining volume.', 'Complete certification of ISO 27001 Cybersecurity controls and Multi-Branch operations.'] }
  ],
  cybersecurity: `
  [ENTERPRISE CYBERSECURITY CONTROLS FRAMEWORK]
  ==============================================================

  1. IDENTIFICATION & ACCESS MANAGEMENT (IAM):
     - Role-Based Access Control (RBAC) is enforced at the controller level on every endpoint.
     - Multi-Factor Authentication (MFA) required for admin, finance, and super-admin accounts.
     - Argon2id password hashing + secure JWT session expiration.

  2. DATA ENCRYPTION & GIS SECURE PATHS:
     - All API transits are encrypted using TLS 1.3 with AES-GCM-256.
     - Database rests securely encrypted using AWS KMS-managed customer keys.
     - GPS telemetry is parsed through signed, ephemeral web-sockets, blinding exact driver locations after route shifts.

  3. NETWORK & PERIMETER SECURITIES:
     - API is housed behind Web Application Firewalls (AWS WAF) preventing DDoS, SQL-injection, and XSS.
     - Isolated VPC structure with private database subnets and restricted Bastion Jump host.

  4. COMPLIANCE & AUDIT LOGS:
     - Detailed database logs track "Who accessed what file" (mandatory for government and medical waste custody).
     - Full compliance with ISO 27001 (Security) & ISO 14001 (Environmental) documentation track.
  `,
  disasterRecovery: `
  [BUSINESS CONTINUITY & DISASTER RECOVERY (BC/DR) PROTOCOL]
  ========================================================================

  1. RECOVERY OBJECTIVES:
     - Recovery Point Objective (RPO): < 5 Minutes (Database transactions backup).
     - Recovery Time Objective (RTO): < 1 Hour (Entire system recovery to secondary AWS region).

  2. BACKUP PIPELINE:
     - PostgreSQL database employs automated Point-in-Time Recovery (PITR) with continuous WAL streaming.
     - Multi-region S3 storage for photo uploads and driver signatures with daily synchronization.

  3. EMERGENCY OFF-ROUTE DRIVER FALLBACK (OFFLINE MODE):
     - Companion Mobile Apps cache active jobs and map tiles locally via SQLite.
     - When network coverage fails in remote landfill sites, GPS track points are stored in local storage and batch uploaded when connection resumes.

  4. DRILL INTERVALS:
     - Bi-annual live simulation exercises to restore state from automated backups to isolated sandbox containers.
  `,
  costEstimate: {
    licensing: [
      { item: 'AWS ECS Cloud Compute (Auto-scaling API clusters)', monthlyCost: 480, annualCost: 5760 },
      { item: 'AWS RDS Multi-AZ PostgreSQL Database + PostGIS Storage', monthlyCost: 350, annualCost: 4200 },
      { item: 'Mapbox Navigation & Vector Tiles API (Commercial pack)', monthlyCost: 180, annualCost: 2160 },
      { item: 'SMS Dispatch / Twilio Gateway integration APIs', monthlyCost: 90, annualCost: 1080 }
    ],
    implementation: [
      { service: 'Full-Stack ERP Core setup & GIS geofencing mapping', rate: '75 / hr', hours: 450, total: 33750 },
      { service: 'Driver, Supervisor & Tech Mobile App Companion systems', rate: '80 / hr', hours: 300, total: 24000 },
      { service: 'Environmental sensor IoT and Weighbridge scales bridges', rate: '95 / hr', hours: 150, total: 14250 }
    ]
  }
};
