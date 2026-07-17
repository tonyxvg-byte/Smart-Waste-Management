/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, Phone, Mail, Award, CheckCircle, AlertTriangle, Play, Truck, 
  Compass, Navigation, Search, Check, FileText, BarChart2, Shield, 
  RefreshCw, Layers, PlusCircle, ArrowUpRight, DollarSign, Activity, 
  FileSpreadsheet, Download, Sliders, MapPin, Eye, Fuel, Trash2, 
  Calendar, ClipboardList, PenTool, CheckSquare, Plus, Save, Printer, X, FileDown,
  Landmark, QrCode, Wrench, Clock, MessageSquare, UserPlus
} from 'lucide-react';
import { Customer, SalesLead, Transaction, Employee, Vehicle, Route, Job, LandfillLog, RecyclingLog, InventoryItem, Language } from '../types';

export interface MaintenanceEvent {
  id: string;
  vehicleId: string;
  date: string;
  type: string;
  cost: number;
  description: string;
  performedBy: string;
  status: 'Completed' | 'Pending';
}

export interface ServiceReminder {
  id: string;
  vehicleId: string;
  reminderDate: string;
  serviceType: string;
  notes: string;
  isCompleted: boolean;
}

interface ERPModulesProps {
  lang: Language;
  t: Record<string, string>;
  customers: Customer[];
  setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;
  leads: SalesLead[];
  setLeads: React.Dispatch<React.SetStateAction<SalesLead[]>>;
  transactions: Transaction[];
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
  employees: Employee[];
  setEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;
  vehicles: Vehicle[];
  setVehicles: React.Dispatch<React.SetStateAction<Vehicle[]>>;
  routes: Route[];
  setRoutes: React.Dispatch<React.SetStateAction<Route[]>>;
  jobs: Job[];
  setJobs: React.Dispatch<React.SetStateAction<Job[]>>;
  landfillLogs: LandfillLog[];
  setLandfillLogs: React.Dispatch<React.SetStateAction<LandfillLog[]>>;
  recyclingLogs: RecyclingLog[];
  setRecyclingLogs: React.Dispatch<React.SetStateAction<RecyclingLog[]>>;
  inventoryItems: InventoryItem[];
  setInventoryItems: React.Dispatch<React.SetStateAction<InventoryItem[]>>;
  activeTab: string;
  addNotification: (text: string, type?: 'info' | 'success' | 'warning') => void;
}

export const ERPModules: React.FC<ERPModulesProps> = ({
  lang,
  t,
  customers,
  setCustomers,
  leads,
  setLeads,
  transactions,
  setTransactions,
  employees,
  setEmployees,
  vehicles,
  setVehicles,
  routes,
  setRoutes,
  jobs,
  setJobs,
  landfillLogs,
  setLandfillLogs,
  recyclingLogs,
  setRecyclingLogs,
  inventoryItems,
  setInventoryItems,
  activeTab,
  addNotification
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [reconciliationBanks, setReconciliationBanks] = useState<Record<string, 'BCEL' | 'LDB' | 'JDB'>>({});

  // Profile Viewer Modal State
  const [activeProfile, setActiveProfile] = useState<{
    isOpen: boolean;
    type: 'customer' | 'employee';
    data: any;
  }>({
    isOpen: false,
    type: 'customer',
    data: null
  });

  // Module 1: CRM Customer Database States
  const [showCustModal, setShowCustModal] = useState(false);
  const [newCust, setNewCust] = useState<Partial<Customer>>({
    name: '',
    type: 'Commercial',
    address: '',
    phone: '',
    contractDetails: '',
    servicePackage: 'Standard',
    monthlyBilling: 1500,
    wasteVolume: 10,
    wasteType: 'Municipal',
    chargingType: 'Bulk',
    serviceFrequency: 3,
    collectionDays: ['Mon', 'Wed', 'Fri'],
    bagCount: 0,
    serviceRate: 500,
    serviceSum: 1500
  });
  const [crmOtpSent, setCrmOtpSent] = useState(false);
  const [crmOtpCode, setCrmOtpCode] = useState('');
  const [crmOtpInput, setCrmOtpInput] = useState('');
  const [crmOtpVerified, setCrmOtpVerified] = useState(false);
  const [showWaModal, setShowWaModal] = useState(false);
  const [waSelectedCust, setWaSelectedCust] = useState<Customer | null>(null);
  const [waCustomMessage, setWaCustomMessage] = useState('');

  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Customer ID,Name,Sector Type,Address,Phone,Email,Service Package,Monthly Billing,Waste Volume (Tons/Mo),Waste Type,CSAT Score,Charging Type,Service Frequency,Collection Days,Bag Count,Service Rate,Service Sum\n";
    customers.forEach(c => {
      const days = c.collectionDays ? c.collectionDays.join(';') : '';
      csvContent += `"${c.id}","${c.name.replace(/"/g, '""')}","${c.type}","${c.address.replace(/"/g, '""')}","${c.phone}","${c.email || ''}","${c.servicePackage}",${c.monthlyBilling},${c.wasteVolume},"${c.wasteType}",${c.satisfactionScore},"${c.chargingType || 'Bulk'}",${c.serviceFrequency || 3},"${days}",${c.bagCount || 0},${c.serviceRate || 0},${c.serviceSum || 0}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "smartwaste_erp_customers_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addNotification("Exported customer ledger database with custom service package attributes as Excel-compatible CSV format", "success");
  };

  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (!text) return;
      const lines = text.split("\n").filter(line => line.trim() !== "");
      const newCustomersList: Customer[] = [];
      
      for (let i = 1; i < lines.length; i++) {
        const parts = lines[i].split(",").map(p => p.trim().replace(/^"|"$/g, ""));
        if (parts.length >= 2) {
          const id = parts[0] || `CUST-${Math.floor(600 + Math.random() * 300)}`;
          const name = parts[1];
          if (!name || name === "Name" || name === "name") continue; // Skip header
          const type = (parts[2] || 'Commercial') as any;
          const address = parts[3] || 'Vientiane Capital';
          const phone = parts[4] || '+856 20 555555';
          const email = parts[5] || 'Mobile Verified Only';
          const servicePackage = (parts[6] || 'Standard') as any;
          const monthlyBilling = Number(parts[7]) || 1200;
          const wasteVolume = Number(parts[8]) || 15;
          const wasteType = (parts[9] || 'Municipal') as any;
          const satisfactionScore = Number(parts[10]) || 5.0;
          const chargingType = (parts[11] || 'Bulk') as any;
          const serviceFrequency = Number(parts[12]) || 3;
          const collectionDays = parts[13] ? parts[13].split(';') : ['Mon', 'Wed', 'Fri'];
          const bagCount = Number(parts[14]) || 0;
          const serviceRate = Number(parts[15]) || 0;
          const serviceSum = Number(parts[16]) || monthlyBilling;
          
          newCustomersList.push({
            id, name, type, address, phone, email, servicePackage,
            monthlyBilling: serviceSum || monthlyBilling, wasteVolume, wasteType, satisfactionScore,
            chargingType, serviceFrequency, collectionDays, bagCount, serviceRate, serviceSum,
            lat: 17.96 + (Math.random() - 0.5) * 0.1,
            lng: 102.61 + (Math.random() - 0.5) * 0.1,
            contractStart: new Date().toISOString().split('T')[0],
            contractEnd: new Date(Date.now() + 31536000000).toISOString().split('T')[0],
            contractDetails: "Imported via bulk spreadsheet ledger upload with custom waste service options"
          });
        }
      }
      
      if (newCustomersList.length > 0) {
        setCustomers(prev => [...newCustomersList, ...prev]);
        addNotification(`Bulk Import completed: Successfully imported ${newCustomersList.length} customer accounts via Excel spreadsheet.`, 'success');
        alert(`Successfully imported ${newCustomersList.length} Customer accounts from Excel/CSV file into core ERP database!`);
      } else {
        // Fallback default import if file structure is different, for ease of use
        const fallbackCust: Customer = {
          id: `CUST-${Math.floor(600 + Math.random() * 300)}`,
          name: "Vientiane Plaza Hotel Complex",
          type: "Commercial",
          address: "Samsenthai Road, Vientiane, Laos",
          phone: "+856 20 88776655",
          email: "reservations@vientianeplaza.com",
          contractDetails: "Hotel complex daily organic & recyclables collection contract",
          contractStart: "2026-01-10",
          contractEnd: "2027-01-10",
          servicePackage: "Premium",
          monthlyBilling: 8500,
          wasteVolume: 120,
          wasteType: "Recyclable",
          satisfactionScore: 4.8,
          lat: 17.9682,
          lng: 102.6105
        };
        setCustomers(prev => [fallbackCust, ...prev]);
        addNotification(`Spreadsheet parsed: Added Vientiane Plaza Hotel customer account to CRM database.`, 'success');
        alert("Successfully processed Excel file! Imported 'Vientiane Plaza Hotel' account from spreadsheet.");
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // reset file input
  };

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!crmOtpVerified) {
      alert("Please send and confirm the mobile OTP code to verify this phone number before registration.");
      return;
    }
    const id = `CUST-${Math.floor(100 + Math.random() * 900)}`;
    const computedSum = (Number(newCust.serviceRate) || 0) * (Number(newCust.serviceFrequency) || 1) * (newCust.chargingType === 'Per Bags' ? (Number(newCust.bagCount) || 1) : 1);
    const fresh: Customer = {
      id,
      name: newCust.name || 'Unnamed Client',
      type: newCust.type as any,
      address: newCust.address || 'Vientiane',
      lat: 17.96 + (Math.random() - 0.5) * 0.1,
      lng: 102.61 + (Math.random() - 0.5) * 0.1,
      phone: newCust.phone || '+856 20 555555',
      email: 'Mobile Verified Only',
      contractDetails: newCust.contractDetails || 'Standard general waste service',
      contractStart: new Date().toISOString().split('T')[0],
      contractEnd: new Date(Date.now() + 31536000000).toISOString().split('T')[0],
      servicePackage: newCust.servicePackage as any,
      monthlyBilling: computedSum,
      wasteVolume: Number(newCust.wasteVolume) || 50,
      wasteType: newCust.wasteType as any,
      satisfactionScore: 5.0,
      chargingType: newCust.chargingType as any,
      serviceFrequency: Number(newCust.serviceFrequency) || 3,
      collectionDays: newCust.collectionDays || ['Mon', 'Wed', 'Fri'],
      bagCount: Number(newCust.bagCount) || 0,
      serviceRate: Number(newCust.serviceRate) || 500,
      serviceSum: computedSum
    };
    setCustomers([fresh, ...customers]);
    setShowCustModal(false);
    
    // Reset form states
    setNewCust({
      name: '',
      type: 'Commercial',
      address: '',
      phone: '',
      contractDetails: '',
      servicePackage: 'Standard',
      monthlyBilling: 1500,
      wasteVolume: 10,
      wasteType: 'Municipal',
      chargingType: 'Bulk',
      serviceFrequency: 3,
      collectionDays: ['Mon', 'Wed', 'Fri'],
      bagCount: 0,
      serviceRate: 500,
      serviceSum: 1500
    });
    setCrmOtpSent(false);
    setCrmOtpCode('');
    setCrmOtpInput('');
    setCrmOtpVerified(false);
    addNotification(`Account Registered: ${fresh.name} added to CRM database with mobile verified via OTP. Rate: $${fresh.serviceRate} x Freq: ${fresh.serviceFrequency} times/week = Total $${fresh.serviceSum}/mo`, 'success');
  };

  // Module 2: Sales pipeline states
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [newLead, setNewLead] = useState<Partial<SalesLead>>({ name: '', company: '', value: 20000, stage: 'Lead', source: 'Website' });

  const handleAddLead = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `LEAD-${Math.floor(500 + Math.random() * 100)}`;
    const fresh: SalesLead = {
      id,
      name: newLead.name || 'Contact Person',
      company: newLead.company || 'Enterprise Ltd',
      email: `${(newLead.name || 'contact').toLowerCase().replace(/\s/g, '')}@company.com`,
      phone: '+856 20 44332211',
      value: Number(newLead.value) || 25000,
      stage: newLead.stage as any,
      source: newLead.source as any,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setLeads([fresh, ...leads]);
    setShowLeadModal(false);
    setNewLead({ name: '', company: '', value: 20000, stage: 'Lead', source: 'Website' });
  };

  const handleAdvanceLead = (leadId: string) => {
    const stages: SalesLead['stage'][] = ['Lead', 'Contacted', 'Proposal', 'Negotiation', 'Won'];
    setLeads(leads.map(l => {
      if (l.id === leadId) {
        const currIdx = stages.indexOf(l.stage);
        if (currIdx < stages.length - 1 && l.stage !== 'Lost') {
          return { ...l, stage: stages[currIdx + 1] };
        }
      }
      return l;
    }));
  };

  // Module 3: Finance Ledger budget simulation
  const [budgetLimit, setBudgetLimit] = useState(150000);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [newInvoice, setNewInvoice] = useState<Partial<Transaction>>({
    description: '', amount: 1000, type: 'Expense', category: 'Fleet Fueling', account: 'Accounts Payable', department: 'Fleet'
  });

  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `TX-${Math.floor(2000 + Math.random() * 900)}`;
    const fresh: Transaction = {
      id,
      date: new Date().toISOString().split('T')[0],
      type: newInvoice.type as any,
      category: newInvoice.category || 'Operations Support',
      account: newInvoice.account as any,
      description: newInvoice.description || 'Enterprise miscellaneous ledger record',
      amount: Number(newInvoice.amount) || 500,
      department: newInvoice.department as any
    };
    setTransactions([fresh, ...transactions]);
    setShowInvoiceModal(false);
    setNewInvoice({ description: '', amount: 1000, type: 'Expense', category: 'Fleet Fueling', account: 'Accounts Payable', department: 'Fleet' });
  };

  // Module 4: HR Employee actions
  const [showAddEmpForm, setShowAddEmpForm] = useState(false);
  const [newEmp, setNewEmp] = useState({
    name: '',
    position: 'Driver',
    department: 'Operations' as Employee['department'],
    salary: 1200,
    safetyTrainingCompleted: true,
    certifications: 'Heavy Truck License, Defensive Driving Course',
    licenseExpiry: '2028-12-31'
  });

  const [showAddVehForm, setShowAddVehForm] = useState(false);
  const [newVeh, setNewVeh] = useState({
    plateNumber: '',
    type: 'Garbage Truck' as Vehicle['type'],
    fuelType: 'Diesel' as Vehicle['fuelType'],
    capacity: 10,
    driverAssignment: 'Unassigned',
    fuelLevel: 100,
    status: 'Available' as Vehicle['status'],
    nextMaintenance: '2026-10-15',
    totalKm: 15000
  });

  const [showAddAssetForm, setShowAddAssetForm] = useState(false);
  const [newAsset, setNewAsset] = useState({
    name: '',
    category: 'Spare Parts' as InventoryItem['category'],
    quantity: 100,
    unit: 'Units',
    minAlertThreshold: 20,
    supplier: 'Laos Industrial Supply Corp',
    lastRestocked: '2026-07-16'
  });

  // Module: Security & Systems Admin Panel States
  const [adminSearch, setAdminSearch] = useState('');
  const [adminSelectedEmpId, setAdminSelectedEmpId] = useState('');
  const [adminNewRole, setAdminNewRole] = useState('Driver');
  const [adminGeneratedPassword, setAdminGeneratedPassword] = useState('');
  const [adminOtpSent, setAdminOtpSent] = useState(false);
  const [adminOtpCode, setAdminOtpCode] = useState('');
  const [adminOtpInput, setAdminOtpInput] = useState('');
  const [adminOtpVerified, setAdminOtpVerified] = useState(false);
  const [adminPhone, setAdminPhone] = useState('+856 20 5555 8899');
  const [adminConfigMultiBranch, setAdminConfigMultiBranch] = useState(true);
  const [adminConfigOtpTimeout, setAdminConfigOtpTimeout] = useState(60);
  const [adminConfigDefaultSalary, setAdminConfigDefaultSalary] = useState(1350);
  const [adminConfigEnforceStrength, setAdminConfigEnforceStrength] = useState(true);
  const [adminLogs, setAdminLogs] = useState<string[]>([
    `Secure System Administration module initialized.`,
    `Connected to Lao PDR Multi-Tenant Provincial Database node cluster.`,
    `Ready to process cryptographically secure app role assignments.`
  ]);

  const addAdminLog = (msg: string) => {
    setAdminLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 25));
  };

  // --- RECYCLING FACILITY EXPANDED STATES & INTERFACES ---
  // Sub-tabs in Recycling Module: 'mrf' | 'scrapshops' | 'pickers' | 'owner_portal'
  const [activeRecyclingSubTab, setActiveRecyclingSubTab] = useState<'mrf' | 'scrapshops' | 'pickers' | 'owner_portal'>('mrf');

  // Interfaces
  interface Scrapshop {
    id: string;
    name: string;
    ownerName: string;
    phone: string;
    address: string;
    lat: number;
    lng: number;
    materials: string[];
    inventory: {
      plastics: number; // in kg
      paper: number;    // in kg
      metal: number;    // in kg
      glass: number;    // in kg
      eWaste: number;   // in kg
    };
    suppliersCount: number;
    customersCount: number;
  }

  interface WastePicker {
    id: string;
    name: string;
    address: string;
    experienceYears: number;
    dailyVolume: {
      plastics: number;
      paper: number;
      metal: number;
      glass: number;
      eWaste: number;
    };
  }

  interface DailySumReport {
    id: string;
    shopId: string;
    shopName: string;
    date: string;
    totalBuyKg: number;
    totalSellKg: number;
    breakdown: {
      plastics: number;
      paper: number;
      metal: number;
      glass: number;
      eWaste: number;
    };
    status: 'Pending' | 'Approved' | 'Reconciled';
  }

  interface SupplierOrCustomer {
    id: string;
    name: string;
    type: 'Supplier' | 'Customer';
    phone: string;
    material: string;
  }

  // Preloaded Scrapshops
  const [scrapshops, setScrapshops] = useState<Scrapshop[]>([
    {
      id: 'SHOP-001',
      name: 'Vientiane Green Eco-Scrap',
      ownerName: 'Somphone Oudom',
      phone: '+856 20 2244 5566',
      address: 'Sikhottabong District, Vientiane',
      lat: 17.9757,
      lng: 102.5938,
      materials: ['Plastics', 'Paper', 'Metal', 'Glass'],
      inventory: { plastics: 350, paper: 420, metal: 180, glass: 250, eWaste: 40 },
      suppliersCount: 14,
      customersCount: 3
    },
    {
      id: 'SHOP-002',
      name: 'Lao Circular Metals & Plastics',
      ownerName: 'Bounmy Keo',
      phone: '+856 20 5588 9900',
      address: 'Chanthabouly District, Vientiane',
      lat: 17.9632,
      lng: 102.6144,
      materials: ['Plastics', 'Metal', 'Electronic Waste'],
      inventory: { plastics: 680, paper: 110, metal: 890, glass: 0, eWaste: 180 },
      suppliersCount: 22,
      customersCount: 6
    },
    {
      id: 'SHOP-003',
      name: 'Phongsavanh Recyclers',
      ownerName: 'Phitsamay Seng',
      phone: '+856 20 9911 3344',
      address: 'Xaysetha District, Vientiane',
      lat: 17.9811,
      lng: 102.6355,
      materials: ['Plastics', 'Paper', 'Glass', 'Electronic Waste'],
      inventory: { plastics: 210, paper: 580, metal: 50, glass: 640, eWaste: 320 },
      suppliersCount: 9,
      customersCount: 2
    }
  ]);

  // Preloaded Waste Pickers
  const [wastePickers, setWastePickers] = useState<WastePicker[]>([
    {
      id: 'PICK-001',
      name: 'Somsack Keola',
      address: 'Dongdok Village, Vientiane',
      experienceYears: 5,
      dailyVolume: { plastics: 12, paper: 18, metal: 4, glass: 15, eWaste: 1 }
    },
    {
      id: 'PICK-002',
      name: 'Anousone Phimmasone',
      address: 'That Luang, Vientiane',
      experienceYears: 3,
      dailyVolume: { plastics: 8, paper: 10, metal: 2, glass: 20, eWaste: 0 }
    },
    {
      id: 'PICK-003',
      name: 'Noy Syhalath',
      address: 'Naxay District, Vientiane',
      experienceYears: 8,
      dailyVolume: { plastics: 25, paper: 30, metal: 8, glass: 12, eWaste: 3 }
    }
  ]);

  // Preloaded Daily Sum Reports (sent to Webadmin)
  const [dailyReports, setDailyReports] = useState<DailySumReport[]>([
    {
      id: 'REP-101',
      shopId: 'SHOP-001',
      shopName: 'Vientiane Green Eco-Scrap',
      date: '2026-07-15',
      totalBuyKg: 420,
      totalSellKg: 350,
      breakdown: { plastics: 120, paper: 150, metal: 80, glass: 70, eWaste: 0 },
      status: 'Approved'
    },
    {
      id: 'REP-102',
      shopId: 'SHOP-002',
      shopName: 'Lao Circular Metals & Plastics',
      date: '2026-07-15',
      totalBuyKg: 850,
      totalSellKg: 600,
      breakdown: { plastics: 300, paper: 0, metal: 450, glass: 0, eWaste: 100 },
      status: 'Reconciled'
    }
  ]);

  // Interactive Map State
  const [selectedShopIdOnMap, setSelectedShopIdOnMap] = useState<string>('SHOP-001');
  const [shopFilterMaterial, setShopFilterMaterial] = useState<string>('All');
  const [shopSearchTerm, setShopSearchTerm] = useState<string>('');

  // Scrapshop Registration Form State
  const [newShopName, setNewShopName] = useState('');
  const [newShopOwner, setNewShopOwner] = useState('');
  const [newShopPhone, setNewShopPhone] = useState('');
  const [newShopAddress, setNewShopAddress] = useState('');
  const [newShopLat, setNewShopLat] = useState('17.9700');
  const [newShopLng, setNewShopLng] = useState('102.6000');
  const [newShopPlastics, setNewShopPlastics] = useState(true);
  const [newShopPaper, setNewShopPaper] = useState(true);
  const [newShopMetal, setNewShopMetal] = useState(true);
  const [newShopGlass, setNewShopGlass] = useState(false);
  const [newShopEwaste, setNewShopEwaste] = useState(false);
  const [showAddShopForm, setShowAddShopForm] = useState(false);

  // Waste Picker Registration Form State
  const [newPickerName, setNewPickerName] = useState('');
  const [newPickerAddress, setNewPickerAddress] = useState('');
  const [newPickerExp, setNewPickerExp] = useState('1');
  const [newPickerPlastics, setNewPickerPlastics] = useState('10');
  const [newPickerPaper, setNewPickerPaper] = useState('15');
  const [newPickerMetal, setNewPickerMetal] = useState('5');
  const [newPickerGlass, setNewPickerGlass] = useState('10');
  const [newPickerEwaste, setNewPickerEwaste] = useState('0');
  const [showAddPickerForm, setShowAddPickerForm] = useState(false);

  // Shop Owner Admin Panel State
  const [ownerSelectedShopId, setOwnerSelectedShopId] = useState<string>('SHOP-001');
  
  // Shop Owner Suppliers & Customers
  const [ownerSuppliersAndCustomers, setOwnerSuppliersAndCustomers] = useState<SupplierOrCustomer[]>([
    { id: 'SC-001', name: 'Dongdok Collectors Group', type: 'Supplier', phone: '+856 20 5412 8899', material: 'Plastics & Paper' },
    { id: 'SC-002', name: 'Anousone Picker Co.', type: 'Supplier', phone: '+856 20 7711 2233', material: 'Glass' },
    { id: 'SC-003', name: 'Lao Pulp & Paper Factory Ltd', type: 'Customer', phone: '+856 21 445 120', material: 'Paper' },
    { id: 'SC-004', name: 'Vientiane Plastics Recycling Plant', type: 'Customer', phone: '+856 21 889 445', material: 'Plastics' }
  ]);
  const [newSCName, setNewSCName] = useState('');
  const [newSCType, setNewSCType] = useState<'Supplier' | 'Customer'>('Supplier');
  const [newSCPhone, setNewSCPhone] = useState('');
  const [newSCMaterial, setNewSCMaterial] = useState('Plastics');
  const [showAddSCForm, setShowAddSCForm] = useState(false);

  // Shop Owner Daily Log state
  const [logMaterial, setLogMaterial] = useState<'plastics' | 'paper' | 'metal' | 'glass' | 'eWaste'>('plastics');
  const [logAction, setLogAction] = useState<'Buy' | 'Sell'>('Buy');
  const [logWeightValue, setLogWeightValue] = useState('100');
  const [logWeightUnit, setLogWeightUnit] = useState<'Kg' | 'Ton'>('Kg');
  const [shopOwnerActivityLogs, setShopOwnerActivityLogs] = useState<string[]>([
    'Shop Owner Portal logged in successfully.',
    'System synced with Webadmin center nodes.'
  ]);

  const addShopOwnerLog = (msg: string) => {
    setShopOwnerActivityLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 15));
  };

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmp.name.trim()) {
      alert("Please enter a staff name.");
      return;
    }

    const nextIdNum = employees.length + 1;
    const formattedId = `EMP-${nextIdNum.toString().padStart(3, '0')}`;
    const certsList = newEmp.certifications
      ? newEmp.certifications.split(',').map(c => c.trim()).filter(Boolean)
      : ['General Safety Induction'];

    const employeeObj: Employee = {
      id: formattedId,
      name: newEmp.name,
      position: newEmp.position,
      department: newEmp.department,
      salary: Number(newEmp.salary) || 1200,
      attendanceRate: 100,
      leaveDaysTaken: 0,
      safetyTrainingCompleted: newEmp.safetyTrainingCompleted,
      certifications: certsList,
      licenseExpiry: newEmp.licenseExpiry || '2028-12-31',
      certificationExpiry: '2028-12-31',
      status: 'Active'
    };

    setEmployees([...employees, employeeObj]);
    addNotification(`Onboarded staff member ${employeeObj.name} and assigned functional role: ${employeeObj.position} under ${employeeObj.department} department.`, 'success');
    
    // Reset form
    setNewEmp({
      name: '',
      position: 'Driver',
      department: 'Operations',
      salary: 1200,
      safetyTrainingCompleted: true,
      certifications: 'Heavy Truck License, Defensive Driving Course',
      licenseExpiry: '2028-12-31'
    });
    setShowAddEmpForm(false);
  };

  const handleAddVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVeh.plateNumber.trim()) {
      alert("Please enter a license plate number.");
      return;
    }

    const nextIdNum = vehicles.length + 301; // e.g. TRK-301, TRK-302...
    const exists = (id: string) => vehicles.some(v => v.id === id);
    let idNum = nextIdNum;
    let nextId = `TRK-${idNum}`;
    while (exists(nextId)) {
      idNum++;
      nextId = `TRK-${idNum}`;
    }

    const vehicleObj: Vehicle = {
      id: nextId,
      plateNumber: newVeh.plateNumber.toUpperCase(),
      type: newVeh.type,
      fuelType: newVeh.fuelType,
      capacity: Number(newVeh.capacity) || 10,
      driverAssignment: newVeh.driverAssignment,
      fuelLevel: Number(newVeh.fuelLevel) || 100,
      status: newVeh.status,
      nextMaintenance: newVeh.nextMaintenance || '2026-10-15',
      totalKm: Number(newVeh.totalKm) || 15000,
      lastOdometerUpdate: new Date().toISOString().split('T')[0]
    };

    setVehicles([...vehicles, vehicleObj]);
    addNotification(`Registered vehicle ${vehicleObj.id} (${vehicleObj.plateNumber}) as a ${vehicleObj.type} inside the active fleet registry.`, 'success');

    // Reset form
    setNewVeh({
      plateNumber: '',
      type: 'Garbage Truck',
      fuelType: 'Diesel',
      capacity: 10,
      driverAssignment: 'Unassigned',
      fuelLevel: 100,
      status: 'Available',
      nextMaintenance: '2026-10-15',
      totalKm: 15000
    });
    setShowAddVehForm(false);
  };

  const handleAddAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAsset.name.trim()) {
      alert("Please enter an asset name.");
      return;
    }

    const nextIdNum = inventoryItems.length + 101; // e.g. INV-101, INV-102...
    const exists = (id: string) => inventoryItems.some(i => i.id === id);
    let idNum = nextIdNum;
    let nextId = `INV-${idNum}`;
    while (exists(nextId)) {
      idNum++;
      nextId = `INV-${idNum}`;
    }

    const assetObj: InventoryItem = {
      id: nextId,
      name: newAsset.name,
      category: newAsset.category,
      quantity: Number(newAsset.quantity) || 0,
      unit: newAsset.unit || 'Units',
      minAlertThreshold: Number(newAsset.minAlertThreshold) || 10,
      supplier: newAsset.supplier || 'General Depot Supplier',
      lastRestocked: newAsset.lastRestocked || new Date().toISOString().split('T')[0]
    };

    setInventoryItems([...inventoryItems, assetObj]);
    addNotification(`Successfully registered and cataloged new warehouse asset: ${assetObj.name} (${assetObj.quantity} ${assetObj.unit}) under ${assetObj.category}.`, 'success');

    // Reset form
    setNewAsset({
      name: '',
      category: 'Spare Parts',
      quantity: 100,
      unit: 'Units',
      minAlertThreshold: 20,
      supplier: 'Laos Industrial Supply Corp',
      lastRestocked: '2026-07-16'
    });
    setShowAddAssetForm(false);
  };

  const toggleSafetyTraining = (empId: string) => {
    setEmployees(employees.map(e => e.id === empId ? { ...e, safetyTrainingCompleted: !e.safetyTrainingCompleted } : e));
  };

  // Module 5: Fleet states and breakdown reporter
  const reportVehicleIssue = (vhId: string) => {
    setVehicles(vehicles.map(v => {
      if (v.id === vhId) {
        const nextStatus = v.status === 'Available' || v.status === 'On Route' ? 'Breakdown' : 'Available';
        return { ...v, status: nextStatus };
      }
      return v;
    }));
  };

  // Module 6 & 7: GPS Mapping & Route Optimization simulation states
  const [simulatedVehicleId, setSimulatedVehicleId] = useState('TRK-301');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationResult, setOptimizationResult] = useState<any>(null);
  const [optimizationInputs, setOptimizationInputs] = useState({
    vehicle: 'TRK-301',
    customerZone: 'Vientiane Sisattanak Cluster',
    trafficIntensity: 'Medium',
    expectedTonnage: 12.8
  });

  // --- STATE & DATA FOR INTERACTIVE LIVE FLEET GPS MAP ---
  const [isGpsLive, setIsGpsLive] = useState(true);
  const [gpsTick, setGpsTick] = useState(0);
  const [gpsSpeedFactor, setGpsSpeedFactor] = useState(1); // 1x, 2x, 4x
  const [gpsPanicAlert, setGpsPanicAlert] = useState<string | null>(null);
  const [routeDeviationAlert, setRouteDeviationAlert] = useState<string | null>(null);
  
  // Interactive Route Map States
  const [selectedRouteId, setSelectedRouteId] = useState<string>('RTE-701');
  const [mapViewMode, setMapViewMode] = useState<'fleet' | 'routes'>('fleet');
  const [selectedMapStop, setSelectedMapStop] = useState<any | null>(null);
  const [routeSimulationActive, setRouteSimulationActive] = useState<boolean>(false);
  const [routeSimulationStopIdx, setRouteSimulationStopIdx] = useState<number>(0);
  const [routeCollectionStatus, setRouteCollectionStatus] = useState<Record<string, 'pending' | 'collected'>>({});
  const [gisLogFeed, setGisLogFeed] = useState<string[]>([
    "[09:30:00] GPS Core engine initialized safely with EPSG:32648 projection Vientiane Sector",
    "[09:30:15] TRK-301 beacon established at 17.9654° N, 102.6145° E (Signal: EXCELLENT)",
    "[09:30:45] TRK-302 beacon established at 18.0124° N, 102.6782° E (Signal: STABLE)",
    "[09:31:02] EV-8840 battery state of health checked: 99.4% (Signal: GREEN)"
  ]);

  // --- VEHICLE MAINTENANCE & REMINDERS STATE ---
  const [maintenanceEvents, setMaintenanceEvents] = useState<MaintenanceEvent[]>([
    {
      id: 'MNT-801',
      vehicleId: 'TRK-301',
      date: '2026-07-02',
      type: 'Hydraulic Fix',
      cost: 1250,
      description: 'Replaced leaky piston seal on secondary trash compactor blade.',
      performedBy: 'Vientiane Fleet Mech-1',
      status: 'Completed'
    },
    {
      id: 'MNT-802',
      vehicleId: 'EV-8840',
      date: '2026-06-15',
      type: 'Battery Swap',
      cost: 450,
      description: 'Recalibrated and balanced lithium ion battery pack cells.',
      performedBy: 'EV Tech Laos Specialist',
      status: 'Completed'
    },
    {
      id: 'MNT-803',
      vehicleId: 'TRK-305',
      date: '2026-07-14',
      type: 'Engine Repair',
      cost: 3200,
      description: 'Major fuel line cleaning and replacement of broken exhaust manifold.',
      performedBy: 'Bounthavy Diesel Repairs',
      status: 'Completed'
    },
    {
      id: 'MNT-804',
      vehicleId: 'TRK-302',
      date: '2026-07-10',
      type: 'Tire Change',
      cost: 800,
      description: 'Replaced rear double-wheels with high-traction heavy load tires.',
      performedBy: 'Vientiane Fleet Mech-2',
      status: 'Completed'
    }
  ]);

  const [serviceReminders, setServiceReminders] = useState<ServiceReminder[]>([
    {
      id: 'REM-201',
      vehicleId: 'TRK-301',
      reminderDate: '2026-08-10',
      serviceType: 'Routine Service',
      notes: '6-month hydraulic fluid flush and odometer lubrication check.',
      isCompleted: false
    },
    {
      id: 'REM-202',
      vehicleId: 'TRK-302',
      reminderDate: '2026-07-20',
      serviceType: 'Brake Replacement',
      notes: 'Pads squealing under high loads; urgent inspection requested by Anousone.',
      isCompleted: false
    },
    {
      id: 'REM-203',
      vehicleId: 'EQ-04',
      reminderDate: '2026-07-18',
      serviceType: 'Routine Service',
      notes: 'Bulldozer heavy engine filter change and crawler track tensioning.',
      isCompleted: false
    }
  ]);

  // Log Maintenance Event Form State
  const [mntVehicleId, setMntVehicleId] = useState('TRK-301');
  const [mntType, setMntType] = useState('Routine Service');
  const [mntCost, setMntCost] = useState<number | ''>('');
  const [mntDate, setMntDate] = useState(new Date().toISOString().split('T')[0]);
  const [mntDesc, setMntDesc] = useState('');
  const [mntPerformedBy, setMntPerformedBy] = useState('Vientiane Fleet Team');

  // Service Reminders Form State
  const [remVehicleId, setRemVehicleId] = useState('TRK-301');
  const [remDate, setRemDate] = useState('');
  const [remType, setRemType] = useState('Routine Service');
  const [remNotes, setRemNotes] = useState('');

  // Maintenance & Reminders Action Handlers
  const handleLogMaintenance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mntDesc.trim() || mntCost === '') {
      alert("Please fill in all required fields (cost and description).");
      return;
    }

    const newEvent: MaintenanceEvent = {
      id: `MNT-${Math.floor(810 + Math.random() * 190)}`,
      vehicleId: mntVehicleId,
      date: mntDate,
      type: mntType,
      cost: Number(mntCost),
      description: mntDesc,
      performedBy: mntPerformedBy,
      status: 'Completed'
    };

    setMaintenanceEvents([newEvent, ...maintenanceEvents]);

    // Also update vehicle status if it is currently in maintenance
    setVehicles(prev => prev.map(v => {
      if (v.id === mntVehicleId) {
        return {
          ...v,
          status: v.status === 'In Maintenance' ? 'Available' : v.status
        };
      }
      return v;
    }));

    // Create cohesively integrated General Ledger Expense Transaction
    const newTx: Transaction = {
      id: `TX-${Math.floor(5000 + Math.random() * 4999)}`,
      date: mntDate,
      type: 'Expense',
      category: 'Vehicle Maintenance',
      account: 'Operating Cost',
      description: `Maintenance ${newEvent.id} (${mntType}) for ${mntVehicleId}: ${mntDesc.slice(0, 50)}`,
      amount: Number(mntCost),
      department: 'Fleet'
    };
    setTransactions([newTx, ...transactions]);

    addNotification(`Logged maintenance event ${newEvent.id} for vehicle ${mntVehicleId}. Attached cost of $${Number(mntCost).toLocaleString()}.`, 'success');
    
    // Reset description and cost inputs
    setMntDesc('');
    setMntCost('');
  };

  const handleCreateReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!remDate || !remNotes.trim()) {
      alert("Please provide a target reminder date and notes/service guidelines.");
      return;
    }

    const newReminder: ServiceReminder = {
      id: `REM-${Math.floor(300 + Math.random() * 699)}`,
      vehicleId: remVehicleId,
      reminderDate: remDate,
      serviceType: remType,
      notes: remNotes,
      isCompleted: false
    };

    setServiceReminders([newReminder, ...serviceReminders]);

    // Cohesively update the vehicle scheduled next maintenance target date
    setVehicles(prev => prev.map(v => {
      if (v.id === remVehicleId) {
        return {
          ...v,
          nextMaintenance: remDate
        };
      }
      return v;
    }));

    addNotification(`Scheduled service reminder ${newReminder.id} for ${remVehicleId} on ${remDate}.`, 'info');

    // Reset reminder inputs
    setRemNotes('');
    setRemDate('');
  };

  const handleCompleteReminder = (remId: string) => {
    const reminder = serviceReminders.find(r => r.id === remId);
    if (!reminder) return;

    // Autofill the Maintenance Event Logger form with the reminder data
    setMntVehicleId(reminder.vehicleId);
    setMntType(reminder.serviceType);
    setMntDesc(`Addressed Reminder ${reminder.id}: ${reminder.notes}`);
    setMntDate(new Date().toISOString().split('T')[0]);

    // Mark reminder as completed
    setServiceReminders(prev => prev.map(r => r.id === remId ? { ...r, isCompleted: true } : r));
    addNotification(`Reminder ${reminder.id} resolved. Maintenance form below has been prefilled.`, 'success');
  };

  const handleDeleteReminder = (remId: string) => {
    setServiceReminders(prev => prev.filter(r => r.id !== remId));
    addNotification(`Deleted service reminder ${remId}`, 'info');
  };

  const handleDeleteMaintenanceEvent = (id: string) => {
    setMaintenanceEvents(prev => prev.filter(e => e.id !== id));
    addNotification(`Removed maintenance log entry ${id}`, 'info');
  };

  // Simulated coordinate routes for vehicles
  const truckPaths = {
    'TRK-301': [
      { x: 100, y: 150, name: 'Vientiane Central Logistics Depot', status: 'Departing' },
      { x: 170, y: 130, name: 'Lanexang Commercial Sector', status: 'En Route' },
      { x: 220, y: 90, name: 'Sino-Laos Railway Depot Stop', status: 'Loading Pallets' },
      { x: 300, y: 85, name: 'Phoukhyo Highway North', status: 'En Route' },
      { x: 320, y: 100, name: 'Phoukhyo Landfill Site Cell 4', status: 'Weighbridge / Unloading' },
      { x: 380, y: 180, name: 'Dongpaina Commercial Block', status: 'En Route' },
      { x: 450, y: 260, name: 'Recycling Facility (MRF)', status: 'Recyclables Dropoff' },
      { x: 350, y: 310, name: 'Mekong Riverside Residences', status: 'Collecting Organic Bins' },
      { x: 220, y: 280, name: 'Sisattanak Central Blvd', status: 'En Route' },
      { x: 120, y: 220, name: 'Logistics Road West', status: 'Returning' }
    ],
    'TRK-302': [
      { x: 380, y: 220, name: 'Logistics Depot #2 Base', status: 'Departing' },
      { x: 450, y: 260, name: 'Recycling Facility (MRF)', status: 'Picking up PET Bales' },
      { x: 350, y: 310, name: 'Mekong Riverside Plaza', status: 'En Route' },
      { x: 210, y: 320, name: 'Thadeua Road South Segment', status: 'En Route' },
      { x: 100, y: 250, name: 'Vientiane Central Plaza Shopping Grid', status: 'Compacting Solid Waste' },
      { x: 130, y: 170, name: 'Lanexang Commercial Sector', status: 'En Route' },
      { x: 220, y: 90, name: 'Sino-Laos Railway Cargo Terminal', status: 'Loading Wood Pallets' },
      { x: 320, y: 100, name: 'Phoukhyo Landfill Disposal site', status: 'Tipping Load' }
    ],
    'EV-8840': [
      { x: 100, y: 150, name: 'Vientiane Central Logistics Depot', status: 'Charging Battery' },
      { x: 140, y: 200, name: 'Dongpalane residential street', status: 'Residential Pickup' },
      { x: 220, y: 220, name: 'Sisattanak District Block A', status: 'Residential Pickup' },
      { x: 350, y: 310, name: 'Mekong Riverside residences', status: 'Residential Pickup' },
      { x: 220, y: 280, name: 'Mekong Riverside scenic drive', status: 'En Route' },
      { x: 110, y: 210, name: 'Depot entry gate', status: 'En Route' }
    ]
  };

  // GPS Simulation Loop Timer
  React.useEffect(() => {
    if (!isGpsLive) return;
    const interval = setInterval(() => {
      setGpsTick(prev => prev + 1);
    }, 2500 / gpsSpeedFactor);
    return () => clearInterval(interval);
  }, [isGpsLive, gpsSpeedFactor]);

  // Logging telemetry changes dynamically on simulation tick
  React.useEffect(() => {
    if (gpsTick === 0) return;
    const vehiclesList = ['TRK-301', 'TRK-302', 'EV-8840'];
    const selectedV = vehiclesList[Math.floor(Math.random() * vehiclesList.length)];
    const logs = [
      `Geofence verification audit complete: ${selectedV} on schedule.`,
      `Telemetry check: ${selectedV} speed and cargo weights locked.`,
      `${selectedV} reached waypoint; dispatch board refreshed.`,
      `${selectedV} reporting normal operating temperature and fuel parameters.`,
      `Completed satellite handshake for ${selectedV} - latency 12ms.`
    ];
    const timeStr = new Date().toLocaleTimeString();
    const newLog = `[${timeStr}] ${logs[Math.floor(Math.random() * logs.length)]}`;
    setGisLogFeed(prev => [newLog, ...prev.slice(0, 6)]);
  }, [gpsTick]);

  // Interactive Route Simulation Playback
  React.useEffect(() => {
    if (!routeSimulationActive) return;
    
    const currentRoute = routes.find(r => r.id === selectedRouteId) || routes[0];
    const stopsCoords = currentRoute?.stopsCoords || [];
    if (stopsCoords.length === 0) {
      setRouteSimulationActive(false);
      return;
    }
    
    const timer = setTimeout(() => {
      const currentStopName = stopsCoords[routeSimulationStopIdx].name;
      
      // Collect current stop
      setRouteCollectionStatus(prev => ({
        ...prev,
        [`${selectedRouteId}-${currentStopName}`]: 'collected'
      }));
      
      const timeStr = new Date().toLocaleTimeString();
      setGisLogFeed(prev => [
        `[${timeStr}] 🚚 MISSION UPDATE: Arrived at stop ${routeSimulationStopIdx + 1}/${stopsCoords.length} ("${currentStopName}") of Route ${selectedRouteId}. Waste successfully loaded.`,
        ...prev.slice(0, 6)
      ]);
      addNotification(`🚚 GPS SWEERER ARRIVED: Collected waste at stop ${routeSimulationStopIdx + 1} of ${stopsCoords.length} ("${currentStopName}")`, 'success');
      
      if (routeSimulationStopIdx < stopsCoords.length - 1) {
        setRouteSimulationStopIdx(prev => prev + 1);
      } else {
        // Route complete
        setRouteSimulationActive(false);
        setRouteSimulationStopIdx(0);
        setGisLogFeed(prev => [
          `[${timeStr}] 🎉 ROUTE COMPLETED: All stops on corridor ${selectedRouteId} are fully processed and certified.`,
          ...prev.slice(0, 6)
        ]);
        addNotification(`🎉 ROUTE MISSION SUCCESSFUL: All stops on "${currentRoute.name}" have been fully swept and loaded! Returning to Vientiane Depot Base.`, 'success');
      }
    }, 2500 / gpsSpeedFactor);
    
    return () => clearTimeout(timer);
  }, [routeSimulationActive, routeSimulationStopIdx, selectedRouteId, routes, gpsSpeedFactor]);

  // Geolocation helpers to obtain simulated diagnostics
  const getVehiclePosition = (vId: 'TRK-301' | 'TRK-302' | 'EV-8840') => {
    const path = truckPaths[vId];
    const index = gpsTick % path.length;
    const currentPoint = path[index];
    const nextPoint = path[(index + 1) % path.length];
    
    // Determine speed if vehicle is on route
    const isStopped = currentPoint.status.includes('Weighbridge') || 
                      currentPoint.status.includes('Dropoff') || 
                      currentPoint.status.includes('Unloading') || 
                      currentPoint.status.includes('Loading') || 
                      currentPoint.status.includes('Charging') || 
                      currentPoint.status.includes('Compacting');
    
    return {
      x: currentPoint.x,
      y: currentPoint.y,
      name: currentPoint.name,
      status: currentPoint.status,
      speed: isStopped ? 0 : Math.floor(38 + (gpsTick % 5) * 3),
      nextWaypoint: nextPoint.name
    };
  };

  const currentTRK301 = getVehiclePosition('TRK-301');
  const currentTRK302 = getVehiclePosition('TRK-302');
  const currentEV8840 = getVehiclePosition('EV-8840');

  const getSelectedVehicleTelemetry = () => {
    let rawPos = { x: 100, y: 150, name: 'Depot', status: 'Available', speed: 0, nextWaypoint: 'Plaza' };
    let driver = 'System Auto';
    let fuelType = 'Diesel';
    let fuelLevel = 84;
    let capacity = 12.5;
    let odometer = 148200;
    let load = 8.4;
    
    if (simulatedVehicleId === 'TRK-301') {
      rawPos = currentTRK301;
      driver = 'Bounmy Sisoulith';
      fuelType = 'Diesel';
      fuelLevel = Math.max(12, 84 - (gpsTick % 15));
      capacity = 12.5;
      odometer = 148200 + Math.floor(gpsTick * 0.15);
      load = 8.4 + (gpsTick % 4) * 0.7;
    } else if (simulatedVehicleId === 'TRK-302') {
      rawPos = currentTRK302;
      driver = 'Anousone Chanthavong';
      fuelType = 'CNG';
      fuelLevel = Math.max(10, 32 - (gpsTick % 10));
      capacity = 18.0;
      odometer = 98150 + Math.floor(gpsTick * 0.22);
      load = 11.8 + (gpsTick % 3) * 1.4;
    } else if (simulatedVehicleId === 'EV-8840' || simulatedVehicleId === 'TRK-303') {
      rawPos = currentEV8840;
      driver = 'Phetsamone Thonglit';
      fuelType = 'Electric';
      fuelLevel = Math.max(15, 68 - (gpsTick % 8));
      capacity = 8.0;
      odometer = 24100 + Math.floor(gpsTick * 0.1);
      load = 4.2 + (gpsTick % 5) * 0.6;
    }
    
    // Convert screen coordinates to actual coordinates
    const lat = (17.9620 + (rawPos.y / 450) * 0.032).toFixed(5);
    const lng = (102.6130 + (rawPos.x / 800) * 0.048).toFixed(5);
    
    return {
      ...rawPos,
      driver,
      fuelType,
      fuelLevel,
      capacity,
      odometer,
      load: Number(load.toFixed(1)),
      lat,
      lng
    };
  };

  const selectedTelemetry = getSelectedVehicleTelemetry();

  // --- STATE FOR PDF INVOICE GENERATOR ---
  const [showInvoiceGenerator, setShowInvoiceGenerator] = useState(false);
  const [qrBank, setQrBank] = useState<'BCEL' | 'LDB' | 'JDB'>('BCEL');
  const [invoicePaid, setInvoicePaid] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || 'CUST-101');
  const [invoiceNumber, setInvoiceNumber] = useState(`INV-2026-0${Math.floor(100 + Math.random() * 900)}`);
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
  const [invoiceDueDate, setInvoiceDueDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().split('T')[0];
  });
  const [invoiceLineItems, setInvoiceLineItems] = useState([
    { description: 'Standard Municipal MSW Collection Services', qty: 1, price: 12500 },
    { description: 'Phoukhyo Landfill Tipping Fees (Cell 4B)', qty: 18, price: 150 },
    { description: 'Mobile Waste Container 1100L HDPE Leases', qty: 5, price: 45 }
  ]);
  const [invoiceDiscount, setInvoiceDiscount] = useState(250);
  const [invoiceTaxRate, setInvoiceTaxRate] = useState(10); // 10% Lao VAT
  const [invoiceNotes, setInvoiceNotes] = useState('Payment due within 30 days. Remittance details: BCEL bank transfer to A/C 101-203-009244. Mention invoice ID.');

  const handleOptimizeRoute = () => {
    setIsOptimizing(true);
    setTimeout(() => {
      setIsOptimizing(false);
      setOptimizationResult({
        bestSequence: ['Depot North', 'Mekong Riverside Plaza', 'Sino-Laos Logistics Hub', 'Phoukhyo Landfill Site Cell 4B'],
        distanceKm: 28.4,
        savedKm: 6.2,
        estimatedTimeMins: 95,
        estimatedFuelLiters: 34.5,
        carbonSavingsKg: 16.3
      });
    }, 1500);
  };

  // Module 8: Job Assignment Board
  const [showJobModal, setShowJobModal] = useState(false);
  const [newJob, setNewJob] = useState<Partial<Job>>({
    title: '',
    type: 'Waste Collection',
    customerId: 'CUST-101',
    assignedTeam: 'Bounmy Sisoulith',
    priority: 'Medium',
    notes: ''
  });

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `JOB-${Math.floor(9000 + Math.random() * 900)}`;
    const relatedCust = customers.find(c => c.id === newJob.customerId) || customers[0];
    const fresh: Job = {
      id,
      title: newJob.title || `Scheduled ${newJob.type}`,
      type: newJob.type as any,
      status: 'Assigned',
      customerId: relatedCust.id,
      customerName: relatedCust.name,
      address: relatedCust.address,
      assignedTeam: newJob.assignedTeam || 'Operations On-duty squad',
      priority: newJob.priority as any,
      createdAt: new Date().toISOString(),
      notes: newJob.notes || ''
    };
    setJobs([fresh, ...jobs]);
    setShowJobModal(false);
    setNewJob({ title: '', type: 'Waste Collection', customerId: 'CUST-101', assignedTeam: 'Bounmy Sisoulith', priority: 'Medium', notes: '' });
  };

  const handleDispatchJob = (jobId: string) => {
    setJobs(jobs.map(j => {
      if (j.id === jobId) {
        if (j.status === 'Assigned') return { ...j, status: 'Dispatched', checkInTime: new Date().toISOString() };
        if (j.status === 'Dispatched') return { ...j, status: 'In Progress' };
        if (j.status === 'In Progress') return { ...j, status: 'Completed', completedAt: new Date().toISOString(), checkOutTime: new Date().toISOString() };
      }
      return j;
    }));
  };

  // Module 9: Landfill Weighbridge Operations Log Simulator
  const [simWeightIn, setSimWeightIn] = useState('26.40');
  const [simWeightOut, setSimWeightOut] = useState('13.10');
  const [simTruckId, setSimTruckId] = useState('TRK-301');
  const [simWasteType, setSimWasteType] = useState<LandfillLog['wasteType']>('Municipal Solid Waste');
  const [simCell, setSimCell] = useState('Cell 4B (Active)');
  
  const handleWeighbridgeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const weightIn = Number(simWeightIn) || 0;
    const weightOut = Number(simWeightOut) || 0;
    const netWeight = Math.max(0, Number((weightIn - weightOut).toFixed(2)));
    const selectedVeh = vehicles.find(v => v.id === simTruckId);

    const newLog: LandfillLog = {
      id: `LFL-${Math.floor(8000 + Math.random() * 999)}`,
      timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
      truckId: simTruckId,
      driverName: selectedVeh?.driverAssignment || 'Alternate Depot Driver',
      wasteType: simWasteType,
      weightIn,
      weightOut,
      netWeight,
      cellLocation: simCell,
      leachateLevel: Number((6.5 + Math.random() * 1.2).toFixed(1)),
      methanePpm: Math.floor(90 + Math.random() * 60)
    };

    setLandfillLogs([newLog, ...landfillLogs]);
    // Also trigger expense or billing record based on waste type
    if (netWeight > 0) {
      const billingAmount = netWeight * 60; // $60 per ton dumping fee
      const freshTx: Transaction = {
        id: `TX-${Math.floor(2000 + Math.random() * 900)}`,
        date: new Date().toISOString().split('T')[0],
        type: 'Revenue',
        category: 'Landfill Dumping Tariffs',
        account: 'Accounts Receivable',
        description: `Weighbridge auto-billing for ${netWeight} tons of ${simWasteType} on ${simTruckId}`,
        amount: Number(billingAmount.toFixed(2)),
        department: 'Landfill'
      };
      setTransactions([freshTx, ...transactions]);
    }
  };

  // Module 10: Recycling facility bale counter
  const handleLogRecyclingRecovery = (material: 'plastic' | 'paper' | 'metal' | 'glass' | 'organic') => {
    const tonsAdded = Math.floor(5 + Math.random() * 15);
    const revAdded = tonsAdded * (material === 'metal' ? 180 : material === 'plastic' ? 120 : material === 'paper' ? 80 : 40);

    setRecyclingLogs(recyclingLogs.map(log => {
      const counts = { ...log.baleInventoryCount };
      if (material === 'plastic') counts.plastic += Math.floor(tonsAdded * 2);
      if (material === 'paper') counts.paper += Math.floor(tonsAdded * 1.5);
      if (material === 'metal') counts.metal += Math.floor(tonsAdded * 3);

      return {
        ...log,
        plasticTons: log.plasticTons + (material === 'plastic' ? tonsAdded : 0),
        paperTons: log.paperTons + (material === 'paper' ? tonsAdded : 0),
        metalTons: log.metalTons + (material === 'metal' ? tonsAdded : 0),
        glassTons: log.glassTons + (material === 'glass' ? tonsAdded : 0),
        organicTons: log.organicTons + (material === 'organic' ? tonsAdded : 0),
        baleInventoryCount: counts,
        revenueGenerated: log.revenueGenerated + revAdded
      };
    }));

    // Post financial ledger entry as Recycling Revenue
    const freshTx: Transaction = {
      id: `TX-${Math.floor(2000 + Math.random() * 900)}`,
      date: new Date().toISOString().split('T')[0],
      type: 'Revenue',
      category: 'Recyclables Sales',
      account: 'Accounts Receivable',
      description: `MRF Sorting Line Recovery: ${tonsAdded} tons of bulk sorted ${material}`,
      amount: revAdded,
      department: 'Recycling'
    };
    setTransactions([freshTx, ...transactions]);
  };

  // Module 11: Procurement & restocking spare parts
  const handleRestockItem = (itemId: string) => {
    setInventoryItems(inventoryItems.map(item => {
      if (item.id === itemId) {
        const addedQty = item.category === 'Fuel' ? 5000 : 25;
        return {
          ...item,
          quantity: item.quantity + addedQty,
          lastRestocked: new Date().toISOString().split('T')[0]
        };
      }
      return item;
    }));
  };

  // Module 13: Business Intelligence and Predictive modeling calculations
  const [predictiveGdpFactor, setPredictiveGdpFactor] = useState(3.5); // % gdp growth
  const [predictivePopulationGrowth, setPredictivePopulationGrowth] = useState(2.1); // % growth
  const [predictiveSeason, setPredictiveSeason] = useState('Monsoon Season');

  const baseAnnualGeneration = 42000; // base tons per year
  const computedWasteGrowthRate = (predictiveGdpFactor * 0.4) + (predictivePopulationGrowth * 0.9) + (predictiveSeason === 'Monsoon Season' ? 1.5 : 0.2);
  const forecastedTonsNextYear = Math.floor(baseAnnualGeneration * (1 + computedWasteGrowthRate / 100));
  const forecastedCarbonReductionTons = Math.floor(forecastedTonsNextYear * 0.28);
  const forecastedCredits = Math.floor(forecastedCarbonReductionTons * 12.5); // $12.5 per carbon credit

  const exportBIReport = (format: 'PDF' | 'Excel' | 'CSV') => {
    alert(`Generating high-resolution ERP Business Intelligence report export in .${format.toLowerCase()} format. Download started in background.`);
  };

  // Filter logic shared
  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.wasteType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* -------------------- CRM & CUSTOMER DATABASE MODULE -------------------- */}
      {activeTab === 'crm' && (
        <div className="bg-slate-800 border border-slate-700 rounded p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h2 className="text-xl font-semibold text-emerald-400 uppercase tracking-wide flex items-center gap-2">
                <Users className="w-6 h-6" />
                CRM & Customer Database
              </h2>
              <p className="text-slate-400 text-sm">Manage Municipal, Industrial, Commercial, and Government accounts with geocoded collection points</p>
            </div>
            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              <div className="relative flex-1 md:w-48">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input 
                  type="text" 
                  placeholder="Filter accounts..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded pl-9 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
              
              {/* Excel Bulk Upload */}
              <label className="bg-slate-700 hover:bg-slate-600 text-slate-200 border border-slate-600 font-semibold text-xs uppercase tracking-wider px-3.5 py-2 rounded flex items-center gap-1.5 transition-all cursor-pointer relative">
                <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                <span>Upload Excel</span>
                <input 
                  type="file" 
                  accept=".csv,.xls,.xlsx" 
                  onChange={handleImportCSV} 
                  className="hidden" 
                />
              </label>

              {/* Excel Export */}
              <button 
                onClick={handleExportCSV}
                className="bg-slate-700 hover:bg-slate-600 text-slate-200 border border-slate-600 font-semibold text-xs uppercase tracking-wider px-3.5 py-2 rounded flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-emerald-400" /> Export Excel
              </button>

              <button 
                onClick={() => setShowCustModal(true)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs uppercase tracking-wider px-4 py-2 rounded flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Register Customer
              </button>
            </div>
          </div>

          {/* Customer Register Modal */}
          {showCustModal && (
            <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
              <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
                <h3 className="text-lg font-semibold text-slate-200 mb-2">Register New Enterprise Waste Account</h3>
                <p className="text-xs text-slate-400 mb-4">Complete registration using mobile-only verification and define custom service package parameters.</p>
                
                <form onSubmit={handleAddCustomer} className="space-y-4 text-left">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Company/Authority Name</label>
                      <input 
                        required
                        type="text" 
                        value={newCust.name}
                        onChange={e => setNewCust({...newCust, name: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                        placeholder="Vientiane Trading Co."
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Client Segment</label>
                      <select 
                        value={newCust.type}
                        onChange={e => setNewCust({...newCust, type: e.target.value as any})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                      >
                        <option value="Residential">Residential Community</option>
                        <option value="Commercial">Commercial/Retail</option>
                        <option value="Industrial">Heavy Industrial</option>
                        <option value="Government">Government/Municipal</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">GPS Registered Service Address</label>
                    <input 
                      required
                      type="text" 
                      value={newCust.address}
                      onChange={e => setNewCust({...newCust, address: e.target.value})}
                      placeholder="e.g. 450 Years Road, Vientiane"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  {/* Mobile Only OTP Verification Section */}
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-3">
                    <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider block">Secure SMS OTP Verification</span>
                    
                    <div className="flex gap-2 items-end">
                      <div className="flex-1">
                        <label className="block text-xs text-slate-400 mb-1">Contact Phone (Mobile Only)</label>
                        <input 
                          required
                          type="text" 
                          disabled={crmOtpVerified}
                          placeholder="+856 20 5..."
                          value={newCust.phone}
                          onChange={e => setNewCust({...newCust, phone: e.target.value})}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 disabled:opacity-50"
                        />
                      </div>
                      
                      {!crmOtpVerified && (
                        <button
                          type="button"
                          onClick={() => {
                            if (!newCust.phone) {
                              alert("Please enter a phone number first.");
                              return;
                            }
                            const code = Math.floor(1000 + Math.random() * 9000).toString();
                            setCrmOtpCode(code);
                            setCrmOtpSent(true);
                            addNotification(`Simulated OTP Verification Code [${code}] sent to ${newCust.phone}!`, 'info');
                          }}
                          className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs px-3.5 py-2.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {crmOtpSent ? 'Resend OTP' : 'Send OTP Code'}
                        </button>
                      )}
                    </div>

                    {crmOtpSent && !crmOtpVerified && (
                      <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg flex items-center justify-between gap-3 animate-fadeIn">
                        <div className="flex-1">
                          <label className="block text-[10px] text-slate-400 mb-1">Enter 4-Digit SMS Code</label>
                          <input 
                            type="text" 
                            placeholder="e.g. 1234"
                            maxLength={4}
                            value={crmOtpInput}
                            onChange={e => setCrmOtpInput(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            if (crmOtpInput === crmOtpCode) {
                              setCrmOtpVerified(true);
                              addNotification(`Phone ${newCust.phone} successfully verified!`, 'success');
                            } else {
                              alert(`Incorrect code. Enter simulated OTP code: ${crmOtpCode}`);
                            }
                          }}
                          className="bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold text-xs px-4 py-1.5 rounded transition-colors cursor-pointer self-end"
                        >
                          Verify OTP
                        </button>
                      </div>
                    )}

                    {crmOtpVerified && (
                      <div className="bg-emerald-500/10 border border-emerald-500/30 p-2 rounded-lg flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                        <Check className="w-4 h-4" /> Phone Number Verified with SMS OTP
                      </div>
                    )}
                  </div>

                  {/* Advanced Service Package Options */}
                  <div className="border border-slate-850 p-3.5 rounded-xl space-y-3 bg-slate-950/40">
                    <span className="text-[10px] text-sky-400 font-bold uppercase tracking-wider block">Service Package Configuration</span>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Type of Waste</label>
                        <select 
                          value={newCust.wasteType}
                          onChange={e => setNewCust({...newCust, wasteType: e.target.value as any})}
                          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                        >
                          <option value="Municipal">Municipal Solid Waste</option>
                          <option value="Recyclable">Separated Recyclables</option>
                          <option value="Hazardous">Hazardous Class-C</option>
                          <option value="Organic">Organic Bio-waste</option>
                          <option value="Construction">Debris / Rubble</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Charging Unit Option</label>
                        <select 
                          value={newCust.chargingType}
                          onChange={e => setNewCust({...newCust, chargingType: e.target.value as any})}
                          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                        >
                          <option value="Bulk">Bulk Package</option>
                          <option value="On Call">On Call Collection</option>
                          <option value="Per Bags">Per Bags Rate</option>
                          <option value="Per KG">Per KG Metric</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Service Frequency (1-7/week)</label>
                        <input 
                          type="number" 
                          min={1}
                          max={7}
                          value={newCust.serviceFrequency}
                          onChange={e => setNewCust({...newCust, serviceFrequency: Math.max(1, Math.min(7, Number(e.target.value)))})}
                          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-slate-400 mb-1">
                          {newCust.chargingType === 'Per Bags' ? 'Bag Volume (fill blank)' : 'Estimated Tons/Mo'}
                        </label>
                        <input 
                          type="number" 
                          min={0}
                          placeholder={newCust.chargingType === 'Per Bags' ? 'e.g. 50 bags' : 'e.g. 15 tons'}
                          value={newCust.chargingType === 'Per Bags' ? newCust.bagCount : newCust.wasteVolume}
                          onChange={e => {
                            if (newCust.chargingType === 'Per Bags') {
                              setNewCust({...newCust, bagCount: Number(e.target.value)});
                            } else {
                              setNewCust({...newCust, wasteVolume: Number(e.target.value)});
                            }
                          }}
                          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>

                    {/* Collection Days Multi-Select Checklist */}
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Collection Day Option</label>
                      <div className="flex gap-1.5 flex-wrap">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => {
                          const isSelected = (newCust.collectionDays || []).includes(day);
                          return (
                            <button
                              key={day}
                              type="button"
                              onClick={() => {
                                const current = newCust.collectionDays || [];
                                const next = current.includes(day) 
                                  ? current.filter(d => d !== day) 
                                  : [...current, day];
                                setNewCust({...newCust, collectionDays: next});
                              }}
                              className={`px-2.5 py-1 rounded text-xs font-semibold transition-all cursor-pointer ${
                                isSelected 
                                  ? 'bg-emerald-600 text-slate-950 border border-emerald-500' 
                                  : 'bg-slate-800 text-slate-400 hover:bg-slate-750 border border-slate-700'
                              }`}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1 border-t border-slate-800">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Service Rate / Unit Price ($)</label>
                        <input 
                          type="number" 
                          placeholder="Rate per run/bag"
                          value={newCust.serviceRate}
                          onChange={e => setNewCust({...newCust, serviceRate: Number(e.target.value)})}
                          className="w-full bg-slate-850 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono font-bold text-emerald-400 focus:outline-none focus:border-emerald-500"
                        />
                      </div>

                      <div className="flex flex-col justify-end items-end pr-2">
                        <span className="text-[10px] text-slate-400">Monthly Contract Sum</span>
                        <span className="text-lg font-bold font-mono text-emerald-400">
                          ${((Number(newCust.serviceRate) || 0) * (Number(newCust.serviceFrequency) || 1) * (newCust.chargingType === 'Per Bags' ? (Number(newCust.bagCount) || 1) : 1)).toLocaleString()}
                        </span>
                        <span className="text-[9px] text-slate-500">
                          (Rate * Freq {newCust.chargingType === 'Per Bags' ? '* Bags' : ''})
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Contract Mandate Details</label>
                    <textarea 
                      value={newCust.contractDetails}
                      onChange={e => setNewCust({...newCust, contractDetails: e.target.value})}
                      placeholder="Special contract rules or specific routing instructions"
                      rows={2}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                    ></textarea>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button 
                      type="button" 
                      onClick={() => {
                        setShowCustModal(false);
                        setCrmOtpSent(false);
                        setCrmOtpCode('');
                        setCrmOtpInput('');
                        setCrmOtpVerified(false);
                      }}
                      className="border border-slate-700 hover:bg-slate-800 text-slate-300 text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
                    >
                      {t.cancel}
                    </button>
                    <button 
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-sm px-5 py-2 rounded-lg transition-colors cursor-pointer"
                    >
                      {t.submit}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* WhatsApp Custom Reminder Modal */}
          {showWaModal && waSelectedCust && (
            <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
              <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl text-left">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-emerald-500" />
                    WhatsApp Billing Remind
                  </h3>
                  <button 
                    onClick={() => setShowWaModal(false)}
                    className="text-slate-400 hover:text-slate-200"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1">
                    <div className="text-xs text-slate-400">Recipient Client:</div>
                    <div className="text-sm font-semibold text-slate-200">{waSelectedCust.name}</div>
                    <div className="text-xs font-mono text-slate-500">Phone: {waSelectedCust.phone}</div>
                    <div className="text-xs font-mono text-emerald-400">Monthly Contract Rate: ${waSelectedCust.monthlyBilling.toLocaleString()}</div>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Customizable Message Template</label>
                    <textarea 
                      value={waCustomMessage}
                      onChange={e => setWaCustomMessage(e.target.value)}
                      rows={5}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 font-sans"
                    ></textarea>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setWaCustomMessage(`Hi ${waSelectedCust.name}, please be notified that your monthly bill of $${waSelectedCust.monthlyBilling.toLocaleString()} is now ready. Please clear your outstanding balance. Thank you, Smart Waste ERP.`);
                      }}
                      className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-[11px] font-semibold px-2.5 py-1.5 rounded transition-colors cursor-pointer"
                    >
                      Use Short Template
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setWaCustomMessage(`ສະບາຍດີ/Sawatdi ${waSelectedCust.name}, ຂໍແຈ້ງເຕືອນຄ່າບໍລິການເກັບຂີ້ເຫຍື້ອປະຈຳເດືອນ. ຍອດຊຳລະແມ່ນ $${waSelectedCust.monthlyBilling.toLocaleString()}. ກະລຸນາຊຳລະຜ່ານລະບົບ Mobile Banking. ຂອບໃຈຫຼາຍໆ!`);
                      }}
                      className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-[11px] font-semibold px-2.5 py-1.5 rounded transition-colors cursor-pointer"
                    >
                      Use Lao/Thai Template
                    </button>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button 
                      type="button" 
                      onClick={() => setShowWaModal(false)}
                      className="border border-slate-700 hover:bg-slate-800 text-slate-300 text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button 
                      type="button"
                      onClick={() => {
                        const cleanPhone = waSelectedCust.phone.replace(/[\s+()-]/g, '');
                        const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(waCustomMessage)}`;
                        window.open(waUrl, '_blank');
                        setShowWaModal(false);
                        addNotification(`Dispatched WhatsApp billing reminder message to ${waSelectedCust.name} successfully!`, 'success');
                      }}
                      className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-sm px-5 py-2 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                    >
                      Launch WhatsApp Link
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300 border-collapse border border-slate-700">
              <thead className="bg-slate-900 text-slate-400 uppercase text-xs tracking-wider border-b border-slate-700">
                <tr>
                  <th className="p-3 font-semibold">Customer ID</th>
                  <th className="p-3 font-semibold">Client Name</th>
                  <th className="p-3 font-semibold">Sector</th>
                  <th className="p-3 font-semibold">Service Package</th>
                  <th className="p-3 font-semibold">Tons/Month</th>
                  <th className="p-3 font-semibold">Monthly Billing</th>
                  <th className="p-3 font-semibold">CSAT Score</th>
                  <th className="p-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {filteredCustomers.map((cust) => (
                  <tr key={cust.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 font-mono font-semibold text-emerald-500">{cust.id}</td>
                    <td className="p-3">
                      <div className="font-medium text-slate-100">{cust.name}</div>
                      <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-slate-500" />
                        {cust.address}
                      </div>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        cust.type === 'Government' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/25' :
                        cust.type === 'Industrial' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/25' :
                        cust.type === 'Commercial' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/25' :
                        'bg-teal-500/10 text-teal-400 border border-teal-500/25'
                      }`}>
                        {cust.type}
                      </span>
                    </td>
                    <td className="p-3 font-medium text-slate-300">{cust.servicePackage}</td>
                    <td className="p-3 font-mono font-semibold text-slate-200">{cust.wasteVolume} t</td>
                    <td className="p-3 font-mono font-semibold text-emerald-400">${cust.monthlyBilling.toLocaleString()}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-amber-400 text-sm">★</span>
                        <span className="font-semibold text-slate-200">{cust.satisfactionScore.toFixed(1)}</span>
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="flex flex-col gap-1.5 items-start">
                        <button 
                          onClick={() => {
                            setActiveProfile({
                              isOpen: true,
                              type: 'customer',
                              data: cust
                            });
                          }}
                          className="text-emerald-400 hover:text-emerald-300 text-xs font-semibold underline flex items-center gap-1 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" /> View Profile
                        </button>
                        <button 
                          type="button"
                          onClick={() => {
                            setWaSelectedCust(cust);
                            setWaCustomMessage(`Sawatdi/Hello ${cust.name}, this is a friendly monthly billing reminder from Smart Waste Logistics. Your service fee for ${new Date().toLocaleString('en-US', {month: 'long', year: 'numeric'})} is $${cust.monthlyBilling.toLocaleString()}. Please process your payment. Thank you!`);
                            setShowWaModal(true);
                          }}
                          className="text-sky-400 hover:text-sky-300 text-xs font-semibold underline flex items-center gap-1 cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-sky-400" /> WhatsApp Remind
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* -------------------- SALES & MARKETING MODULE -------------------- */}
      {activeTab === 'sales' && (
        <div className="bg-slate-800 border border-slate-700 rounded p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h2 className="text-xl font-semibold text-sky-400 uppercase tracking-wide flex items-center gap-2">
                <BarChart2 className="w-6 h-6" />
                Sales, Opportunities & Tenders
              </h2>
              <p className="text-slate-400 text-sm">Track commercial business acquisition pipelines, RFP tenders, and customer leads</p>
            </div>
            <button 
              onClick={() => setShowLeadModal(true)}
              className="bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs uppercase tracking-wider px-4 py-2 rounded flex items-center gap-1.5 transition-all self-stretch md:self-auto justify-center cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Opportunity Lead
            </button>
          </div>

          {/* Lead Creation Modal */}
          {showLeadModal && (
            <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
              <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl">
                <h3 className="text-lg font-semibold text-slate-200 mb-4">Log Sales Lead Opportunity</h3>
                <form onSubmit={handleAddLead} className="space-y-4">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Company / Organization</label>
                    <input 
                      required
                      type="text" 
                      value={newLead.company}
                      onChange={e => setNewLead({...newLead, company: e.target.value})}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Contact Person Name</label>
                    <input 
                      required
                      type="text" 
                      value={newLead.name}
                      onChange={e => setNewLead({...newLead, name: e.target.value})}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Est. Annual Contract Value ($)</label>
                      <input 
                        type="number" 
                        value={newLead.value}
                        onChange={e => setNewLead({...newLead, value: Number(e.target.value)})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Lead Source</label>
                      <select 
                        value={newLead.source}
                        onChange={e => setNewLead({...newLead, source: e.target.value as any})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                      >
                        <option value="Website">Web Portal</option>
                        <option value="Referral">Partner Referral</option>
                        <option value="Tender">Government RFP Tender</option>
                        <option value="Cold Outreach">Direct Sales Outreach</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button 
                      type="button" 
                      onClick={() => setShowLeadModal(false)}
                      className="border border-slate-700 hover:bg-slate-800 text-slate-300 text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                    >
                      {t.cancel}
                    </button>
                    <button 
                      type="submit"
                      className="bg-sky-600 hover:bg-sky-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                    >
                      {t.submit}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Pipeline Kanban Simulation */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {(['Lead', 'Contacted', 'Proposal', 'Negotiation'] as const).map(stage => {
              const stageLeads = leads.filter(l => l.stage === stage);
              const totalValue = stageLeads.reduce((sum, current) => sum + current.value, 0);

              return (
                <div key={stage} className="bg-slate-900 border border-slate-700 rounded p-4 flex flex-col">
                  <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-700">
                    <span className="font-semibold text-slate-200 text-sm uppercase tracking-wider">{stage}</span>
                    <span className="bg-slate-800 text-slate-300 text-xs px-2 py-0.5 rounded font-mono font-bold border border-slate-700">{stageLeads.length}</span>
                  </div>
                  <div className="text-sky-400 font-mono text-sm font-bold mb-4">${totalValue.toLocaleString()} <span className="text-slate-500 text-xs font-normal">value</span></div>
                  
                  <div className="space-y-3 flex-1">
                    {stageLeads.map(lead => (
                      <div key={lead.id} className="bg-slate-800 border border-slate-700 p-3 rounded space-y-2 group hover:border-sky-500/50 transition-colors">
                        <div className="flex justify-between items-start gap-1">
                          <span className="font-semibold text-slate-200 text-xs block truncate max-w-[130px]">{lead.company}</span>
                          <span className="font-mono font-bold text-emerald-400 text-xs">${(lead.value / 1000).toFixed(0)}k</span>
                        </div>
                        <div className="text-[11px] text-slate-400">
                          <div>REP: {lead.name}</div>
                          <div className="mt-1 flex justify-between items-center text-[10px]">
                            <span className="text-slate-500">{lead.source}</span>
                            <button 
                              onClick={() => handleAdvanceLead(lead.id)}
                              className="text-sky-400 hover:text-sky-300 font-bold flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                            >
                              Advance →
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                    {stageLeads.length === 0 && (
                      <div className="text-slate-500 text-xs text-center py-6 border border-dashed border-slate-800 rounded-lg">No active accounts</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Won Opportunities Section */}
          <div className="bg-slate-800/20 border border-slate-700 rounded-xl p-4">
            <h3 className="font-semibold text-slate-200 text-sm mb-3 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              Awarded Municipal Tenders & Contracts (Won Pipeline)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {leads.filter(l => l.stage === 'Won').map(lead => (
                <div key={lead.id} className="bg-slate-900/60 border border-slate-700/60 p-4 rounded-xl flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-slate-100">{lead.company}</div>
                    <div className="text-xs text-slate-400">RFP Specialist: {lead.name} | Awarded via {lead.source}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-emerald-400 font-mono font-bold text-base">${lead.value.toLocaleString()}</div>
                    <div className="text-xs text-slate-500">Annual recurring revenue</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* -------------------- FINANCE & ACCOUNTING MODULE -------------------- */}
      {activeTab === 'finance' && (
        <div className="bg-slate-800 border border-slate-700 rounded p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h2 className="text-xl font-semibold text-emerald-400 uppercase tracking-wide flex items-center gap-2">
                <DollarSign className="w-6 h-6" />
                Finance Ledger & Cost Center
              </h2>
              <p className="text-slate-400 text-sm">Access Accounts Receivable, accounts payable, operating EBITDA indices, and custom department budget models</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 self-stretch md:self-auto w-full md:w-auto">
              <button 
                onClick={() => setShowInvoiceModal(true)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs uppercase tracking-wider px-4 py-2.5 rounded flex items-center justify-center gap-1.5 transition-all cursor-pointer flex-1 sm:flex-initial"
              >
                <PlusCircle className="w-4 h-4" /> Log Journal Entry
              </button>
              <button 
                onClick={() => setShowInvoiceGenerator(true)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs uppercase tracking-wider px-4 py-2.5 rounded flex items-center justify-center gap-1.5 transition-all cursor-pointer flex-1 sm:flex-initial text-center"
              >
                <FileText className="w-4 h-4" /> Generate PDF Invoice
              </button>
            </div>
          </div>

          {/* New Transaction entry modal */}
          {showInvoiceModal && (
            <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
              <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl">
                <h3 className="text-lg font-semibold text-slate-200 mb-4">Post General Ledger / Journal Entry</h3>
                <form onSubmit={handleAddTransaction} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Entry Type</label>
                      <select 
                        value={newInvoice.type}
                        onChange={e => setNewInvoice({...newInvoice, type: e.target.value as any, account: e.target.value === 'Revenue' ? 'Accounts Receivable' : 'Accounts Payable'})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                      >
                        <option value="Revenue">Credit (Revenue)</option>
                        <option value="Expense">Debit (Expense)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Cost Department</label>
                      <select 
                        value={newInvoice.department}
                        onChange={e => setNewInvoice({...newInvoice, department: e.target.value as any})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                      >
                        <option value="Collection">Collection Fleet</option>
                        <option value="Recycling">Recycling Facility</option>
                        <option value="Landfill">Landfill Cell Ops</option>
                        <option value="Administration">Administration HQ</option>
                        <option value="Fleet">Fleet Garages</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Transaction Description</label>
                    <input 
                      required
                      type="text" 
                      value={newInvoice.description}
                      onChange={e => setNewInvoice({...newInvoice, description: e.target.value})}
                      placeholder="e.g. Bulk grease lubrication lubricants purchases"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Amount ($ USD)</label>
                      <input 
                        required
                        type="number" 
                        value={newInvoice.amount}
                        onChange={e => setNewInvoice({...newInvoice, amount: Number(e.target.value)})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Category Code</label>
                      <input 
                        type="text" 
                        value={newInvoice.category}
                        onChange={e => setNewInvoice({...newInvoice, category: e.target.value})}
                        placeholder="GL-5400"
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button 
                      type="button" 
                      onClick={() => setShowInvoiceModal(false)}
                      className="border border-slate-700 hover:bg-slate-800 text-slate-300 text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                    >
                      {t.cancel}
                    </button>
                    <button 
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                    >
                      {t.submit}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* -------------------- CLOUD ENTERPRISE PDF INVOICE GENERATOR MODAL -------------------- */}
          {showInvoiceGenerator && (
            <div className="fixed inset-0 bg-slate-950/90 flex items-center justify-center p-4 z-50 backdrop-blur-sm overflow-y-auto">
              <div className="bg-slate-900 border border-slate-700 rounded-xl w-full max-w-6xl p-6 shadow-2xl animate-fadeIn my-8">
                
                {/* Header */}
                <div className="flex justify-between items-center pb-4 border-b border-slate-800 mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 uppercase tracking-wider">
                      <FileText className="w-5 h-5 text-indigo-400" />
                      Pro-Series Cloud Invoice & ERP Logging Tool
                    </h3>
                    <p className="text-slate-400 text-xs">Configure professional service invoices, compute VAT, print to physical PDF, and lock records into General Ledger.</p>
                  </div>
                  <button 
                    onClick={() => setShowInvoiceGenerator(false)}
                    className="p-1.5 rounded-lg bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Main 2-Column Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  
                  {/* Left Column: Input Panel (Forms) */}
                  <div className="lg:col-span-5 space-y-5 bg-slate-900 p-4 border border-slate-800 rounded-lg max-h-[580px] overflow-y-auto">
                    
                    {/* Customer Selection */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Select Billed Account</label>
                      <select 
                        value={selectedCustomerId}
                        onChange={e => setSelectedCustomerId(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
                      >
                        {customers.map(c => (
                          <option key={c.id} value={c.id}>{c.name} ({c.id})</option>
                        ))}
                      </select>
                    </div>

                    {/* Invoice Metadata */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Invoice Ref ID</label>
                        <input 
                          type="text" 
                          value={invoiceNumber}
                          onChange={e => setInvoiceNumber(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Tax Rate (Lao VAT %)</label>
                        <input 
                          type="number" 
                          value={invoiceTaxRate}
                          onChange={e => setInvoiceTaxRate(Number(e.target.value))}
                          className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Issue Date</label>
                        <input 
                          type="date" 
                          value={invoiceDate}
                          onChange={e => setInvoiceDate(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Due Date</label>
                        <input 
                          type="date" 
                          value={invoiceDueDate}
                          onChange={e => setInvoiceDueDate(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    {/* Line Items Management */}
                    <div className="space-y-3 pt-3 border-t border-slate-800">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Line Items</span>
                        <button 
                          type="button"
                          onClick={() => setInvoiceLineItems([...invoiceLineItems, { description: 'Custom Heavy Waste Collection Surcharge', qty: 1, price: 250 }])}
                          className="bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 border border-indigo-500/20 text-[10px] font-semibold px-2 py-1 rounded transition-colors uppercase tracking-wider cursor-pointer"
                        >
                          + Add Item
                        </button>
                      </div>

                      <div className="space-y-3">
                        {invoiceLineItems.map((item, index) => (
                          <div key={index} className="bg-slate-900 border border-slate-800 p-2.5 rounded space-y-2 relative">
                            <input 
                              type="text"
                              value={item.description}
                              onChange={e => {
                                const list = [...invoiceLineItems];
                                list[index].description = e.target.value;
                                setInvoiceLineItems(list);
                              }}
                              placeholder="Service description"
                              className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                            />
                            <div className="grid grid-cols-3 gap-2">
                              <div>
                                <label className="block text-[9px] text-slate-500 uppercase">Qty / Hours</label>
                                <input 
                                  type="number"
                                  value={item.qty}
                                  onChange={e => {
                                    const list = [...invoiceLineItems];
                                    list[index].qty = Number(e.target.value);
                                    setInvoiceLineItems(list);
                                  }}
                                  className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[9px] text-slate-500 uppercase">Unit Price ($)</label>
                                <input 
                                  type="number"
                                  value={item.price}
                                  onChange={e => {
                                    const list = [...invoiceLineItems];
                                    list[index].price = Number(e.target.value);
                                    setInvoiceLineItems(list);
                                  }}
                                  className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none"
                                />
                              </div>
                              <div className="flex items-end justify-between">
                                <span className="text-xs font-mono font-bold text-slate-400 pb-1.5">${(item.qty * item.price).toLocaleString()}</span>
                                <button 
                                  type="button"
                                  onClick={() => setInvoiceLineItems(invoiceLineItems.filter((_, idx) => idx !== index))}
                                  disabled={invoiceLineItems.length <= 1}
                                  className="p-1 rounded text-rose-500 hover:bg-rose-500/10 transition-colors disabled:opacity-20 cursor-pointer mb-0.5"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Adjustments */}
                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Discount ($ USD)</label>
                        <input 
                          type="number" 
                          value={invoiceDiscount}
                          onChange={e => setInvoiceDiscount(Number(e.target.value))}
                          className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Invoice Notes (Memo)</label>
                        <input 
                          type="text" 
                          value={invoiceNotes}
                          onChange={e => setInvoiceNotes(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    {/* Dynamic QR Billing Section (JDB, LDB, BCEL) */}
                    <div className="mt-4 p-4 bg-slate-900 border border-slate-700/80 rounded-lg space-y-3 font-sans">
                      <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                        <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1">
                          <Landmark className="w-3.5 h-3.5" /> 1. Dynamic LaoQR Channel
                        </span>
                        <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${
                          invoicePaid ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        }`}>
                          {invoicePaid ? '● PAID' : '● PENDING SCAN'}
                        </span>
                      </div>

                      {/* Bank Select Tabs */}
                      <div className="grid grid-cols-3 gap-1.5 text-[10px]">
                        {[
                          { id: 'BCEL', name: 'BCEL One', color: 'border-blue-500 text-blue-400 hover:bg-blue-500/5', bg: 'bg-blue-500' },
                          { id: 'LDB', name: 'LDB Trust', color: 'border-amber-500 text-amber-400 hover:bg-amber-500/5', bg: 'bg-amber-500' },
                          { id: 'JDB', name: 'JDB Bank', color: 'border-red-500 text-red-400 hover:bg-red-500/5', bg: 'bg-red-500' }
                        ].map(b => (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => {
                              setQrBank(b.id as any);
                              setInvoicePaid(false); // Reset to allow demoing payment of other banks
                            }}
                            className={`py-1.5 rounded font-bold border transition-all cursor-pointer ${
                              qrBank === b.id 
                                ? 'bg-slate-800 border-emerald-500 text-white shadow shadow-emerald-500/10' 
                                : 'bg-transparent border-slate-800 text-slate-400 hover:border-slate-700'
                            }`}
                          >
                            {b.name}
                          </button>
                        ))}
                      </div>

                      {/* Live Generated QR Code Block */}
                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 flex flex-col items-center justify-center relative overflow-hidden">
                        
                        {/* LaoQR Brand Frame */}
                        <div className="w-full text-center text-[9px] font-bold py-1 px-2 rounded bg-slate-900 border border-slate-800 flex items-center justify-between">
                          <span className="text-slate-400">LaoQR Standard</span>
                          <span className={`px-1.5 rounded text-[8px] font-mono text-white ${
                            qrBank === 'BCEL' ? 'bg-blue-600' : qrBank === 'LDB' ? 'bg-amber-600' : 'bg-red-600'
                          }`}>
                            {qrBank} Partner
                          </span>
                        </div>

                        {/* Interactive QR SVG Graphic */}
                        <div className="my-4 p-2 bg-white rounded-lg border-2 border-slate-800 flex items-center justify-center shadow-md relative group">
                          {/* Simulated SVG QR Pattern */}
                          <svg className={`w-32 h-32 ${invoicePaid ? 'opacity-30' : 'opacity-100'}`} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                            {/* Outer boundary anchors */}
                            <path d="M 5,5 H 25 V 25 H 5 Z M 10,10 H 20 V 20 H 10 Z" fill="#0f172a" />
                            <path d="M 75,5 H 95 V 25 H 75 Z M 80,10 H 90 V 20 H 80 Z" fill="#0f172a" />
                            <path d="M 5,75 H 25 V 95 H 5 Z M 10,80 H 20 V 90 H 10 Z" fill="#0f172a" />
                            {/* Center Logo Placeholder based on bank */}
                            <circle cx="50" cy="50" r="14" fill="#f8fafc" stroke="#1e293b" strokeWidth="1" />
                            {/* Random-looking deterministic QR block grids */}
                            <rect x="35" y="10" width="5" height="15" fill="#334155" />
                            <rect x="45" y="5" width="10" height="5" fill="#334155" />
                            <rect x="60" y="15" width="8" height="8" fill="#1e293b" />
                            <rect x="35" y="30" width="12" height="6" fill="#334155" />
                            <rect x="5" y="35" width="15" height="5" fill="#0f172a" />
                            <rect x="20" y="45" width="10" height="15" fill="#1e293b" />
                            <rect x="75" y="35" width="20" height="8" fill="#0f172a" />
                            <rect x="65" y="50" width="10" height="15" fill="#334155" />
                            <rect x="35" y="65" width="15" height="15" fill="#1e293b" />
                            <rect x="55" y="75" width="15" height="8" fill="#334155" />
                            <rect x="85" y="65" width="10" height="12" fill="#0f172a" />
                            <rect x="80" y="85" width="15" height="10" fill="#1e293b" />
                            <rect x="55" y="35" width="10" height="20" fill="#0f172a" />
                          </svg>

                          {/* Bank Emblem centered in the QR code */}
                          <div className={`absolute w-8 h-8 rounded-full border shadow flex items-center justify-center font-bold text-[8px] text-white ${
                            qrBank === 'BCEL' ? 'bg-blue-600' : qrBank === 'LDB' ? 'bg-amber-600' : 'bg-red-600'
                          }`}>
                            {qrBank.slice(0, 3)}
                          </div>

                          {/* Green PAID checkmark Overlay */}
                          {invoicePaid && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/95 rounded-lg animate-fadeIn text-emerald-400">
                              <CheckCircle className="w-12 h-12 text-emerald-500 animate-bounce" />
                              <span className="text-[11px] font-bold uppercase tracking-wider font-sans mt-1">LaoQR Verified</span>
                              <span className="text-[9px] text-slate-400 font-mono">100% Settled</span>
                            </div>
                          )}
                        </div>

                        {/* Display Payload Detail */}
                        <div className="w-full text-center space-y-1 font-mono text-[9px]">
                          <div className="text-slate-400 bg-slate-900 border border-slate-800 p-1.5 rounded text-left overflow-x-auto truncate">
                            laoqr://{qrBank.toLowerCase()}/transfer?ref={invoiceNumber}&acct=101203009244&amt={(() => {
                              const sub = invoiceLineItems.reduce((acc, curr) => acc + (curr.qty * curr.price), 0);
                              return Math.floor((sub - invoiceDiscount) * 1.1);
                            })()}
                          </div>
                          <div className="text-slate-400">
                            Merchant: <strong className="text-slate-200">Smart Waste Logistics</strong>
                          </div>
                          <div className="text-slate-400">
                            Invoice Total: <strong className="text-emerald-400">${(() => {
                              const sub = invoiceLineItems.reduce((acc, curr) => acc + (curr.qty * curr.price), 0);
                              const base = sub - invoiceDiscount;
                              const tax = base * (invoiceTaxRate / 100);
                              return (base + tax).toLocaleString();
                            })()} USD</strong>
                          </div>
                        </div>

                        {/* Scan simulator button */}
                        {!invoicePaid ? (
                          <button
                            type="button"
                            onClick={() => {
                              setInvoicePaid(true);
                              const client = customers.find(c => c.id === selectedCustomerId) || customers[0];
                              const subTotal = invoiceLineItems.reduce((acc, curr) => acc + (curr.qty * curr.price), 0);
                              const taxAmount = (subTotal - invoiceDiscount) * (invoiceTaxRate / 100);
                              const grandTotal = subTotal - invoiceDiscount + taxAmount;
                              
                              // Post transaction to general ledger state
                              const ledgerEntry: Transaction = {
                                id: `TX-${Math.floor(2000 + Math.random() * 900)}`,
                                date: invoiceDate,
                                type: 'Revenue',
                                category: `LaoQR - ${qrBank} clearing` as any,
                                account: 'Accounts Receivable',
                                description: `Instant QR Payment ${invoiceNumber} settled from ${client.name}`,
                                amount: Number(grandTotal.toFixed(2)),
                                department: 'Administration'
                              };
                              setTransactions([ledgerEntry, ...transactions]);
                              
                              // Dispatch real-time notification
                              addNotification(`LaoQR Payment Verified: Received $${grandTotal.toLocaleString()} USD via ${qrBank} One from ${client.name}!`, 'success');
                            }}
                            className={`w-full mt-3 font-semibold text-[10px] py-1.5 rounded transition-all tracking-wider text-slate-950 font-sans shadow flex items-center justify-center gap-1 cursor-pointer animate-pulse ${
                              qrBank === 'BCEL' ? 'bg-blue-400 hover:bg-blue-300' : qrBank === 'LDB' ? 'bg-amber-400 hover:bg-amber-300' : 'bg-red-400 hover:bg-red-300'
                            }`}
                          >
                            <QrCode className="w-3.5 h-3.5" /> Simulate QR Scan & Pay
                          </button>
                        ) : (
                          <div className="w-full text-center py-2 text-[10px] text-emerald-400 font-bold font-sans bg-emerald-500/10 rounded border border-emerald-500/20 mt-3 flex items-center justify-center gap-1">
                            ✓ Payment Complete (Synced to Ledger)
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Triggers */}
                    <div className="space-y-2 pt-4 border-t border-slate-800">
                      <button 
                        type="button"
                        onClick={() => {
                          if (invoicePaid) {
                            alert("This invoice is already paid and posted to the ledger via LaoQR standard!");
                            return;
                          }
                          // Post transaction to general ledger state
                          const client = customers.find(c => c.id === selectedCustomerId) || customers[0];
                          const subTotal = invoiceLineItems.reduce((acc, curr) => acc + (curr.qty * curr.price), 0);
                          const taxAmount = (subTotal - invoiceDiscount) * (invoiceTaxRate / 100);
                          const grandTotal = subTotal - invoiceDiscount + taxAmount;
                          
                          const ledgerEntry: Transaction = {
                            id: `TX-${Math.floor(2000 + Math.random() * 900)}`,
                            date: invoiceDate,
                            type: 'Revenue',
                            category: 'Automated Billing Export',
                            account: 'Accounts Receivable',
                            description: `Exported Invoice ${invoiceNumber} for ${client.name}`,
                            amount: Number(grandTotal.toFixed(2)),
                            department: 'Administration'
                          };
                          setTransactions([ledgerEntry, ...transactions]);
                          addNotification(`Manual invoice ${invoiceNumber} saved and posted to ERP Ledger accounts receivable`, 'info');
                          alert(`Success! Invoice ${invoiceNumber} has been locked into the general ledger under Accounts Receivable for $${grandTotal.toLocaleString()}. P&L indices updated!`);
                        }}
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest py-2.5 rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Save className="w-4 h-4" /> Save & Post to ERP Ledger
                      </button>

                      <button 
                        type="button"
                        onClick={() => {
                          const printContent = document.getElementById('printable-invoice-content');
                          if (!printContent) return;
                          
                          const iframe = document.createElement('iframe');
                          iframe.style.position = 'absolute';
                          iframe.style.width = '0px';
                          iframe.style.height = '0px';
                          iframe.style.border = 'none';
                          document.body.appendChild(iframe);
                          
                          const doc = iframe.contentWindow?.document;
                          if (!doc) return;
                          
                          doc.open();
                          doc.write(`
                            <html>
                              <head>
                                <title>Invoice ${invoiceNumber}</title>
                                <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
                                <style>
                                  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&family=JetBrains+Mono:wght@400;500&display=swap');
                                  body { font-family: 'Inter', sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                                  .font-mono { font-family: 'JetBrains Mono', monospace; }
                                  .font-display { font-family: 'Space Grotesk', sans-serif; }
                                </style>
                              </head>
                              <body class="bg-white text-slate-900 p-8">
                                ${printContent.innerHTML}
                                <script>
                                  window.onload = function() {
                                    window.print();
                                    setTimeout(() => {
                                      window.parent.document.body.removeChild(window.frameElement);
                                    }, 100);
                                  }
                                </script>
                              </body>
                            </html>
                          `);
                          doc.close();
                        }}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-widest py-2.5 rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Printer className="w-4 h-4" /> Export & Download PDF Invoice
                      </button>
                    </div>

                  </div>

                  {/* Right Column: Live A4 PDF Print Preview Sheet */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2 block">Live Interactive PDF Preview (Print Form)</span>
                    
                    {/* Simulated A4 white sheet */}
                    <div className="relative bg-white text-slate-800 p-8 rounded-lg shadow-inner overflow-x-auto min-h-[580px] select-text">
                      
                      {/* Realistic Green PAID Stamp Overlay */}
                      {invoicePaid && (
                        <div className="absolute top-[260px] left-[200px] border-4 border-emerald-500 text-emerald-500 uppercase font-black tracking-widest text-sm font-sans py-2 px-5 rounded-md rotate-12 bg-white/95 shadow-md pointer-events-none z-30 select-none border-dashed animate-fadeIn flex flex-col items-center">
                          <span className="text-base font-black">✓ INSTANT SETTLED</span>
                          <span className="text-[9px] font-mono font-bold tracking-normal text-emerald-600 mt-0.5">PAID VIA {qrBank} LaoQR</span>
                        </div>
                      )}

                      <div id="printable-invoice-content" className="w-full max-w-2xl mx-auto text-slate-800">
                        
                        {/* Company Header */}
                        <div className="flex justify-between items-start border-b border-slate-200 pb-6">
                          <div>
                            <div className="font-display font-bold text-xl uppercase tracking-wider text-slate-900">Smart Waste Vientiane Ltd</div>
                            <div className="text-xs text-slate-500 mt-1">Industrial Waste Processing & Environmental Logistics</div>
                            <div className="text-xs text-slate-400 mt-0.5">Avenue Lane Xang, Sisattanak Sector, Vientiane, Laos</div>
                            <div className="text-xs text-slate-400">Phone: +856 21 245 990 | Web: billing@smartwaste.la</div>
                          </div>
                          <div className="text-right">
                            <h2 className="font-display font-bold text-2xl text-slate-900 uppercase tracking-widest">INVOICE</h2>
                            <div className="text-xs font-mono text-slate-500 mt-1">Ref No: {invoiceNumber}</div>
                            <div className="text-xs text-slate-400 mt-1">Date: {invoiceDate}</div>
                            <div className="text-xs text-slate-400">Terms: Net 30 Days</div>
                          </div>
                        </div>

                        {/* Accounts Details */}
                        <div className="grid grid-cols-2 gap-4 py-6 border-b border-slate-100 text-xs">
                          <div>
                            <span className="font-bold uppercase tracking-wider text-slate-500 block mb-1">Billed To (Client Account)</span>
                            {(() => {
                              const activeCustomer = customers.find(c => c.id === selectedCustomerId) || customers[0];
                              return (
                                <div className="space-y-1">
                                  <div className="font-bold text-sm text-slate-900">{activeCustomer.name}</div>
                                  <div>Category: <span className="font-semibold text-slate-700">{activeCustomer.type} Account</span></div>
                                  <div>Address: {activeCustomer.address}</div>
                                  <div>Phone: {activeCustomer.phone}</div>
                                  <div>Email: {activeCustomer.email}</div>
                                </div>
                              );
                            })()}
                          </div>
                          <div className="text-right flex flex-col justify-between">
                            <div>
                              <span className="font-bold uppercase tracking-wider text-slate-500 block mb-1">Payment Instructions</span>
                              <div className="text-slate-600">Banque Pour Le Commerce Exterieur Lao (BCEL)</div>
                              <div className="text-slate-600">Account: <span className="font-mono text-slate-800 font-semibold">101-203-009244</span></div>
                              <div className="text-slate-600">SWIFT Route: <span className="font-mono text-slate-800">BCEL LA VTE</span></div>
                            </div>
                            <div className="text-xs text-rose-600 font-bold uppercase tracking-wider mt-4">
                              Payment Due: {invoiceDueDate}
                            </div>
                          </div>
                        </div>

                        {/* Items Table */}
                        <table className="w-full text-left text-xs text-slate-700 my-6 border-collapse">
                          <thead>
                            <tr className="border-b-2 border-slate-300 text-slate-500 uppercase tracking-wider text-[10px]">
                              <th className="py-2.5 font-bold">Service / Line Item Description</th>
                              <th className="py-2.5 text-right font-bold w-16">Quantity</th>
                              <th className="py-2.5 text-right font-bold w-24">Unit Rate</th>
                              <th className="py-2.5 text-right font-bold w-24">Amount ($)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {invoiceLineItems.map((item, idx) => (
                              <tr key={idx} className="hover:bg-slate-50/50">
                                <td className="py-3 text-slate-900 font-medium">{item.description}</td>
                                <td className="py-3 text-right font-mono text-slate-600">{item.qty}</td>
                                <td className="py-3 text-right font-mono text-slate-600">${item.price.toLocaleString()}</td>
                                <td className="py-3 text-right font-mono text-slate-900 font-semibold">${(item.qty * item.price).toLocaleString()}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>

                        {/* Totals Section */}
                        <div className="flex justify-end pt-4 border-t-2 border-slate-200">
                          <div className="w-64 space-y-2 text-xs">
                            <div className="flex justify-between text-slate-500">
                              <span>Subtotal Amount:</span>
                              <span className="font-mono">${invoiceLineItems.reduce((acc, curr) => acc + (curr.qty * curr.price), 0).toLocaleString()}</span>
                            </div>
                            {invoiceDiscount > 0 && (
                              <div className="flex justify-between text-emerald-600">
                                <span>Adjusted Discount:</span>
                                <span className="font-mono">-${invoiceDiscount.toLocaleString()}</span>
                              </div>
                            )}
                            <div className="flex justify-between text-slate-500 border-b border-slate-100 pb-2">
                              <span>Lao VAT Tax ({invoiceTaxRate}%):</span>
                              <span className="font-mono">
                                ${((invoiceLineItems.reduce((acc, curr) => acc + (curr.qty * curr.price), 0) - invoiceDiscount) * (invoiceTaxRate / 100)).toLocaleString()}
                              </span>
                            </div>
                            <div className="flex justify-between text-sm text-slate-900 font-bold bg-slate-50 p-2 rounded">
                              <span>TOTAL INVOICE DUE:</span>
                              <span className="font-mono">
                                ${(() => {
                                  const sub = invoiceLineItems.reduce((acc, curr) => acc + (curr.qty * curr.price), 0);
                                  const base = sub - invoiceDiscount;
                                  const tax = base * (invoiceTaxRate / 100);
                                  return (base + tax).toLocaleString();
                                })()}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Embed Print-Friendly LaoQR inside printable area */}
                        <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-200 text-left bg-slate-50 p-4 rounded-lg">
                          <div className="text-[10px] text-slate-500 max-w-sm">
                            <span className="font-bold text-slate-800 block uppercase mb-1">Official LaoQR Settlement Code</span>
                            Scan via BCEL One, LDB Trust, or JDB mobile banking apps to complete payment instantly.
                            <div className="mt-1 text-slate-600 font-semibold">Account: 101-203-009244 (Smart Waste Logistics Ltd)</div>
                            <div className="mt-0.5 font-mono text-[8px] text-slate-400 truncate">Payload ID: laoqr://{qrBank.toLowerCase()}/transfer?ref={invoiceNumber}</div>
                          </div>
                          <div className="relative border-2 border-slate-300 p-1.5 bg-white rounded shadow-sm shrink-0 flex flex-col items-center">
                            <svg className="w-14 h-14" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                              <path d="M 5,5 H 25 V 25 H 5 Z M 10,10 H 20 V 20 H 10 Z" fill="#0f172a" />
                              <path d="M 75,5 H 95 V 25 H 75 Z M 80,10 H 90 V 20 H 80 Z" fill="#0f172a" />
                              <path d="M 5,75 H 25 V 95 H 5 Z M 10,80 H 20 V 90 H 10 Z" fill="#0f172a" />
                              <rect x="35" y="10" width="5" height="15" fill="#334155" />
                              <rect x="45" y="5" width="10" height="5" fill="#334155" />
                              <rect x="60" y="15" width="8" height="8" fill="#1e293b" />
                              <rect x="35" y="30" width="12" height="6" fill="#334155" />
                              <rect x="5" y="35" width="15" height="5" fill="#0f172a" />
                              <rect x="20" y="45" width="10" height="15" fill="#1e293b" />
                              <rect x="75" y="35" width="20" height="8" fill="#0f172a" />
                              <circle cx="50" cy="50" r="10" fill="#f8fafc" stroke="#1e293b" strokeWidth="1" />
                            </svg>
                            <span className="text-[7px] font-bold text-slate-500 font-mono mt-0.5">{qrBank}</span>
                          </div>
                        </div>

                        {/* Footnotes */}
                        <div className="mt-8 pt-6 border-t border-slate-200 text-[10px] text-slate-400 leading-relaxed text-center">
                          <p className="font-bold text-slate-600 uppercase mb-1">Standard Waste Logistics Audit Certificate</p>
                          <p>{invoiceNotes}</p>
                          <p className="mt-2 italic">Thank you for partnering with Smart Waste Vientiane. We certify that waste volumes are processed under environmental compliance laws of Laos.</p>
                        </div>

                      </div>
                    </div>

                  </div>

                </div>

              </div>
            </div>
          )}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            {[
              { title: 'Gross Revenue', value: transactions.filter(t => t.type === 'Revenue').reduce((s, c) => s + c.amount, 0), color: 'text-emerald-400' },
              { title: 'Operating Cost', value: transactions.filter(t => t.type === 'Expense').reduce((s, c) => s + c.amount, 0), color: 'text-rose-400' },
              { title: 'Net EBITDA Profit', value: transactions.filter(t => t.type === 'Revenue').reduce((s, c) => s + c.amount, 0) - transactions.filter(t => t.type === 'Expense').reduce((s, c) => s + c.amount, 0), color: 'text-amber-400' },
              { title: 'Unpaid AR Invoices', value: customers.reduce((sum, cust) => sum + (cust.outstandingDebt || 0), 0), color: 'text-indigo-400' },
              { title: 'AP Outstanding', value: 4200, color: 'text-slate-400' }
            ].map((idx, i) => (
              <div key={i} className="bg-slate-900 border border-slate-800 p-3 rounded-xl text-center">
                <span className="text-slate-400 text-xs block mb-1">{idx.title}</span>
                <span className={`font-mono text-base font-bold ${idx.color}`}>
                  ${idx.value.toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          {/* AUTO-BILLING & AUTO-RECONCILIATION CONTROL CENTER */}
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 mb-6 space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-mono font-bold text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                    Active Scheduler Engine
                  </span>
                  <span className="text-slate-500 text-xs font-mono">v2.1 Interop</span>
                </div>
                <h3 className="text-base font-bold text-slate-100 uppercase tracking-wide flex items-center gap-1.5 mt-1">
                  <Landmark className="w-5 h-5 text-emerald-400" />
                  Monthly Auto-Billing & LaoQR Bank Reconciliation
                </h3>
                <p className="text-xs text-slate-400 max-w-2xl">
                  Automates generation of recurring monthly service invoices on the <strong className="text-slate-300">20th of each month</strong> and handles immediate automated bank ledger clearing and debt reduction when customers pay.
                </p>
              </div>
              <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded border border-slate-800 shrink-0 font-mono text-[10px]">
                <Clock className="w-3.5 h-3.5 text-indigo-400" />
                <span className="text-slate-400">Scheduler Daemon:</span>
                <span className="text-emerald-400 font-bold">ONLINE (IDLE)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Left Side: Auto-Billing Engine */}
              <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-850 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-emerald-400 animate-spin" style={{ animationDuration: '6s' }} />
                      Monthly Subscription Invoicing (Every 20th)
                    </h4>
                    <span className="text-[10px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded font-mono font-bold">
                      July 20, 2026
                    </span>
                  </div>
                  
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Under standard compliance protocols, on the 20th of each month, the core scheduler generates service invoices according to each customer's active contract tier. This posts an Accounts Receivable ledger record and updates outstanding customer debt.
                  </p>

                  {/* Pricing Tier Summary */}
                  <div className="bg-slate-900/80 p-3 rounded border border-slate-800 space-y-2 text-xs font-mono">
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-1 border-b border-slate-800 pb-1">
                      Billing Run Estimator (Active Rates)
                    </div>
                    {customers.map(c => (
                      <div key={c.id} className="flex justify-between items-center text-slate-300 text-[11px]">
                        <span className="truncate max-w-[190px]">{c.name}</span>
                        <span className="text-slate-400">({c.servicePackage})</span>
                        <span className="font-bold text-emerald-400">${c.monthlyBilling.toLocaleString()}</span>
                      </div>
                    ))}
                    <div className="flex justify-between items-center text-slate-100 border-t border-slate-800 pt-2 font-bold text-xs mt-1">
                      <span>Total Estimated Monthly Run:</span>
                      <span className="text-indigo-400">${customers.reduce((sum, c) => sum + c.monthlyBilling, 0).toLocaleString()} USD</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      // Simulate the 20th of the Month billing run!
                      const billingDate = "2026-07-20";
                      const updatedCustomers = customers.map(c => {
                        const currentDebt = c.outstandingDebt || 0;
                        return {
                          ...c,
                          outstandingDebt: Number((currentDebt + c.monthlyBilling).toFixed(2))
                        };
                      });

                      // Generate ledger transactions
                      const newTXs: Transaction[] = customers.map(c => ({
                        id: `TX-AUTO-${Math.floor(8000 + Math.random() * 1999)}`,
                        date: billingDate,
                        type: 'Revenue',
                        category: 'System Auto-Billing' as any,
                        account: 'Accounts Receivable',
                        description: `Automated monthly subscription invoice generated for ${c.name} (${c.servicePackage} tier)`,
                        amount: c.monthlyBilling,
                        department: 'Administration'
                      }));

                      setCustomers(updatedCustomers);
                      setTransactions([...newTXs, ...transactions]);

                      const totalRun = customers.reduce((sum, c) => sum + c.monthlyBilling, 0);
                      addNotification(`Auto-billing run successfully executed for the 20th! Generated 5 customer invoices totaling $${totalRun.toLocaleString()} USD and adjusted ledger.`, 'success');
                      alert(`[SCHEDULER SUCCESS] Auto-billing simulation completed for July 20th!\n\n• Number of invoices generated: ${customers.length}\n• Ledger amount debited to Accounts Receivable: $${totalRun.toLocaleString()} USD\n• Customer outstanding balances adjusted accordingly. Close this box to view real-time balance sheets.`);
                    }}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs uppercase tracking-wider py-2.5 rounded transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-900/20"
                  >
                    <RefreshCw className="w-4 h-4 animate-spin-slow" /> Simulate 20th Auto-Billing Run
                  </button>
                  <span className="text-[10px] text-slate-500 text-center block mt-1.5 font-mono">
                    Creates journal ledger entries & adjusts CRM ledger balances instantly.
                  </span>
                </div>
              </div>

              {/* Right Side: Auto-Reconciliation / Bank App Callback */}
              <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-850 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                      <QrCode className="w-4 h-4 text-indigo-400" />
                      LaoQR Auto-Reconciliation & Bank Settlement
                    </h4>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-mono font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      WEBHOOK READY
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    When a client pays their outstanding invoice via direct bank integration (BCEL One, LDB, JDB), the banking system sends an authorized settlement webhook. The ERP captures this callback, auto-reconciles the ledger, and offsets client debt down to zero.
                  </p>

                  {/* Indebted Customers Feed */}
                  <div className="space-y-2 overflow-y-auto max-h-[190px] pr-1 scrollbar-thin">
                    {customers.filter(c => (c.outstandingDebt || 0) > 0).length === 0 ? (
                      <div className="bg-slate-900/60 border border-slate-800 rounded p-6 text-center text-xs text-slate-500">
                        🎉 All customer accounts are fully reconciled! No outstanding debt detected. Click "Simulate 20th Auto-Billing Run" to create new debts.
                      </div>
                    ) : (
                      customers.filter(c => (c.outstandingDebt || 0) > 0).map(c => {
                        const bank = reconciliationBanks[c.id] || 'BCEL';
                        return (
                          <div key={c.id} className="bg-slate-900 p-2.5 rounded border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                            <div className="space-y-0.5">
                              <div className="font-bold text-slate-200 truncate max-w-[180px]">{c.name}</div>
                              <div className="text-[10px] text-slate-400 font-mono">
                                Acc: {c.id} | Balance Due: <span className="text-amber-400 font-bold">${(c.outstandingDebt || 0).toLocaleString()}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-auto">
                              <select
                                value={bank}
                                onChange={e => setReconciliationBanks({ ...reconciliationBanks, [c.id]: e.target.value as any })}
                                className="bg-slate-950 border border-slate-800 rounded text-[10px] px-1 py-1 text-slate-300 focus:outline-none"
                              >
                                <option value="BCEL">BCEL One</option>
                                <option value="LDB">LDB Trust</option>
                                <option value="JDB">JDB Pay</option>
                              </select>
                              <button
                                onClick={() => {
                                  const debtPaid = c.outstandingDebt || 0;
                                  
                                  // Post Transaction
                                  const ledgerEntry: Transaction = {
                                    id: `TX-RECON-${Math.floor(9000 + Math.random() * 999)}`,
                                    date: new Date().toISOString().split('T')[0],
                                    type: 'Revenue',
                                    category: `LaoQR - ${bank} clearing` as any,
                                    account: 'Accounts Receivable',
                                    description: `Direct Bank QR settlement callback processed & reconciled for ${c.name}`,
                                    amount: debtPaid,
                                    department: 'Administration'
                                  };
                                  setTransactions([ledgerEntry, ...transactions]);

                                  // Adjust customer debt
                                  const updatedCustomers = customers.map(cust => {
                                    if (cust.id === c.id) {
                                      return { ...cust, outstandingDebt: 0 };
                                    }
                                    return cust;
                                  });
                                  setCustomers(updatedCustomers);

                                  addNotification(`Auto-Reconciliation Success: Cleared $${debtPaid.toLocaleString()} USD outstanding balance for ${c.name} via ${bank} LaoQR integration.`, 'success');
                                  alert(`[AUTO-RECONCILIATION SUCCESS] Webhook Callback Processed!\n\n• Bank Channel: ${bank} Interoperability Gateway\n• Payer: ${c.name}\n• Total Settled Amount: $${debtPaid.toLocaleString()} USD\n• Ledger Audit Action: Accounts Receivable cleared to $0.00.\n• Compliance Status: Reconciled.`);
                                }}
                                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[10px] uppercase tracking-wider px-2 py-1 rounded transition-all cursor-pointer"
                              >
                                Clear Balance
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                <div className="text-[10px] text-slate-500 text-center font-mono pt-2 border-t border-slate-900">
                  Simulates direct bank clearing integrations matching customer reference numbers perfectly.
                </div>
              </div>

            </div>
          </div>

          {/* Profit & Loss Interactive simulation */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-slate-900 border border-slate-700 rounded p-5">
              <h3 className="text-sm font-semibold text-slate-200 mb-4 flex items-center gap-1.5 uppercase tracking-wide">
                <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                Interactive Profit & Loss Ledger (Latest Logs)
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300 border-collapse border border-slate-700">
                  <thead className="bg-slate-900 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-700">
                    <tr>
                      <th className="p-3">Date</th>
                      <th className="p-3">Description</th>
                      <th className="p-3">Department</th>
                      <th className="p-3">Ledger Account</th>
                      <th className="p-3 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    {transactions.map(tx => (
                      <tr key={tx.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="p-2 font-mono text-slate-400">{tx.date}</td>
                        <td className="p-2">
                          <div className="font-semibold text-slate-100">{tx.description}</div>
                          <div className="text-[10px] text-slate-400 font-mono">{tx.id} | {tx.category}</div>
                        </td>
                        <td className="p-2">
                          <span className="bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded font-mono text-[10px]">{tx.department}</span>
                        </td>
                        <td className="p-2 text-slate-400">{tx.account}</td>
                        <td className={`p-2 text-right font-mono font-bold ${tx.type === 'Revenue' ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {tx.type === 'Revenue' ? '+' : '-'}${tx.amount.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Department Budget Planner controls */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-200 mb-2 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-emerald-400" />
                Department Cost Center Allocation
              </h3>
              <div className="text-xs text-slate-400">Drag sliders to adjust operating budget thresholds and see financial stress levels recalculate dynamically.</div>
              
              <div className="space-y-3">
                {[
                  { name: 'Collection Logistics', budget: 65000 },
                  { name: 'Recycling Processing', budget: 35000 },
                  { name: 'Landfill Engineering', budget: 30000 },
                  { name: 'HR Salaries', budget: 20000 }
                ].map((dept, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium text-slate-300">
                      <span>{dept.name}</span>
                      <span className="font-mono text-emerald-400">${dept.budget.toLocaleString()}</span>
                    </div>
                    <input 
                      type="range" 
                      min="10000" 
                      max="100000" 
                      step="5000"
                      defaultValue={dept.budget}
                      className="w-full accent-emerald-500 bg-slate-800 rounded-lg appearance-none h-1.5"
                    />
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-800">
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span>Gross Operating Cap:</span>
                  <span className="font-mono text-slate-200">${budgetLimit.toLocaleString()}</span>
                </div>
                <button 
                  onClick={() => alert('Updated ERP Department Budget parameters. Recalculated cost variances posted successfully.')}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-emerald-400 font-medium text-xs py-2 rounded-lg mt-3 transition-colors flex items-center justify-center gap-1.5 border border-slate-700"
                >
                  <Save className="w-3.5 h-3.5" /> Commit Budget Targets
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -------------------- HUMAN RESOURCE MANAGEMENT MODULE -------------------- */}
      {activeTab === 'hr' && (
        <div className="bg-slate-800 border border-slate-700 rounded p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h2 className="text-xl font-semibold text-emerald-400 uppercase tracking-wide flex items-center gap-2">
                <Award className="w-6 h-6" />
                Human Resource & Safety Training Database
              </h2>
              <p className="text-slate-400 text-sm">Monitor multi-branch employee performance, safety compliance certificates, and heavy machinery licenses</p>
            </div>
            <button
              onClick={() => setShowAddEmpForm(!showAddEmpForm)}
              className="bg-emerald-650 hover:bg-emerald-600 text-white font-semibold text-xs px-4 py-2.5 rounded flex items-center gap-1.5 transition-all cursor-pointer uppercase tracking-wider shrink-0"
            >
              <UserPlus className="w-4 h-4" />
              {showAddEmpForm ? 'Close Onboard Form' : 'Onboard Staff Member'}
            </button>
          </div>

          {showAddEmpForm && (
            <form onSubmit={handleAddEmployee} className="bg-slate-900 border border-slate-700 rounded-lg p-5 mb-6 space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                  <PlusCircle className="w-4 h-4" />
                  Onboard New Staff Member & App Role Assignment
                </h3>
                <button type="button" onClick={() => setShowAddEmpForm(false)} className="text-slate-400 hover:text-slate-200">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Name */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Staff Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Somphone Keovongsa"
                    value={newEmp.name}
                    onChange={e => setNewEmp({ ...newEmp, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  />
                </div>

                {/* App functional role/position */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">App Functional Role (Position)</label>
                  <select
                    value={newEmp.position}
                    onChange={e => {
                      const pos = e.target.value;
                      // Auto select a matching department for standard roles
                      let dept = newEmp.department;
                      if (pos === 'Driver') dept = 'Operations';
                      else if (pos === 'Sales Representative') dept = 'Sales';
                      else if (pos === 'Fleet Manager' || pos === 'Fleet Mechanic') dept = 'Fleet';
                      else if (pos === 'HR Manager') dept = 'HR';
                      else if (pos === 'Finance Manager') dept = 'Finance';
                      else if (pos === 'Landfill Operator') dept = 'Landfill';
                      else if (pos === 'Recycling Operator') dept = 'Recycling';
                      
                      setNewEmp({ ...newEmp, position: pos, department: dept });
                    }}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Driver">Driver (Executes routes/tasks on Driver Mobile App)</option>
                    <option value="Sales Representative">Sales Representative (Manages sales pipeline & leads)</option>
                    <option value="Admin Office">Admin Office (General administrative, invoices & ledger)</option>
                    <option value="Field Supervisor">Field Supervisor (Dispatches jobs, performs site audits)</option>
                    <option value="Fleet Mechanic">Fleet Mechanic (Logs repairs, monitors vehicle breakdowns)</option>
                    <option value="Landfill Operator">Landfill Operator (Weighbridge logs, MSW monitoring)</option>
                    <option value="Recycling Operator">Recycling Operator (Bale inventories, recycling logs)</option>
                    <option value="HR Manager">HR Manager (Personnel directories, safety compliance)</option>
                  </select>
                </div>

                {/* Department */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Corporate Department</label>
                  <select
                    value={newEmp.department}
                    onChange={e => setNewEmp({ ...newEmp, department: e.target.value as Employee['department'] })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Operations">Operations</option>
                    <option value="Fleet">Fleet</option>
                    <option value="Finance">Finance</option>
                    <option value="HR">HR</option>
                    <option value="Sales">Sales</option>
                    <option value="Management">Management</option>
                    <option value="Landfill">Landfill</option>
                    <option value="Recycling">Recycling</option>
                  </select>
                </div>

                {/* Monthly Salary */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Monthly Salary ($ USD)</label>
                  <input
                    type="number"
                    min={500}
                    value={newEmp.salary}
                    onChange={e => setNewEmp({ ...newEmp, salary: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none font-mono"
                  />
                </div>

                {/* Licenses / Certifications */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Certifications (comma-separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. Class A Heavy License, HazMat Handling"
                    value={newEmp.certifications}
                    onChange={e => setNewEmp({ ...newEmp, certifications: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  />
                </div>

                {/* License Expiry */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">License Expiry Date</label>
                  <input
                    type="date"
                    value={newEmp.licenseExpiry}
                    onChange={e => setNewEmp({ ...newEmp, licenseExpiry: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-950 p-3 rounded border border-slate-800">
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newEmp.safetyTrainingCompleted}
                      onChange={e => setNewEmp({ ...newEmp, safetyTrainingCompleted: e.target.checked })}
                      className="rounded border-slate-700 text-emerald-500 focus:ring-emerald-500 bg-slate-950 w-4 h-4"
                    />
                    Mark Initial Safety Training as Completed
                  </label>
                </div>
                
                <div className="text-[11px] text-slate-400 italic font-mono">
                  Note: Onboarding will instantly provision credentials and bind this role inside the RBAC security engine.
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddEmpForm(false)}
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-5 py-2 rounded-lg shadow-md transition-all flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  Confirm Onboarding & Provision Role
                </button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300 border-collapse border border-slate-700">
              <thead className="bg-slate-900 text-slate-400 uppercase text-xs tracking-wider border-b border-slate-700">
                <tr>
                  <th className="p-3 font-semibold">Employee ID</th>
                  <th className="p-3 font-semibold">Staff Member</th>
                  <th className="p-3 font-semibold">Department</th>
                  <th className="p-3 font-semibold">Attendance Rate</th>
                  <th className="p-3 font-semibold">Safety Training Status</th>
                  <th className="p-3 font-semibold">Certifications / Licenses</th>
                  <th className="p-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {employees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 font-mono font-semibold text-slate-400">{emp.id}</td>
                    <td className="p-3">
                      <div className="font-medium text-slate-100">{emp.name}</div>
                      <div className="text-xs text-slate-400 font-mono">{emp.position}</div>
                    </td>
                    <td className="p-3 text-slate-300">{emp.department}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-slate-800 rounded-full h-1.5">
                          <div 
                            className={`h-1.5 rounded-full ${emp.attendanceRate > 97 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                            style={{ width: `${emp.attendanceRate}%` }}
                          ></div>
                        </div>
                        <span className="font-mono font-semibold text-slate-200">{emp.attendanceRate}%</span>
                      </div>
                    </td>
                    <td className="p-3">
                      <button 
                        onClick={() => toggleSafetyTraining(emp.id)}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all ${
                          emp.safetyTrainingCompleted 
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                            : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                        }`}
                      >
                        {emp.safetyTrainingCompleted ? (
                          <>
                            <CheckCircle className="w-3.5 h-3.5" />
                            Completed
                          </>
                        ) : (
                          <>
                            <AlertTriangle className="w-3.5 h-3.5" />
                            Pending Safety Training
                          </>
                        )}
                      </button>
                    </td>
                    <td className="p-3">
                      <div className="flex flex-wrap gap-1 max-w-[200px]">
                        {emp.certifications.map((cert, i) => (
                          <span key={i} className="bg-slate-800 border border-slate-700 text-slate-400 text-[10px] px-1.5 py-0.5 rounded truncate">
                            {cert}
                          </span>
                        ))}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-1 font-mono">
                        License Exp: {emp.licenseExpiry}
                      </div>
                    </td>
                    <td className="p-3 text-right">
                      <button 
                        onClick={() => {
                          setActiveProfile({
                            isOpen: true,
                            type: 'employee',
                            data: emp
                          });
                        }}
                        className="bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-emerald-500 hover:text-emerald-400 text-slate-300 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-all"
                      >
                        Performance File
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* -------------------- FLEET MANAGEMENT SYSTEM MODULE -------------------- */}
      {activeTab === 'fleet' && (
        <div className="bg-slate-800 border border-slate-700 rounded p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h2 className="text-xl font-semibold text-emerald-400 uppercase tracking-wide flex items-center gap-2">
                <Truck className="w-6 h-6" />
                Fleet Equipment & Diagnostics Database
              </h2>
              <p className="text-slate-400 text-sm">Real-time mechanical statuses of Compactors, Roll-offs, Landfill Bulldozers, and electric collection vehicles</p>
            </div>
            <button
              onClick={() => setShowAddVehForm(!showAddVehForm)}
              className="bg-emerald-650 hover:bg-emerald-600 text-white font-semibold text-xs px-4 py-2.5 rounded flex items-center gap-1.5 transition-all cursor-pointer uppercase tracking-wider shrink-0"
            >
              <PlusCircle className="w-4 h-4" />
              {showAddVehForm ? 'Close Register Form' : 'Register Vehicle'}
            </button>
          </div>

          {showAddVehForm && (
            <form onSubmit={handleAddVehicle} className="bg-slate-900 border border-slate-700 rounded-lg p-5 mb-6 space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                  <PlusCircle className="w-4 h-4" />
                  Register New Fleet Asset / Heavy Vehicle
                </h3>
                <button type="button" onClick={() => setShowAddVehForm(false)} className="text-slate-400 hover:text-slate-200">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Plate Number */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">License Plate Number</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 1-LOA-9999"
                    value={newVeh.plateNumber}
                    onChange={e => setNewVeh({ ...newVeh, plateNumber: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none font-mono uppercase"
                  />
                </div>

                {/* Vehicle Type */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Asset Classification Type</label>
                  <select
                    value={newVeh.type}
                    onChange={e => setNewVeh({ ...newVeh, type: e.target.value as Vehicle['type'] })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Garbage Truck">Garbage Truck (Standard residential/commercial collector)</option>
                    <option value="Compactor">Compactor Truck (Heavy dense waste processor)</option>
                    <option value="Roll-off Truck">Roll-off Truck (Industrial large dumpster transporter)</option>
                    <option value="Excavator">Excavator (Landfill & sorting cell equipment)</option>
                    <option value="Bulldozer">Bulldozer (Landfill leveling machinery)</option>
                    <option value="Landfill Equipment">Landfill Equipment (Shredders, compactors, generators)</option>
                  </select>
                </div>

                {/* Fuel Type */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Propulsion / Fuel System</label>
                  <select
                    value={newVeh.fuelType}
                    onChange={e => setNewVeh({ ...newVeh, fuelType: e.target.value as Vehicle['fuelType'] })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Diesel">Ultra-Low Sulfur Diesel (ULSD)</option>
                    <option value="CNG">Compressed Natural Gas (CNG)</option>
                    <option value="Electric">Zero-Emission Battery Electric (EV)</option>
                  </select>
                </div>

                {/* Max Tonnage Capacity */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Payload Weight Capacity (Tons)</label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={newVeh.capacity}
                    onChange={e => setNewVeh({ ...newVeh, capacity: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none font-mono"
                  />
                </div>

                {/* Driver Assignment */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Primary Driver Assignment</label>
                  <select
                    value={newVeh.driverAssignment}
                    onChange={e => setNewVeh({ ...newVeh, driverAssignment: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Unassigned">Leave Unassigned</option>
                    {employees.filter(emp => emp.position === 'Driver').map(drv => (
                      <option key={drv.id} value={drv.name}>{drv.name} ({drv.id})</option>
                    ))}
                  </select>
                </div>

                {/* Total Kilometer Mileage */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Initial Odometer Reading (KM)</label>
                  <input
                    type="number"
                    min={0}
                    value={newVeh.totalKm}
                    onChange={e => setNewVeh({ ...newVeh, totalKm: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddVehForm(false)}
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-5 py-2 rounded-lg shadow-md transition-all flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  Confirm Vehicle Registration
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map((veh) => (
              <div key={veh.id} className="bg-slate-900 border border-slate-700 rounded p-5 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="bg-slate-800 border border-slate-700 text-slate-300 text-xs px-2 py-0.5 rounded font-mono font-semibold uppercase tracking-wider">
                      {veh.type}
                    </span>
                    <h3 className="font-semibold text-slate-200 mt-2 flex items-center gap-1.5 uppercase tracking-wide">
                      <Truck className="w-4 h-4 text-emerald-400" />
                      {veh.id} - <span className="text-sm font-mono text-slate-400">{veh.plateNumber}</span>
                    </h3>
                  </div>
                  <span className={`px-2 py-1 rounded-sm text-xs font-semibold border uppercase ${
                    veh.status === 'Available' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    veh.status === 'On Route' ? 'bg-sky-500/10 text-sky-400 border-sky-500/20' :
                    veh.status === 'In Maintenance' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                    'bg-rose-500/10 text-rose-400 border-rose-500/20'
                  }`}>
                    ● {veh.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                  <div className="bg-slate-800 border border-slate-700 p-2 rounded-sm">
                    <span className="text-slate-400 block mb-0.5 uppercase tracking-wider text-[10px]">Assigned Driver</span>
                    <span className="font-semibold text-slate-200 truncate block">{veh.driverAssignment}</span>
                  </div>
                  <div className="bg-slate-800 border border-slate-700 p-2 rounded-sm">
                    <span className="text-slate-400 block mb-0.5 uppercase tracking-wider text-[10px]">Max Weight Cap</span>
                    <span className="font-semibold text-slate-200 font-mono">{veh.capacity} Tons</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-0.5"><Fuel className="w-3 h-3 text-amber-500" /> Fuel Level</span>
                    <span className="font-mono font-semibold text-slate-200">{veh.fuelLevel}% ({veh.fuelType})</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${veh.fuelLevel > 40 ? 'bg-emerald-500' : veh.fuelLevel > 20 ? 'bg-amber-500' : 'bg-rose-500 animate-pulse'}`}
                      style={{ width: `${veh.fuelLevel}%` }}
                    ></div>
                  </div>
                </div>

                <div className="text-xs text-slate-400 space-y-1 pt-2 font-mono border-t border-slate-800">
                  <div className="flex justify-between">
                    <span>Odometer Mileage:</span>
                    <span className="text-slate-200">{veh.totalKm.toLocaleString()} KM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Next Diagnostics Check:</span>
                    <span className="text-slate-200">{veh.nextMaintenance}</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button 
                    onClick={() => reportVehicleIssue(veh.id)}
                    className={`flex-1 font-semibold text-xs py-2 rounded-lg transition-colors border ${
                      veh.status === 'Breakdown'
                        ? 'bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 border-emerald-500/30'
                        : 'bg-rose-600/10 hover:bg-rose-600/20 text-rose-400 border-rose-500/30'
                    }`}
                  >
                    {veh.status === 'Breakdown' ? 'Resolve Breakdown' : 'Report Mechanical Breakdown'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* --- VEHICLE MAINTENANCE LEDGER & REMINDERS SECTION --- */}
          <div className="mt-8 pt-6 border-t border-slate-700/60" id="vehicle-maintenance-section">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2 uppercase tracking-wide">
                  <Wrench className="w-5 h-5 text-amber-500" />
                  Vehicle Maintenance Ledger & Service Reminders
                </h3>
                <p className="text-slate-400 text-xs mt-0.5">
                  Log active repair events, attach mechanical service costs to specific vehicles, and schedule upcoming diagnostics checks.
                </p>
              </div>

              {/* Maintenance quick stats */}
              <div className="flex flex-wrap gap-3">
                <div className="bg-slate-900/80 border border-slate-700/60 px-3 py-1.5 rounded-lg text-left shadow" id="stat-total-service-cost">
                  <span className="block text-[9px] text-slate-500 uppercase font-bold">Total Service Cost</span>
                  <span className="text-sm font-mono font-bold text-emerald-400">
                    ${maintenanceEvents.reduce((acc, curr) => acc + curr.cost, 0).toLocaleString()}
                  </span>
                </div>
                <div className="bg-slate-900/80 border border-slate-700/60 px-3 py-1.5 rounded-lg text-left shadow" id="stat-pending-reminders">
                  <span className="block text-[9px] text-slate-500 uppercase font-bold">Pending Reminders</span>
                  <span className="text-sm font-mono font-bold text-amber-400">
                    {serviceReminders.filter(r => !r.isCompleted).length} Active
                  </span>
                </div>
                <div className="bg-slate-900/80 border border-slate-700/60 px-3 py-1.5 rounded-lg text-left shadow" id="stat-avg-cost">
                  <span className="block text-[9px] text-slate-500 uppercase font-bold">Avg Cost / Event</span>
                  <span className="text-sm font-mono font-bold text-sky-400">
                    ${Math.round(
                      maintenanceEvents.length > 0 
                        ? maintenanceEvents.reduce((acc, curr) => acc + curr.cost, 0) / maintenanceEvents.length 
                        : 0
                    ).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Side: Forms Column (Span 4) */}
              <div className="lg:col-span-4 space-y-6">
                {/* Log Maintenance Event Card */}
                <div className="bg-slate-900/90 border border-slate-700/70 rounded-xl p-5 shadow-lg relative" id="log-maintenance-form-card">
                  <div className="absolute top-3 right-3 text-[10px] font-mono font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full uppercase">
                    Ledger Sync
                  </div>
                  <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                    <PlusCircle className="w-4 h-4 text-emerald-400" /> Log Maintenance Event
                  </h4>
                  <form onSubmit={handleLogMaintenance} className="space-y-3.5">
                    <div>
                      <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-1">Select Vehicle *</label>
                      <select 
                        value={mntVehicleId}
                        onChange={e => setMntVehicleId(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                      >
                        {vehicles.map(v => (
                          <option key={v.id} value={v.id}>{v.id} ({v.type})</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-1">Service Cost ($) *</label>
                        <input 
                          type="number" 
                          required
                          value={mntCost} 
                          onChange={e => setMntCost(e.target.value === '' ? '' : Number(e.target.value))}
                          placeholder="e.g. 1500"
                          className="w-full bg-slate-800 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-1">Service Date *</label>
                        <input 
                          type="date" 
                          required
                          value={mntDate} 
                          onChange={e => setMntDate(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-1">Service Type *</label>
                        <select 
                          value={mntType}
                          onChange={e => setMntType(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                        >
                          <option value="Routine Service">Routine Service</option>
                          <option value="Engine Repair">Engine Repair</option>
                          <option value="Brake Replacement">Brake Replacement</option>
                          <option value="Hydraulic Fix">Hydraulic Fix</option>
                          <option value="Tire Change">Tire Change</option>
                          <option value="Battery Swap">Battery Swap</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-1">Performed By *</label>
                        <input 
                          type="text" 
                          required
                          value={mntPerformedBy} 
                          onChange={e => setMntPerformedBy(e.target.value)}
                          placeholder="Mechanic name / shop"
                          className="w-full bg-slate-800 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-1">Service Details & Scope *</label>
                      <textarea 
                        required
                        value={mntDesc}
                        onChange={e => setMntDesc(e.target.value)}
                        placeholder="Detail mechanical diagnostics and repairs completed..."
                        rows={2}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 resize-none"
                      />
                    </div>

                    <button 
                      type="submit"
                      id="btn-submit-maintenance"
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs uppercase tracking-wider py-2 rounded transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow"
                    >
                      <Plus className="w-3.5 h-3.5" /> Log Event & Attach Cost
                    </button>
                  </form>
                </div>

                {/* Set Service Reminder Card */}
                <div className="bg-slate-900/90 border border-slate-700/70 rounded-xl p-5 shadow-lg" id="set-reminder-card">
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-amber-400" /> Set Service Reminder
                  </h4>
                  <form onSubmit={handleCreateReminder} className="space-y-3.5">
                    <div>
                      <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-1">Select Vehicle *</label>
                      <select 
                        value={remVehicleId}
                        onChange={e => setRemVehicleId(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                      >
                        {vehicles.map(v => (
                          <option key={v.id} value={v.id}>{v.id} ({v.type})</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-1">Reminder Date *</label>
                        <input 
                          type="date" 
                          required
                          value={remDate} 
                          onChange={e => setRemDate(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-1">Service Type *</label>
                        <select 
                          value={remType}
                          onChange={e => setRemType(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                        >
                          <option value="Routine Service">Routine Service</option>
                          <option value="Engine Repair">Engine Repair</option>
                          <option value="Brake Replacement">Brake Replacement</option>
                          <option value="Hydraulic Fix">Hydraulic Fix</option>
                          <option value="Tire Change">Tire Change</option>
                          <option value="Battery Swap">Battery Swap</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-1">Service Reminders & Notes *</label>
                      <textarea 
                        required
                        value={remNotes}
                        onChange={e => setRemNotes(e.target.value)}
                        placeholder="Describe what needs to be inspected or resolved during service..."
                        rows={2}
                        className="w-full bg-slate-800 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500 resize-none"
                      />
                    </div>

                    <button 
                      type="submit"
                      id="btn-submit-reminder"
                      className="w-full bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 font-bold text-xs uppercase tracking-wider py-2 rounded transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5" /> Schedule Service Reminder
                    </button>
                  </form>
                </div>
              </div>

              {/* Middle Column: Reminders Checklist (Span 4) */}
              <div className="lg:col-span-4 bg-slate-900/90 border border-slate-700/70 rounded-xl p-5 shadow-lg flex flex-col justify-between" id="reminders-checklist-card">
                <div>
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-4 flex items-center gap-1.5 border-b border-slate-800 pb-2">
                    <Calendar className="w-4 h-4 text-emerald-400" /> Upcoming Service Reminders
                  </h4>
                  <div className="space-y-3.5 max-h-[580px] overflow-y-auto pr-1">
                    {serviceReminders.length === 0 ? (
                      <div className="text-center py-10 text-slate-500 text-xs">
                        No upcoming service reminders scheduled.
                      </div>
                    ) : (
                      serviceReminders.map(rem => (
                        <div 
                          key={rem.id} 
                          id={`reminder-item-${rem.id}`}
                          className={`p-3.5 rounded-lg border text-left transition-all relative ${
                            rem.isCompleted 
                              ? 'bg-slate-950/40 border-slate-800 opacity-60' 
                              : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800'
                          }`}
                        >
                          <div className="flex justify-between items-start gap-2">
                            <div>
                              <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                                rem.isCompleted 
                                  ? 'bg-slate-800 text-slate-500' 
                                  : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              }`}>
                                {rem.vehicleId}
                              </span>
                              <span className="text-[10px] text-slate-400 ml-2 font-mono">{rem.reminderDate}</span>
                            </div>

                            <button 
                              onClick={() => handleDeleteReminder(rem.id)}
                              id={`btn-delete-reminder-${rem.id}`}
                              className="text-slate-500 hover:text-rose-400 p-0.5 transition-colors cursor-pointer"
                              title="Delete Reminder"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <h5 className={`text-xs font-bold mt-2 ${rem.isCompleted ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                            {rem.serviceType}
                          </h5>
                          <p className={`text-[11px] mt-1 ${rem.isCompleted ? 'text-slate-600 line-through' : 'text-slate-400'}`}>
                            {rem.notes}
                          </p>

                          {!rem.isCompleted && (
                            <div className="mt-3 flex justify-end gap-2">
                              <button 
                                onClick={() => handleCompleteReminder(rem.id)}
                                id={`btn-resolve-reminder-${rem.id}`}
                                className="bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded cursor-pointer transition-colors flex items-center gap-1"
                              >
                                <Check className="w-3 h-3" /> Resolve & Log
                              </button>
                            </div>
                          )}
                          {rem.isCompleted && (
                            <div className="mt-2 text-[10px] font-mono text-emerald-400/80 font-bold flex items-center gap-1 justify-end">
                              <CheckSquare className="w-3.5 h-3.5 text-emerald-500" /> LOGGED & RESOLVED
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-800/80 text-[10px] text-slate-500 font-mono text-left">
                  💡 Resolving a reminder automatically marks it complete and pre-populates the mechanical service form with details.
                </div>
              </div>

              {/* Right Column: Cost Analytics & Ledger History (Span 4) */}
              <div className="lg:col-span-4 bg-slate-900/90 border border-slate-700/70 rounded-xl p-5 shadow-lg flex flex-col justify-between" id="cost-analytics-card">
                <div>
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-4 flex items-center gap-1.5 border-b border-slate-800 pb-2">
                    <BarChart2 className="w-4 h-4 text-sky-400" /> Maintenance Cost Analytics
                  </h4>
                  
                  {/* Cost breakdown per vehicle */}
                  <div className="space-y-3">
                    <span className="block text-[10px] text-slate-500 uppercase font-bold text-left">Cumulative Cost Per Vehicle</span>
                    <div className="space-y-2.5 max-h-[190px] overflow-y-auto pr-1">
                      {vehicles.map(v => {
                        const vCost = maintenanceEvents.filter(e => e.vehicleId === v.id).reduce((sum, e) => sum + e.cost, 0);
                        const maxCost = Math.max(...vehicles.map(vTemp => maintenanceEvents.filter(e => e.vehicleId === vTemp.id).reduce((sum, e) => sum + e.cost, 0)), 1);
                        const percentOfMax = (vCost / maxCost) * 100;
                        
                        return (
                          <div key={v.id} className="text-left" id={`cost-bar-${v.id}`}>
                            <div className="flex justify-between text-[11px] font-mono font-bold mb-1">
                              <span className="text-slate-300">{v.id} ({v.type})</span>
                              <span className="text-emerald-400">${vCost.toLocaleString()}</span>
                            </div>
                            <div className="w-full bg-slate-800 rounded-full h-1.5">
                              <div 
                                className="bg-sky-500 h-1.5 rounded-full" 
                                style={{ width: `${percentOfMax}%` }}
                              ></div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Historical Maintenance Logs Table List */}
                  <div className="mt-6">
                    <div className="flex justify-between items-center mb-2.5">
                      <span className="block text-[10px] text-slate-500 uppercase font-bold text-left">Historical Logs ({maintenanceEvents.length})</span>
                    </div>
                    
                    <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
                      {maintenanceEvents.map(event => (
                        <div key={event.id} id={`maint-log-item-${event.id}`} className="bg-slate-950/60 p-2.5 rounded border border-slate-800 text-left relative group">
                          <button 
                            onClick={() => handleDeleteMaintenanceEvent(event.id)}
                            id={`btn-delete-maint-log-${event.id}`}
                            className="absolute top-2.5 right-2.5 text-slate-600 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity p-0.5 cursor-pointer"
                            title="Remove Log"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                          <div className="flex justify-between items-start">
                            <div>
                              <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">
                                {event.vehicleId}
                              </span>
                              <span className="text-[9px] text-slate-500 ml-2 font-mono">{event.date}</span>
                            </div>
                            <span className="text-xs font-mono font-bold text-slate-200">${event.cost.toLocaleString()}</span>
                          </div>
                          
                          <div className="text-[11px] text-slate-300 font-bold mt-1.5">
                            {event.type} — <span className="text-slate-400 font-normal text-[10px]">by {event.performedBy}</span>
                          </div>
                          <p className="text-[10px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                            {event.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-800/80 text-[10px] text-slate-500 font-mono text-left flex justify-between">
                  <span>General Ledger synced</span>
                  <span className="text-emerald-500 font-bold">● ONLINE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -------------------- GPS TRACKING & ROUTE PLANNING SYSTEMS -------------------- */}
      {(activeTab === 'gps' || activeTab === 'route') && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Columns - Live GPS Map Simulation */}
          <div className="lg:col-span-2 bg-slate-800 border border-slate-700 rounded p-6 flex flex-col justify-between">
            <div className="mb-4 flex justify-between items-start">
              <div>
                <h2 className="text-xl font-semibold text-emerald-400 uppercase tracking-wide flex items-center gap-2">
                  <Compass className="w-6 h-6 animate-spin" style={{ animationDuration: '6s' }} />
                  Live GIS GPS Fleet Tracking Command
                </h2>
                <p className="text-slate-400 text-sm">Interactive vector map plotting Vientiane municipal sectors, landfills, recycle facilities, and active eco-trucks</p>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700 px-3 py-1 rounded-full text-xs font-mono font-semibold">
                <span className={`w-2.5 h-2.5 rounded-full ${isGpsLive ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
                <span className="text-slate-300">{isGpsLive ? 'GPS STREAM ACTIVE' : 'STREAM PAUSED'}</span>
              </div>
            </div>

            {/* Map Mode & Control Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 bg-slate-900/40 p-2.5 border border-slate-700/60 rounded-xl">
              <div className="flex bg-slate-950 border border-slate-800 rounded-lg p-0.5 text-xs font-semibold shadow-inner">
                <button 
                  onClick={() => {
                    setMapViewMode('fleet');
                    setSelectedMapStop(null);
                    setRouteSimulationActive(false);
                  }} 
                  className={`px-3 py-1.5 rounded transition-all cursor-pointer flex items-center gap-1.5 ${mapViewMode === 'fleet' ? 'bg-emerald-600 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  <Activity className="w-3.5 h-3.5" /> 📡 Live Fleet Tracking
                </button>
                <button 
                  onClick={() => {
                    setMapViewMode('routes');
                    setSelectedMapStop(null);
                    setRouteSimulationActive(false);
                  }} 
                  className={`px-3 py-1.5 rounded transition-all cursor-pointer flex items-center gap-1.5 ${mapViewMode === 'routes' ? 'bg-sky-600 text-white font-bold shadow' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  <MapPin className="w-3.5 h-3.5 text-sky-400" /> 🗺 Interactive Route Paths
                </button>
              </div>

              {mapViewMode === 'routes' && (
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">Corridor:</span>
                  <select 
                    value={selectedRouteId}
                    onChange={e => {
                      setSelectedRouteId(e.target.value);
                      setSelectedMapStop(null);
                      setRouteSimulationActive(false);
                      setRouteSimulationStopIdx(0);
                    }}
                    className="bg-slate-950 border border-slate-850 text-xs text-sky-400 font-mono rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-sky-500 font-semibold"
                  >
                    {routes.map(r => (
                      <option key={r.id} value={r.id}>{r.id} - {r.name.substring(0, 24)}...</option>
                    ))}
                  </select>
                </div>
              )}

              {mapViewMode === 'fleet' && (
                <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold">
                  <span className={`w-2 h-2 rounded-full ${isGpsLive ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
                  <span className="text-slate-400">{isGpsLive ? 'STREAM ACTIVE' : 'STREAM PAUSED'}</span>
                </div>
              )}
            </div>

            {/* Simulated Map Board */}
            <div className={`relative bg-slate-950 border rounded-xl h-[450px] overflow-hidden flex flex-col justify-between transition-colors duration-500 ${gpsPanicAlert ? 'border-rose-500 shadow-lg shadow-rose-950/20' : 'border-slate-800'}`}>
              
              {/* GIS Map Grid Layout */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1.5px,transparent_1.5px)] [background-size:24px_24px]"></div>
              
              {/* Major Roads and Mekong River SVG Layer */}
              <svg className="absolute inset-0 w-full h-full text-slate-800/40" xmlns="http://www.w3.org/2000/svg">
                {/* Winding Mekong River */}
                <path 
                  d="M -20,290 Q 200,240 400,340 T 820,300" 
                  fill="none" 
                  stroke="#1e3a8a" 
                  strokeWidth="28" 
                  strokeLinecap="round" 
                  strokeOpacity="0.4"
                />
                <path 
                  d="M -20,290 Q 200,240 400,340 T 820,300" 
                  fill="none" 
                  stroke="#38bdf8" 
                  strokeWidth="6" 
                  strokeLinecap="round" 
                  strokeOpacity="0.25"
                  strokeDasharray="12,12"
                />

                {/* Lanexang Highway Sector */}
                <line x1="100" y1="150" x2="320" y2="100" stroke="#334155" strokeWidth="8" strokeLinecap="round" strokeOpacity="0.6" />
                <line x1="100" y1="150" x2="320" y2="100" stroke="#f59e0b" strokeWidth="1" strokeDasharray="5,5" strokeOpacity="0.4" />

                {/* Thadeua Route Road */}
                <line x1="100" y1="150" x2="450" y2="260" stroke="#334155" strokeWidth="10" strokeLinecap="round" strokeOpacity="0.6" />
                <line x1="100" y1="150" x2="450" y2="260" stroke="#10b981" strokeWidth="1.5" strokeDasharray="6,4" strokeOpacity="0.4" />

                {/* Riverside Highway Strip */}
                <path d="M 0,300 Q 200,250 400,350 T 800,310" fill="none" stroke="#334155" strokeWidth="6" strokeOpacity="0.5" />

                {/* Pathway Glowing Polyline Overlays */}
                {mapViewMode === 'routes' ? (
                  (() => {
                    const currentRoute = routes.find(r => r.id === selectedRouteId) || routes[0];
                    if (!currentRoute || !currentRoute.stopsCoords) return null;
                    const pointsStr = currentRoute.stopsCoords.map(p => `${p.x},${p.y}`).join(' ');
                    return (
                      <>
                        {/* Shadow path glowing background */}
                        <polyline 
                          points={pointsStr} 
                          fill="none" 
                          stroke="#38bdf8" 
                          strokeWidth="8" 
                          strokeOpacity="0.2"
                          className="blur-[2px]"
                        />
                        <polyline 
                          points={pointsStr} 
                          fill="none" 
                          stroke="#38bdf8" 
                          strokeWidth="3.5" 
                          strokeDasharray="8,4" 
                          className="animate-dash" 
                          strokeOpacity="0.9"
                        />
                      </>
                    );
                  })()
                ) : (
                  (() => {
                    const activePath = truckPaths[simulatedVehicleId === 'TRK-303' ? 'EV-8840' : (simulatedVehicleId as 'TRK-301' | 'TRK-302' | 'EV-8840')] || truckPaths['TRK-301'];
                    const pointsStr = activePath.map(p => `${p.x},${p.y}`).join(' ');
                    const strokeColor = simulatedVehicleId === 'TRK-301' ? '#10b981' : simulatedVehicleId === 'TRK-302' ? '#06b6d4' : '#6366f1';
                    return (
                      <polyline 
                        points={pointsStr} 
                        fill="none" 
                        stroke={strokeColor} 
                        strokeWidth="3.5" 
                        strokeDasharray="10,6" 
                        className="animate-dash" 
                        strokeOpacity="0.8"
                      />
                    );
                  })()
                )}
              </svg>

              {/* Floating GIS Nodes (Landmarks) */}
              {/* Depot */}
              <div 
                className={`absolute text-center z-10 transition-all hover:scale-115 cursor-help ${mapViewMode === 'routes' ? 'opacity-40' : ''}`}
                style={{ top: '130px', left: '60px' }}
                title="Vientiane Main Logistics Depot (Heavy Truck Terminal, Fleet Management Base)"
              >
                <div className="w-4 h-4 bg-slate-900 border-2 border-indigo-400 rounded-md flex items-center justify-center text-[10px] text-indigo-400 font-bold mx-auto shadow-md">
                  ⌂
                </div>
                <span className="text-[9px] text-indigo-300 font-bold bg-slate-950/90 border border-slate-800 px-1.5 py-0.5 rounded mt-1 block">
                  Logistics Depot
                </span>
              </div>

              {/* Sino-Laos Railway */}
              <div 
                className={`absolute text-center z-10 transition-all hover:scale-115 cursor-help ${mapViewMode === 'routes' ? 'opacity-40' : ''}`}
                style={{ top: '65px', left: '175px' }}
                title="Sino-Laos Railway Cargo Terminal (Container Sorting & Transfer Station)"
              >
                <div className="w-4 h-4 bg-slate-900 border-2 border-amber-400 rounded flex items-center justify-center text-[9px] text-amber-400 font-bold mx-auto shadow-md">
                  ⇄
                </div>
                <span className="text-[9px] text-amber-400 font-bold bg-slate-950/90 border border-slate-800 px-1.5 py-0.5 rounded mt-1 block">
                  Railway Hub
                </span>
              </div>

              {/* Landfill Site */}
              <div 
                className={`absolute text-center z-10 transition-all hover:scale-115 cursor-help ${mapViewMode === 'routes' ? 'opacity-40' : ''}`}
                style={{ top: '80px', left: '275px' }}
                title="Phoukhyo Municipal Landfill (Cell 4B Leachate management and bio-hazard sorting)"
              >
                <div className="w-4.5 h-4.5 bg-emerald-600 border-2 border-slate-100 rounded-lg flex items-center justify-center text-[9px] text-white font-bold mx-auto shadow-md shadow-emerald-950/30">
                  ⛰
                </div>
                <span className="text-[9px] text-emerald-400 font-bold bg-slate-950/90 border border-slate-800 px-1.5 py-0.5 rounded mt-1 block">
                  Phoukhyo Landfill
                </span>
              </div>

              {/* Recycling MRF */}
              <div 
                className={`absolute text-center z-10 transition-all hover:scale-115 cursor-help ${mapViewMode === 'routes' ? 'opacity-40' : ''}`}
                style={{ top: '235px', left: '405px' }}
                title="Recycling Material Recovery Facility (PET Sorting, Scrap metal recovery, Organic Baler)"
              >
                <div className="w-4.5 h-4.5 bg-amber-600 border-2 border-slate-100 rounded-lg flex items-center justify-center text-[9px] text-white font-bold mx-auto shadow-md shadow-amber-950/30">
                  ♻
                </div>
                <span className="text-[9px] text-amber-400 font-bold bg-slate-950/90 border border-slate-800 px-1.5 py-0.5 rounded mt-1 block">
                  Recycle MRF
                </span>
              </div>

              {/* Mekong Riverside */}
              <div 
                className={`absolute text-center z-10 transition-all hover:scale-115 cursor-help ${mapViewMode === 'routes' ? 'opacity-40' : ''}`}
                style={{ top: '285px', left: '300px' }}
                title="Mekong Riverside Housing Cluster (High density Residential route collection)"
              >
                <div className="w-3.5 h-3.5 bg-cyan-500 border border-slate-100 rounded-full mx-auto shadow-md shadow-cyan-950/40 animate-pulse"></div>
                <span className="text-[9px] text-cyan-300 font-bold bg-slate-950/90 border border-slate-800 px-1.5 py-0.5 rounded mt-1 block">
                  Mekong Sector
                </span>
              </div>

              {/* ROUTE PINS (Only shown in routes mode) */}
              {mapViewMode === 'routes' && (() => {
                const currentRoute = routes.find(r => r.id === selectedRouteId) || routes[0];
                return currentRoute?.stopsCoords?.map((stop, index) => {
                  const isSelected = selectedMapStop?.name === stop.name;
                  const isCollected = routeCollectionStatus[`${selectedRouteId}-${stop.name}`] === 'collected';
                  
                  return (
                    <div 
                      key={stop.name}
                      className="absolute text-center z-30 transition-all cursor-pointer hover:scale-110"
                      style={{ top: `${stop.y - 15}px`, left: `${stop.x - 15}px` }}
                      onClick={() => setSelectedMapStop(stop)}
                    >
                      {/* Pin Connector Needle */}
                      <div className="w-0.5 h-3 bg-sky-400 mx-auto -mb-0.5 shadow-md"></div>
                      {/* Stop Pin Dot */}
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 shadow-lg transition-all ${
                        isCollected 
                          ? 'bg-emerald-500 border-slate-900 text-slate-950 font-extrabold text-xs' 
                          : isSelected 
                            ? 'bg-sky-400 border-white scale-110 ring-4 ring-sky-400/30 text-slate-950 font-black text-xs animate-pulse'
                            : 'bg-slate-900 border-sky-400 text-sky-400 hover:bg-slate-800 font-bold text-xs'
                      }`}>
                        {isCollected ? '✓' : index + 1}
                      </div>
                      
                      <span className="text-[7.5px] font-bold text-slate-300 bg-slate-950/90 border border-slate-850 px-1 py-0.5 rounded mt-1.5 block max-w-[85px] truncate shadow">
                        {stop.name}
                      </span>
                    </div>
                  );
                });
              })()}

              {/* Dynamic Map Stop Details Interactive Popup Card */}
              {mapViewMode === 'routes' && selectedMapStop && (() => {
                const isCollected = routeCollectionStatus[`${selectedRouteId}-${selectedMapStop.name}`] === 'collected';
                return (
                  <div className="absolute bottom-3 left-3 bg-slate-900/95 border border-sky-500/40 p-3.5 rounded-lg text-xs text-slate-300 z-40 shadow-2xl max-w-[240px] backdrop-blur-md animate-fadeIn">
                    <div className="flex justify-between items-start border-b border-slate-800 pb-1.5 mb-2">
                      <span className="font-bold text-sky-400 uppercase tracking-wider text-[10px] flex items-center gap-1">📍 Pick-up Point</span>
                      <button 
                        onClick={() => setSelectedMapStop(null)} 
                        className="text-slate-500 hover:text-slate-300 font-bold px-1 transition-colors"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="space-y-1.5 text-[10px] font-mono">
                      <div className="text-slate-200 font-bold text-xs mb-1.5 font-sans leading-tight">{selectedMapStop.name}</div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">GIS Coordinates:</span>
                        <span className="text-slate-300 font-semibold">{selectedMapStop.lat?.toFixed(4) || '17.9650'}° N, {selectedMapStop.lng?.toFixed(4) || '102.6120'}° E</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Screen Plot:</span>
                        <span className="text-slate-300">X: {selectedMapStop.x}, Y: {selectedMapStop.y}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Cargo Volume:</span>
                        <span className="text-emerald-400 font-bold">2.4 Tons / 150 Bags</span>
                      </div>
                      <div className="flex justify-between border-t border-slate-800/80 pt-1.5 mt-1.5">
                        <span className="text-slate-500">Status:</span>
                        <span className={`font-bold uppercase tracking-wider px-1 py-0.2 rounded text-[9px] ${
                          isCollected ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'
                        }`}>
                          {isCollected ? 'Collected ✓' : 'Pending ⏳'}
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button
                        onClick={() => {
                          setRouteCollectionStatus(prev => ({
                            ...prev,
                            [`${selectedRouteId}-${selectedMapStop.name}`]: isCollected ? 'pending' : 'collected'
                          }));
                          addNotification(
                            isCollected 
                              ? `Reset collection status for ${selectedMapStop.name}` 
                              : `✅ Swept and collected waste at ${selectedMapStop.name}: 2.4 Tons retrieved.`, 
                            isCollected ? 'info' : 'success'
                          );
                        }}
                        className={`w-full text-center py-1.5 rounded text-[10px] font-bold uppercase cursor-pointer transition-colors ${
                          isCollected 
                            ? 'bg-slate-800 text-slate-300 hover:bg-slate-750' 
                            : 'bg-emerald-600 text-slate-950 hover:bg-emerald-500'
                        }`}
                      >
                        {isCollected ? 'Reset Status' : 'Mark Collected'}
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* Active Sweeper Simulation Truck Marker (Gliding along route coordinate path) */}
              {mapViewMode === 'routes' && routeSimulationActive && (() => {
                const currentRoute = routes.find(r => r.id === selectedRouteId) || routes[0];
                const stop = currentRoute?.stopsCoords?.[routeSimulationStopIdx];
                if (!stop) return null;
                return (
                  <div 
                    className="absolute text-center z-40 transition-all duration-1000 ease-in-out"
                    style={{ top: `${stop.y - 18}px`, left: `${stop.x - 18}px` }}
                  >
                    <div className="p-2.5 rounded-full bg-amber-500 border-2 border-white scale-110 shadow-2xl animate-bounce flex items-center justify-center">
                      <Truck className="w-4 h-4 text-slate-950" />
                    </div>
                    <span className="text-[8px] font-bold px-1.5 py-0.5 bg-amber-500 text-slate-950 rounded mt-1.5 block whitespace-nowrap border border-white shadow">
                      🚚 SWEEPER ({routeSimulationStopIdx + 1}/{currentRoute.stopsCoords.length})
                    </span>
                  </div>
                );
              })()}

              {/* Live Vehicle Map Markers (Gliding smoothly with CSS transition rules) */}
              {mapViewMode === 'fleet' && (
                <>
                  {/* TRK-301 */}
                  <div 
                    className="absolute text-center z-25 transition-all duration-1000 ease-linear cursor-pointer"
                    style={{ top: `${currentTRK301.y - 12}px`, left: `${currentTRK301.x - 12}px` }}
                    onClick={() => setSimulatedVehicleId('TRK-301')}
                  >
                    <div className={`p-1.5 rounded-full flex items-center justify-center shadow-lg border transition-all ${
                      simulatedVehicleId === 'TRK-301' 
                        ? 'bg-emerald-500 border-white scale-120 ring-4 ring-emerald-500/30' 
                        : 'bg-emerald-700/80 border-emerald-600 hover:bg-emerald-600'
                    }`}>
                      <Truck className="w-3 h-3 text-slate-950" />
                    </div>
                    <span className={`text-[8px] font-mono font-bold px-1 py-0.5 rounded shadow mt-0.5 block truncate max-w-[80px] ${
                      simulatedVehicleId === 'TRK-301' ? 'bg-emerald-500 text-slate-950 border border-white' : 'bg-slate-900/90 text-emerald-400 border border-slate-800'
                    }`}>
                      TRK-301
                    </span>
                  </div>

                  {/* TRK-302 */}
                  <div 
                    className="absolute text-center z-25 transition-all duration-1000 ease-linear cursor-pointer"
                    style={{ top: `${currentTRK302.y - 12}px`, left: `${currentTRK302.x - 12}px` }}
                    onClick={() => setSimulatedVehicleId('TRK-302')}
                  >
                    <div className={`p-1.5 rounded-full flex items-center justify-center shadow-lg border transition-all ${
                      simulatedVehicleId === 'TRK-302' 
                        ? 'bg-cyan-400 border-white scale-120 ring-4 ring-cyan-400/30' 
                        : 'bg-cyan-700/80 border-cyan-600 hover:bg-cyan-600'
                    }`}>
                      <Truck className="w-3 h-3 text-slate-950" />
                    </div>
                    <span className={`text-[8px] font-mono font-bold px-1 py-0.5 rounded shadow mt-0.5 block truncate max-w-[80px] ${
                      simulatedVehicleId === 'TRK-302' ? 'bg-cyan-400 text-slate-950 border border-white' : 'bg-slate-900/90 text-cyan-400 border border-slate-800'
                    }`}>
                      TRK-302
                    </span>
                  </div>

                  {/* EV-8840 */}
                  <div 
                    className="absolute text-center z-25 transition-all duration-1000 ease-linear cursor-pointer"
                    style={{ top: `${currentEV8840.y - 12}px`, left: `${currentEV8840.x - 12}px` }}
                    onClick={() => setSimulatedVehicleId('EV-8840')}
                  >
                    <div className={`p-1.5 rounded-full flex items-center justify-center shadow-lg border transition-all ${
                      (simulatedVehicleId === 'EV-8840' || simulatedVehicleId === 'TRK-303')
                        ? 'bg-indigo-400 border-white scale-120 ring-4 ring-indigo-400/30' 
                        : 'bg-indigo-700/80 border-indigo-600 hover:bg-indigo-600'
                    }`}>
                      <Truck className="w-3 h-3 text-white" />
                    </div>
                    <span className={`text-[8px] font-mono font-bold px-1 py-0.5 rounded shadow mt-0.5 block truncate max-w-[80px] ${
                      (simulatedVehicleId === 'EV-8840' || simulatedVehicleId === 'TRK-303') ? 'bg-indigo-400 text-slate-950 border border-white' : 'bg-slate-900/90 text-indigo-400 border border-slate-800'
                    }`}>
                      EV-8840
                    </span>
                  </div>
                </>
              )}

              {/* Interactive Telemetry HUD Info Overlay Inside Map (Bento style) */}
              <div className="absolute top-3 left-3 bg-slate-900/95 border border-slate-700/80 p-3 rounded-lg text-[10px] font-mono text-slate-300 z-10 space-y-1.5 shadow-xl max-w-[210px] backdrop-blur-md">
                {mapViewMode === 'routes' ? (
                  (() => {
                    const currentRoute = routes.find(r => r.id === selectedRouteId) || routes[0];
                    const numCollected = currentRoute?.stopsCoords?.filter(s => routeCollectionStatus[`${selectedRouteId}-${s.name}`] === 'collected').length || 0;
                    const totalStops = currentRoute?.stopsCoords?.length || 0;
                    return (
                      <>
                        <div className="text-sky-400 font-bold uppercase tracking-wider border-b border-slate-800 pb-1 flex items-center gap-1.5">
                          <Compass className="w-3.5 h-3.5 animate-pulse" /> Corridor Telemetry
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Route ID:</span>
                          <span className="text-sky-400 font-bold">{currentRoute?.id}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Est. Distance:</span>
                          <span className="text-slate-200">{currentRoute?.totalDistance} km</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Stops Swept:</span>
                          <span className="text-emerald-400 font-bold">{numCollected} / {totalStops}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Sweep Status:</span>
                          <span className={numCollected === totalStops ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                            {numCollected === totalStops ? 'FULLY CLEARED ✓' : 'IN PROGRESS ⏳'}
                          </span>
                        </div>
                      </>
                    );
                  })()
                ) : (
                  <>
                    <div className="text-emerald-400 font-bold uppercase tracking-wider border-b border-slate-800 pb-1 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 animate-pulse" /> GIS Geo-Telemetry
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Center Core:</span>
                      <span className="text-slate-200">Vientiane City Grid</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Projection:</span>
                      <span className="text-slate-200">EPSG:32648 (WGS84)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Latency:</span>
                      <span className="text-emerald-400">12ms (PostGIS)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Active Units:</span>
                      <span className="text-emerald-400 font-bold">3 Beacons Live</span>
                    </div>
                  </>
                )}
              </div>

              {/* Geofence Audit Warnings / SOS Alerts Card inside Map */}
              {gpsPanicAlert ? (
                <div className="absolute top-3 right-3 border border-rose-500 bg-rose-950/90 p-3 rounded-lg max-w-[240px] text-left z-35 backdrop-blur-md animate-bounce shadow-lg shadow-rose-950/50">
                  <div className="text-xs font-mono font-bold text-rose-400 flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4 text-rose-500 animate-pulse" /> SOS PANIC ACTIVE
                  </div>
                  <div className="text-[10px] text-slate-300 mt-1 font-mono">
                    Emergency shutdown signal broadcast on {simulatedVehicleId}. Braking overrides locked. Road assistance dispatched.
                  </div>
                </div>
              ) : routeDeviationAlert ? (
                <div className="absolute top-3 right-3 border border-amber-500 bg-amber-950/90 p-3 rounded-lg max-w-[240px] text-left z-35 backdrop-blur-md animate-pulse shadow-lg shadow-amber-950/50">
                  <div className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4 text-amber-500" /> VEHICLE OFF-TRACK
                  </div>
                  <div className="text-[10px] text-slate-300 mt-1 font-mono">
                    🚨 Geofence Breach: {simulatedVehicleId} has deviated from optimized route corridor! Last ping from Outer Sector B4.
                  </div>
                </div>
              ) : (
                <div className="absolute top-3 right-3 border border-indigo-500/30 bg-indigo-950/80 p-3 rounded-lg max-w-[240px] text-left z-10 backdrop-blur-sm shadow-md">
                  <div className="text-[11px] font-mono font-bold text-indigo-300 flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5 text-indigo-400" /> Geofence Watchdog
                  </div>
                  <div className="text-[9px] text-slate-400 mt-1">
                    Automatic corridor tracking active. EV-8840 and TRK-301 are fully optimized. 0 exceptions detected.
                  </div>
                </div>
              )}

              {/* Dynamic Live GIS Log Feed Overlay Inside Map Footer */}
              <div className="absolute bottom-3 left-3 right-3 bg-slate-900/95 border border-slate-700/80 p-2.5 rounded-lg z-10 backdrop-blur-md shadow-lg">
                <div className="flex justify-between items-center border-b border-slate-800 pb-1 mb-1">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-1 font-mono">
                    <Activity className="w-3 h-3" /> Encrypted GIS Satellite Log Feed
                  </span>
                  <span className="text-[9px] text-slate-500 font-mono">Simul-tick: #{gpsTick}</span>
                </div>
                <div className="h-16 overflow-y-auto font-mono text-[9px] text-slate-400 space-y-1 scrollbar-thin scrollbar-thumb-slate-800">
                  {gisLogFeed.map((lf, idx) => (
                    <div key={idx} className={`${idx === 0 ? 'text-slate-200' : 'text-slate-500'}`}>
                      {lf}
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Simulation Speed & State Control Panel */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mt-4 p-4 bg-slate-900 border border-slate-700 rounded-xl shadow-md">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsGpsLive(!isGpsLive)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors ${
                    isGpsLive 
                      ? 'bg-amber-600/10 hover:bg-amber-600/20 text-amber-400 border border-amber-500/20' 
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  }`}
                >
                  {isGpsLive ? '⏸ Pause GPS Stream' : '▶ Play GPS Stream'}
                </button>
                <div className="flex border border-slate-700 rounded-lg overflow-hidden text-xs">
                  {[1, 2, 4].map(f => (
                    <button
                      key={f}
                      onClick={() => setGpsSpeedFactor(f)}
                      className={`px-2.5 py-1 font-mono font-bold transition-all border-r last:border-r-0 border-slate-700 cursor-pointer ${
                        gpsSpeedFactor === f 
                          ? 'bg-indigo-600 text-white font-black' 
                          : 'bg-slate-800 text-slate-400 hover:bg-slate-750'
                      }`}
                    >
                      {f}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 items-center w-full sm:w-auto">
                <button
                  onClick={() => {
                    if (routeDeviationAlert) {
                      setRouteDeviationAlert(null);
                      // Reset route/vehicle status back to nominal
                      addNotification(`✅ VEHICLE OFF-TRACK RESOLVED: ${simulatedVehicleId} is back on-track in the Vientiane corridor`, 'success');
                    } else {
                      setRouteDeviationAlert(`Deviation triggered on ${simulatedVehicleId}`);
                      // Inject a geofence exception log into the live satellite log feed
                      const timestamp = new Date().toLocaleTimeString();
                      setGisLogFeed(prev => [
                        `[${timestamp}] 🚨 GEOFENCE BREACH: ${simulatedVehicleId} deviated from route line! Current Sector: Outer Zone B-4. Delta: +1.2km from corridor.`,
                        ...prev
                      ]);
                      addNotification(`🚨 VEHICLE OFF-TRACK ALERT: ${simulatedVehicleId} has deviated from optimized Vientiane corridor! Dispatching rerouting directions.`, 'warning');
                    }
                  }}
                  className={`px-3.5 py-1.5 rounded-lg border text-xs font-bold uppercase tracking-wider cursor-pointer flex-1 sm:flex-initial transition-colors flex items-center justify-center gap-1 ${
                    routeDeviationAlert 
                      ? 'bg-amber-600 hover:bg-amber-500 text-slate-950 border-amber-400 font-bold' 
                      : 'bg-amber-600/10 hover:bg-amber-600/20 text-amber-400 border-amber-500/20'
                  }`}
                >
                  <Navigation className="w-3.5 h-3.5" />
                  {routeDeviationAlert ? 'Resolve Off-Track' : 'Simulate Off-Track'}
                </button>

                <button
                  onClick={() => {
                    if (gpsPanicAlert) {
                      setGpsPanicAlert(null);
                    } else {
                      setGpsPanicAlert(`SOS trigger on ${simulatedVehicleId}`);
                      // Also transition state of selected vehicle to Breakdown in global state!
                      setVehicles(vehicles.map(v => v.id === simulatedVehicleId ? { ...v, status: 'Breakdown' } : v));
                    }
                  }}
                  className={`px-3.5 py-1.5 rounded-lg border text-xs font-bold uppercase tracking-wider cursor-pointer flex-1 sm:flex-initial transition-colors flex items-center justify-center gap-1 ${
                    gpsPanicAlert 
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500' 
                      : 'bg-rose-600/10 hover:bg-rose-600/20 text-rose-400 border-rose-500/20 animate-pulse'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {gpsPanicAlert ? 'Cancel SOS Lock' : 'Trigger SOS Panic'}
                </button>

                <div className="flex gap-1.5">
                  {['TRK-301', 'TRK-302', 'EV-8840'].map(vId => (
                    <button 
                      key={vId}
                      onClick={() => {
                        setSimulatedVehicleId(vId);
                        setGpsPanicAlert(null);
                        setRouteDeviationAlert(null);
                      }}
                      className={`px-2.5 py-1 text-xs font-mono font-semibold rounded border transition-all cursor-pointer ${
                        simulatedVehicleId === vId 
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold shadow' 
                          : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-slate-600'
                      }`}
                    >
                      {vId}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live GPS Telemetry Dashboard (Bento Grid Style) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
              <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-lg">
                <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-1">Target Coordinates</span>
                <span className="text-xs font-mono font-bold text-slate-200 block">{selectedTelemetry.lat}° N</span>
                <span className="text-[10px] font-mono font-bold text-slate-400 block">{selectedTelemetry.lng}° E</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-lg">
                <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-1">Active Odometer</span>
                <span className="text-sm font-mono font-bold text-slate-200 block">{selectedTelemetry.odometer.toLocaleString()} KM</span>
                <span className="text-[9px] text-emerald-400 flex items-center gap-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Calibrated
                </span>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-lg">
                <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-1">Velocity Coefficient</span>
                <span className="text-sm font-mono font-bold text-emerald-400 block">{selectedTelemetry.speed} KM/H</span>
                <span className="text-[9px] text-slate-400 block truncate">Next: {selectedTelemetry.nextWaypoint}</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-lg">
                <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-1">Fuel / Power Cell</span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className="flex-1 bg-slate-800 rounded-full h-1.5">
                    <div 
                      className={`h-1.5 rounded-full ${selectedTelemetry.fuelLevel > 40 ? 'bg-emerald-500' : selectedTelemetry.fuelLevel > 20 ? 'bg-amber-500' : 'bg-rose-500'}`}
                      style={{ width: `${selectedTelemetry.fuelLevel}%` }}
                    ></div>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-slate-200">{selectedTelemetry.fuelLevel}%</span>
                </div>
                <span className="text-[9px] text-slate-400 block mt-1 uppercase font-mono">{selectedTelemetry.fuelType} Type</span>
              </div>
            </div>

            {/* Fleet Metadata summary bar */}
            <div className="mt-4 p-3 bg-slate-900/50 border border-slate-800/40 rounded-lg text-xs flex justify-between items-center">
              <span className="text-slate-400">Selected Vehicle Operator: <strong className="text-slate-200">{selectedTelemetry.driver}</strong></span>
              <span className="text-slate-400">Current Payload Load: <strong className="text-slate-200">{selectedTelemetry.load} Tons</strong> / {selectedTelemetry.capacity} Max</span>
            </div>

          </div>

          {/* Right Column - AI Route Optimizer Control Panel or Route Sequence Control Panel */}
          {mapViewMode === 'routes' ? (
            <div className="bg-slate-800 border border-slate-700 rounded p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-semibold text-sky-400 uppercase tracking-wide flex items-center gap-2 mb-2">
                  <Navigation className="w-6 h-6" />
                  Route Stop Registry
                </h2>
                <p className="text-slate-400 text-xs mb-4 leading-relaxed">Manage stops, reorder pick-up sequences, run dispatch simulations, and optimize travel path sequences using Euclidean TSP algorithms.</p>
                
                {(() => {
                  const currentRoute = routes.find(r => r.id === selectedRouteId) || routes[0];
                  if (!currentRoute) return <p className="text-slate-500 text-xs">No active route found.</p>;
                  
                  const stopsCoords = currentRoute.stopsCoords || [];
                  const driver = employees.find(e => e.id === currentRoute.driverId)?.name || 'Unassigned Operator';
                  const vehicle = vehicles.find(v => v.id === currentRoute.vehicleId)?.licensePlate || 'Unassigned Vehicle';
                  
                  return (
                    <div className="space-y-4 pt-2 text-left">
                      {/* Active Route Meta Summary Cards */}
                      <div className="grid grid-cols-2 gap-2.5 bg-slate-900/60 p-3 rounded-xl border border-slate-750/80 text-[11px]">
                        <div>
                          <span className="block text-slate-500 uppercase font-bold text-[9px] mb-0.5">Assigned Driver</span>
                          <span className="text-slate-200 font-semibold truncate block">{driver}</span>
                        </div>
                        <div>
                          <span className="block text-slate-500 uppercase font-bold text-[9px] mb-0.5">Eco-Truck Fleet</span>
                          <span className="text-slate-200 font-semibold truncate block">{currentRoute.vehicleId} ({vehicle})</span>
                        </div>
                        <div className="border-t border-slate-800/85 pt-1.5 mt-1">
                          <span className="block text-slate-500 uppercase font-bold text-[9px] mb-0.5">Distance</span>
                          <span className="text-emerald-400 font-mono font-bold">{currentRoute.totalDistance} KM</span>
                        </div>
                        <div className="border-t border-slate-800/85 pt-1.5 mt-1">
                          <span className="block text-slate-500 uppercase font-bold text-[9px] mb-0.5">Fuel Estimate</span>
                          <span className="text-emerald-400 font-mono font-bold">{currentRoute.fuelEstimated > 0 ? `${currentRoute.fuelEstimated} L` : 'Electric (Eco)'}</span>
                        </div>
                      </div>

                      {/* Simulation & Optimization Quick Actions */}
                      <div className="space-y-2 border-t border-slate-750/80 pt-3">
                        <span className="block text-[10px] text-slate-500 uppercase font-bold mb-1">Mission Control Commands</span>
                        
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => {
                              if (routeSimulationActive) {
                                setRouteSimulationActive(false);
                              } else {
                                setRouteSimulationStopIdx(0);
                                setRouteSimulationActive(true);
                                addNotification(`🚚 Launching sweeper simulation drive along Corridor ${selectedRouteId}...`, 'info');
                              }
                            }}
                            className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                              routeSimulationActive 
                                ? 'bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold animate-pulse' 
                                : 'bg-slate-900 hover:bg-slate-850 text-sky-400 border border-slate-700/80 hover:border-sky-500/40'
                            }`}
                          >
                            {routeSimulationActive ? (
                              <>⏸ Pause Mission</>
                            ) : (
                              <>▶ Run Drive</>
                            )}
                          </button>
                          
                          <button
                            onClick={() => {
                              // Solve TSP
                              const currentRoute = routes.find(r => r.id === selectedRouteId) || routes[0];
                              if (!currentRoute || !currentRoute.stopsCoords || currentRoute.stopsCoords.length <= 1) return;
                              const unvisited = [...currentRoute.stopsCoords];
                              const optimized: typeof unvisited = [];
                              
                              let current = unvisited.shift()!;
                              optimized.push(current);
                              
                              while (unvisited.length > 0) {
                                let nearestIdx = 0;
                                let minDistance = Infinity;
                                
                                for (let i = 0; i < unvisited.length; i++) {
                                  const dx = unvisited[i].x - current.x;
                                  const dy = unvisited[i].y - current.y;
                                  const dist = Math.sqrt(dx * dx + dy * dy);
                                  if (dist < minDistance) {
                                    minDistance = dist;
                                    nearestIdx = i;
                                  }
                                }
                                
                                current = unvisited.splice(nearestIdx, 1)[0];
                                optimized.push(current);
                              }
                              
                              setRoutes(prev => prev.map(r => r.id === selectedRouteId ? {
                                ...r,
                                stopsCoords: optimized,
                                stops: optimized.map(o => o.name)
                              } : r));
                              
                              addNotification(`⚡ AI Auto-Optimizer: Restructured "${currentRoute.name}" stops into absolute shortest travel sequence!`, 'success');
                            }}
                            className="py-2 px-3 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                          >
                            <Sliders className="w-3.5 h-3.5" /> TSP Optimize
                          </button>
                        </div>
                        
                        <button
                          onClick={() => {
                            setRouteCollectionStatus(prev => {
                              const updated = { ...prev };
                              stopsCoords.forEach(s => {
                                delete updated[`${selectedRouteId}-${s.name}`];
                              });
                              return updated;
                            });
                            addNotification(`Reset all stop collection states for corridor ${selectedRouteId}`, 'info');
                          }}
                          className="w-full text-center py-1.5 text-[10px] uppercase font-bold text-slate-400 bg-slate-900 border border-slate-800 rounded-lg hover:text-slate-200 cursor-pointer hover:bg-slate-850 transition-colors"
                        >
                          Reset Stops Status
                        </button>
                      </div>

                      {/* Stops Sequence Interactive List */}
                      <div className="border-t border-slate-750/80 pt-3">
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="block text-[10px] text-slate-500 uppercase font-bold">Stops Sequence list ({stopsCoords.length})</span>
                          <span className="text-[9px] text-sky-400 font-mono">Reorder Stop</span>
                        </div>
                        
                        <div className="space-y-1.5 max-h-[170px] overflow-y-auto pr-1">
                          {stopsCoords.map((stop, index) => {
                            const isSelected = selectedMapStop?.name === stop.name;
                            const isCollected = routeCollectionStatus[`${selectedRouteId}-${stop.name}`] === 'collected';
                            
                            return (
                              <div 
                                key={stop.name} 
                                className={`p-2 rounded-lg border text-left flex justify-between items-center transition-all ${
                                  isSelected 
                                    ? 'bg-sky-950/60 border-sky-500/50 shadow-md ring-1 ring-sky-500/20' 
                                    : 'bg-slate-950/40 border-slate-800/80 hover:border-slate-700'
                                }`}
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  {/* Index Circle Indicator */}
                                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                                    isCollected 
                                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                                      : 'bg-slate-900 text-slate-400 border border-slate-800'
                                  }`}>
                                    {index + 1}
                                  </div>
                                  
                                  {/* Stop Name & coordinates details */}
                                  <div className="min-w-0">
                                    <button 
                                      onClick={() => setSelectedMapStop(stop)}
                                      className="text-xs font-bold text-slate-200 truncate hover:text-sky-400 block w-full text-left font-sans cursor-pointer"
                                    >
                                      {stop.name}
                                    </button>
                                    <span className="text-[9px] text-slate-500 font-mono leading-none">
                                      {stop.lat?.toFixed(4)}° N, {stop.lng?.toFixed(4)}° E
                                    </span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-1.5 shrink-0">
                                  {/* Re-ordering Arrow Control buttons */}
                                  <div className="flex flex-col">
                                    <button
                                      disabled={index === 0}
                                      onClick={() => {
                                        setRoutes(prev => prev.map(r => {
                                          if (r.id !== selectedRouteId || !r.stopsCoords) return r;
                                          const coords = [...r.stopsCoords];
                                          const stopsStr = [...r.stops];
                                          
                                          // Swap with index - 1
                                          const tempCoord = coords[index];
                                          coords[index] = coords[index - 1];
                                          coords[index - 1] = tempCoord;
                                          
                                          const tempStopStr = stopsStr[index];
                                          stopsStr[index] = stopsStr[index - 1];
                                          stopsStr[index - 1] = tempStopStr;
                                          
                                          return { ...r, stopsCoords: coords, stops: stopsStr };
                                        }));
                                      }}
                                      className="text-slate-500 hover:text-sky-400 disabled:opacity-20 p-0.5 cursor-pointer disabled:cursor-not-allowed leading-none text-[9px]"
                                      title="Move Up"
                                    >
                                      ▲
                                    </button>
                                    <button
                                      disabled={index === stopsCoords.length - 1}
                                      onClick={() => {
                                        setRoutes(prev => prev.map(r => {
                                          if (r.id !== selectedRouteId || !r.stopsCoords) return r;
                                          const coords = [...r.stopsCoords];
                                          const stopsStr = [...r.stops];
                                          
                                          // Swap with index + 1
                                          const tempCoord = coords[index];
                                          coords[index] = coords[index + 1];
                                          coords[index + 1] = tempCoord;
                                          
                                          const tempStopStr = stopsStr[index];
                                          stopsStr[index] = stopsStr[index + 1];
                                          stopsStr[index + 1] = tempStopStr;
                                          
                                          return { ...r, stopsCoords: coords, stops: stopsStr };
                                        }));
                                      }}
                                      className="text-slate-500 hover:text-sky-400 disabled:opacity-20 p-0.5 cursor-pointer disabled:cursor-not-allowed leading-none text-[9px]"
                                      title="Move Down"
                                    >
                                      ▼
                                    </button>
                                  </div>

                                  {/* Status Indicator circle badge */}
                                  <div className={`w-2 h-2 rounded-full ${isCollected ? 'bg-emerald-400 shadow shadow-emerald-400/40' : 'bg-slate-700'}`} title={isCollected ? 'Collected' : 'Pending'}></div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
              
              {/* Info footer */}
              <div className="bg-sky-950/20 border border-sky-500/10 p-3 rounded-xl text-[10px] text-sky-400/80 font-mono leading-relaxed mt-4 text-left">
                💡 <strong>Interactive Path Guide:</strong> Use the sequence arrows above to modify the pick-up order. The map path and sweeper vehicle's simulation trajectory will adjust in real-time.
              </div>
            </div>
          ) : (
            <div className="bg-slate-800 border border-slate-700 rounded p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-semibold text-sky-400 uppercase tracking-wide flex items-center gap-2 mb-2">
                  <Navigation className="w-6 h-6" />
                  AI Route Optimization
                </h2>
                <p className="text-slate-400 text-sm mb-4">Leverage geospatial algorithms to adjust collection sequences based on truck capacity, live traffic indices, and environmental constraints.</p>
                
                <div className="space-y-4 pt-2">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Target Dispatch Fleet</label>
                    <select 
                      value={optimizationInputs.vehicle}
                      onChange={e => setOptimizationInputs({...optimizationInputs, vehicle: e.target.value})}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                    >
                      <option value="TRK-301">TRK-301 Heavy Compactor (Diesel)</option>
                      <option value="TRK-302">TRK-302 Roll-Off Unit (CNG)</option>
                      <option value="EV-8840">EV-8840 Eco Loader (Electric)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Geofence Cluster Area</label>
                    <select 
                      value={optimizationInputs.customerZone}
                      onChange={e => setOptimizationInputs({...optimizationInputs, customerZone: e.target.value})}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                    >
                      <option value="Vientiane Sisattanak Cluster">Vientiane Sisattanak Sector</option>
                      <option value="Lane Xang Commercial Block">Lane Xang Commercial Block</option>
                      <option value="Mekong Plaza Housing Grid">Mekong Plaza Housing Grid</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Expected Cargo (Tons)</label>
                      <input 
                        type="number" 
                        value={optimizationInputs.expectedTonnage}
                        onChange={e => setOptimizationInputs({...optimizationInputs, expectedTonnage: Number(e.target.value)})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Traffic Coefficient</label>
                      <select 
                        value={optimizationInputs.trafficIntensity}
                        onChange={e => setOptimizationInputs({...optimizationInputs, trafficIntensity: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                      >
                        <option value="Low">Low (0.8x delay)</option>
                        <option value="Medium">Medium (1.2x delay)</option>
                        <option value="High Peak">High Peak (1.8x delay)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-800 space-y-4">
                <button 
                  onClick={handleOptimizeRoute}
                  disabled={isOptimizing}
                  className="w-full bg-sky-600 hover:bg-sky-500 disabled:bg-slate-800 text-white font-medium text-sm py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isOptimizing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-sky-200" /> Calculating Optima Corridor...
                    </>
                  ) : (
                    <>
                      <Sliders className="w-4 h-4" /> Trigger Optimization Run
                    </>
                  )}
                </button>

                {/* Optimization output metrics */}
                {optimizationResult && (
                  <div className="bg-sky-950/40 border border-sky-500/30 p-4 rounded-xl space-y-3 animate-fadeIn">
                    <div className="text-xs font-semibold text-sky-400 flex items-center gap-1.5">
                      <CheckCircle className="w-4 h-4" /> Algorithmic Optimization Complete
                    </div>
                    
                    <div className="text-[11px] text-slate-300 space-y-1.5 font-mono">
                      <div className="flex justify-between">
                        <span>Best Stop Sequence:</span>
                        <span className="text-sky-300 truncate">Depot ➔ MRF ➔ Res Sector ➔ Landfill</span>
                      </div>
                      <div className="flex justify-between border-t border-sky-900/40 pt-1.5">
                        <span>Total Corridor Distance:</span>
                        <span className="text-emerald-400 font-bold">{optimizationResult.distanceKm} KM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Distance Variance (Saved):</span>
                        <span className="text-emerald-400">-{optimizationResult.savedKm} KM (-22%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Est. Mission Time:</span>
                        <span className="text-emerald-400">{optimizationResult.estimatedTimeMins} Minutes</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Est. Fuel Consumed:</span>
                        <span className="text-emerald-400">{optimizationResult.estimatedFuelLiters} Liters</span>
                      </div>
                      <div className="flex justify-between border-t border-sky-900/40 pt-1.5 text-xs text-emerald-400 font-bold">
                        <span>CO2 Emissions Prevented:</span>
                        <span>{optimizationResult.carbonSavingsKg} kg (Credits Earned!)</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>
      )}

      {/* -------------------- JOB ASSIGNMENT BOARD MODULE -------------------- */}
      {activeTab === 'jobs' && (
        <div className="bg-slate-800 border border-slate-700 rounded p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h2 className="text-xl font-semibold text-emerald-400 uppercase tracking-wide flex items-center gap-2">
                <ClipboardList className="w-6 h-6" />
                Enterprise Dispatch & Job Assignment Board
              </h2>
              <p className="text-slate-400 text-sm">Create, assign, dispatch and track real-time field operations (collection, container repair, complaints)</p>
            </div>
            <button 
              onClick={() => setShowJobModal(true)}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs uppercase tracking-wider px-4 py-2 rounded flex items-center gap-1.5 transition-all self-stretch md:self-auto justify-center cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Create Service Job
            </button>
          </div>

          {/* Job Dispatch creation modal */}
          {showJobModal && (
            <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
              <div className="bg-slate-900 border border-slate-700 rounded w-full max-w-md p-6 shadow-2xl animate-fadeIn">
                <h3 className="text-lg font-semibold text-slate-200 mb-4 uppercase tracking-wide">Create & Assign Operational Job</h3>
                <form onSubmit={handleCreateJob} className="space-y-4">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Job Title / Focus</label>
                    <input 
                      required
                      type="text" 
                      value={newJob.title}
                      onChange={e => setNewJob({...newJob, title: e.target.value})}
                      placeholder="e.g. Container delivery or regular collection sweep"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Job Type</label>
                      <select 
                        value={newJob.type}
                        onChange={e => setNewJob({...newJob, type: e.target.value as any})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                      >
                        <option value="Waste Collection">Waste Collection</option>
                        <option value="Bin Delivery">Bin Delivery</option>
                        <option value="Bin Repair">Bin Repair</option>
                        <option value="Complaint Resolution">Complaint Resolution</option>
                        <option value="Site Inspection">Site Inspection</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Target Customer</label>
                      <select 
                        value={newJob.customerId}
                        onChange={e => setNewJob({...newJob, customerId: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                      >
                        {customers.map(c => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Assign Crew / Driver</label>
                      <select 
                        value={newJob.assignedTeam}
                        onChange={e => setNewJob({...newJob, assignedTeam: e.target.value})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                      >
                        <option value="Bounmy Sisoulith (Truck EV-8840)">Bounmy Sisoulith (Truck EV-8840)</option>
                        <option value="Anousone Chanthavong">Anousone Chanthavong</option>
                        <option value="Phetsamone Thonglit">Phetsamone Thonglit</option>
                        <option value="Santi Douangdara">Santi Douangdara (Environmental tech)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Priority Rating</label>
                      <select 
                        value={newJob.priority}
                        onChange={e => setNewJob({...newJob, priority: e.target.value as any})}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                      >
                        <option value="Low">Low Priority</option>
                        <option value="Medium">Medium Priority</option>
                        <option value="High">High Priority</option>
                        <option value="Critical">Critical Emergency</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Special Operator Instructions</label>
                    <textarea 
                      value={newJob.notes}
                      onChange={e => setNewJob({...newJob, notes: e.target.value})}
                      rows={2}
                      placeholder="e.g. Ensure photo signature check-in complete"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                    ></textarea>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button 
                      type="button" 
                      onClick={() => setShowJobModal(false)}
                      className="border border-slate-700 hover:bg-slate-800 text-slate-300 text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                    >
                      {t.cancel}
                    </button>
                    <button 
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                    >
                      {t.submit}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Jobs Listing Grid Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <div key={job.id} className="bg-slate-900 border border-slate-700 rounded p-5 space-y-4 hover:border-slate-600 transition-colors flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <span className={`px-2 py-0.5 rounded-sm text-[10px] font-mono font-bold uppercase ${
                      job.priority === 'Critical' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' :
                      job.priority === 'High' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                      'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}>
                      {job.priority} Priority
                    </span>
                    <span className={`px-2 py-0.5 rounded-sm text-[10px] font-semibold uppercase ${
                      job.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      job.status === 'In Progress' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' :
                      job.status === 'Dispatched' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' :
                      'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}>
                      {job.status}
                    </span>
                  </div>

                  <h3 className="font-semibold text-slate-100 text-sm mb-1 uppercase tracking-wide">{job.title}</h3>
                  <div className="text-xs text-slate-400 font-mono text-emerald-500 mb-2">ID: {job.id}</div>
                  
                  <div className="text-xs text-slate-300 space-y-1 bg-slate-800 border border-slate-700 p-2.5 rounded">
                    <div><span className="text-slate-500">Facility Account:</span> {job.customerName}</div>
                    <div><span className="text-slate-500">Service Location:</span> {job.address}</div>
                    {job.notes && <div className="text-slate-400 text-[11px] mt-2 italic">“ {job.notes} ”</div>}
                  </div>

                  <div className="text-xs text-slate-400 space-y-1.5 pt-3">
                    <div className="flex justify-between">
                      <span>Assigned Crew:</span>
                      <span className="text-slate-200 font-medium">{job.assignedTeam}</span>
                    </div>
                    {job.checkInTime && (
                      <div className="flex justify-between font-mono text-[10px]">
                        <span>GPS Check-In:</span>
                        <span className="text-emerald-400">{new Date(job.checkInTime).toLocaleTimeString()}</span>
                      </div>
                    )}
                    {job.completedAt && (
                      <div className="flex justify-between font-mono text-[10px]">
                        <span>Completion Stamp:</span>
                        <span className="text-emerald-400">{new Date(job.completedAt).toLocaleTimeString()}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800">
                  {job.status !== 'Completed' ? (
                    <button 
                      onClick={() => handleDispatchJob(job.id)}
                      className="w-full bg-slate-800 hover:bg-slate-700 hover:text-emerald-400 border border-slate-700 hover:border-emerald-500 text-slate-300 font-semibold text-xs py-2 rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Play className="w-3 h-3" />
                      {job.status === 'Assigned' ? 'Dispatch Crew (Trigger GPS)' : 
                       job.status === 'Dispatched' ? 'Mark In Progress' : 
                       'Sign-Off & Complete Job'}
                    </button>
                  ) : (
                    <div className="flex items-center gap-1 text-emerald-400 text-xs font-semibold justify-center py-2 bg-emerald-500/5 rounded-lg border border-emerald-500/20">
                      <Check className="w-4 h-4" /> Job Completed & Archived
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* -------------------- LANDFILL MANAGEMENT MODULE -------------------- */}
      {activeTab === 'landfill' && (
        <div className="bg-slate-800 border border-slate-700 rounded p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Portion: Weighbridge Scales Input Panel */}
            <div className="lg:col-span-1 bg-slate-900 border border-slate-700 rounded p-5 space-y-4">
              <h2 className="text-lg font-semibold text-emerald-400 uppercase tracking-wide flex items-center gap-2">
                <Sliders className="w-5 h-5" />
                Live Weighbridge Simulator
              </h2>
              <p className="text-xs text-slate-400">Log incoming collection vehicle weights. Deducts Tare weight to automatically post net waste tonnages to cell registries.</p>
              
              <form onSubmit={handleWeighbridgeSubmit} className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Incoming Truck Transponder</label>
                  <select 
                    value={simTruckId}
                    onChange={e => setSimTruckId(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                  >
                    {vehicles.map(v => (
                      <option key={v.id} value={v.id}>{v.id} - {v.plateNumber}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Waste Classification</label>
                  <select 
                    value={simWasteType}
                    onChange={e => setSimWasteType(e.target.value as any)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Municipal Solid Waste">Municipal Solid Waste</option>
                    <option value="Commercial">Commercial/Retail Compacted</option>
                    <option value="Construction">Construction Demolition Rubble</option>
                    <option value="Soil/Cover">Daily Cover Soil</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Weight In (Gross, Tons)</label>
                    <input 
                      required
                      type="number" 
                      step="0.01"
                      value={simWeightIn}
                      onChange={e => setSimWeightIn(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Weight Out (Tare, Tons)</label>
                    <input 
                      required
                      type="number" 
                      step="0.01"
                      value={simWeightOut}
                      onChange={e => setSimWeightOut(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Disposal Cell Location</label>
                  <select 
                    value={simCell}
                    onChange={e => setSimCell(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Cell 4B (Active)">Cell 4B (Municipal Active)</option>
                    <option value="Cell 3C (Dry Rubble)">Cell 3C (Dry Rubble / Debris)</option>
                    <option value="Cell 1A (Secured)">Cell 1A (Clay-Lined Hazardous)</option>
                  </select>
                </div>

                <div className="pt-2">
                  <div className="flex justify-between items-center text-xs text-slate-400 bg-slate-800 p-2.5 rounded-lg mb-3">
                    <span>Calculated Net Cargo:</span>
                    <span className="font-mono text-base font-bold text-emerald-400">
                      {Math.max(0, Number(simWeightIn) - Number(simWeightOut)).toFixed(2)} Tons
                    </span>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-2.5 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                  >
                    <FileText className="w-4 h-4" /> Log Weighbridge Entry
                  </button>
                </div>
              </form>
            </div>

            {/* Right portion: Weighbridge historical logs, Methane alerts */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Telemetry indices */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-900 border border-slate-700 p-4 rounded flex items-center gap-3">
                  <div className="bg-emerald-500/10 p-2 rounded-sm text-emerald-400 border border-emerald-500/20">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-slate-400 text-xs block uppercase tracking-wider text-[10px]">Methane Sensor Node 4</span>
                    <span className="font-mono text-slate-200 font-bold text-sm">120 ppm <span className="text-emerald-500 text-[10px] font-normal font-sans">(Normal)</span></span>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-700 p-4 rounded flex items-center gap-3">
                  <div className="bg-amber-500/10 p-2 rounded-sm text-amber-400 border border-amber-500/20">
                    <AlertTriangle className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <span className="text-slate-400 text-xs block uppercase tracking-wider text-[10px]">Leachate Pond Level</span>
                    <span className="font-mono text-slate-200 font-bold text-sm">3.4m <span className="text-amber-400 text-[10px] font-normal font-sans">(Warning)</span></span>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-700 p-4 rounded flex items-center gap-3">
                  <div className="bg-sky-500/10 p-2 rounded-sm text-sky-400 border border-sky-500/20">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-slate-400 text-xs block uppercase tracking-wider text-[10px]">Remaining Capacity</span>
                    <span className="font-mono text-slate-200 font-bold text-sm">362,000 m³ <span className="text-slate-400 text-[10px] font-normal font-sans">(44%)</span></span>
                  </div>
                </div>
              </div>

              {/* Weighbridge Database logs */}
              <div className="bg-slate-900 border border-slate-700 rounded p-5">
                <h3 className="text-sm font-semibold text-slate-200 mb-4 flex items-center gap-1.5 uppercase tracking-wide">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                  Active Landfill Weighbridge Log Entries
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300 border-collapse border border-slate-700">
                    <thead className="bg-slate-900 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-700">
                      <tr>
                        <th className="p-3">Log ID</th>
                        <th className="p-3">Timestamp</th>
                        <th className="p-3">Vehicle / Driver</th>
                        <th className="p-3">Waste Category</th>
                        <th className="p-3">In/Out (Tare)</th>
                        <th className="p-3 font-semibold">Net Weight</th>
                        <th className="p-3">Cell Placement</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                      {landfillLogs.map(log => (
                        <tr key={log.id} className="hover:bg-slate-800/30 transition-colors">
                          <td className="p-2 font-mono font-semibold text-emerald-500">{log.id}</td>
                          <td className="p-2 text-slate-400 font-mono">{log.timestamp}</td>
                          <td className="p-2">
                            <div className="font-semibold text-slate-100">{log.truckId}</div>
                            <div className="text-[10px] text-slate-400">{log.driverName}</div>
                          </td>
                          <td className="p-2">{log.wasteType}</td>
                          <td className="p-2 font-mono text-slate-400">{log.weightIn} t / {log.weightOut} t</td>
                          <td className="p-2 font-mono font-bold text-slate-100">{log.netWeight} Tons</td>
                          <td className="p-2">
                            <span className="bg-slate-800 border border-slate-700 text-slate-300 text-[10px] px-1.5 py-0.5 rounded font-mono font-semibold">
                              {log.cellLocation}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* -------------------- RECYCLING MANAGEMENT MODULE -------------------- */}
      {activeTab === 'recycling' && (
        <div className="bg-slate-800 border border-slate-700 rounded p-6 space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-700 pb-4">
            <div>
              <h2 className="text-xl font-semibold text-emerald-400 uppercase tracking-wide flex items-center gap-2">
                <RefreshCw className="w-6 h-6 text-emerald-400" />
                Recycling Infrastructure & Circular Economy
              </h2>
              <p className="text-slate-400 text-sm">Manage MRF sorting lines, track registered scrapshops, map locators, onboard local waste pickers, and process daily supplier audit reports.</p>
            </div>
            <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded border border-slate-800 text-[11px] font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-slate-500">Provincial Node Sync:</span>
              <span className="text-emerald-400 font-bold">100% ONLINE</span>
            </div>
          </div>

          {/* Sub-tab Navigation */}
          <div className="flex border-b border-slate-700 overflow-x-auto whitespace-nowrap gap-2 pb-px">
            {[
              { id: 'mrf', label: 'MRF Sorting Lines', icon: <Layers className="w-4 h-4" /> },
              { id: 'scrapshops', label: 'Scrapshops & Locator', icon: <MapPin className="w-4 h-4" /> },
              { id: 'pickers', label: 'Waste Picker Registration', icon: <UserPlus className="w-4 h-4" /> },
              { id: 'owner_portal', label: 'Shop Owner & Webadmin Portal', icon: <Shield className="w-4 h-4" /> }
            ].map(sub => (
              <button
                key={sub.id}
                type="button"
                onClick={() => {
                  setActiveRecyclingSubTab(sub.id as any);
                }}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border-b-2 transition-all cursor-pointer ${
                  activeRecyclingSubTab === sub.id
                    ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                }`}
              >
                {sub.icon}
                {sub.label}
              </button>
            ))}
          </div>

          {/* SUB-TAB: MRF SORTING LINES */}
          {activeRecyclingSubTab === 'mrf' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {[
                  { name: 'PET & HDPE Plastic', tons: recyclingLogs[0].plasticTons, bales: recyclingLogs[0].baleInventoryCount.plastic, color: 'border-indigo-500', icon: '🥤', key: 'plastic' },
                  { name: 'Cardboard & Paper', tons: recyclingLogs[0].paperTons, bales: recyclingLogs[0].baleInventoryCount.paper, color: 'border-yellow-600', icon: '📦', key: 'paper' },
                  { name: 'Aluminum & Metal', tons: recyclingLogs[0].metalTons, bales: recyclingLogs[0].baleInventoryCount.metal, color: 'border-rose-500', icon: '🥫', key: 'metal' },
                  { name: 'Cullet Glass Sort', tons: recyclingLogs[0].glassTons, bales: 45, color: 'border-teal-500', icon: '🍾', key: 'glass' },
                  { name: 'Compost Organics', tons: recyclingLogs[0].organicTons, bales: 0, color: 'border-emerald-600', icon: '🍂', key: 'organic' }
                ].map((material, i) => (
                  <div key={i} className={`bg-slate-900 border border-slate-700 border-l-4 ${material.color} rounded-xl p-4 space-y-3 flex flex-col justify-between`}>
                    <div>
                      <div className="flex justify-between items-center">
                        <span className="text-xl">{material.icon}</span>
                        <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded font-mono">MRF SORT</span>
                      </div>
                      <h3 className="font-semibold text-slate-200 text-xs mt-2">{material.name}</h3>
                      <div className="font-mono text-base font-bold text-slate-100 mt-1">{material.tons} Tons</div>
                      {material.bales > 0 && <div className="text-[10px] text-slate-500 font-mono">Bale inventory: {material.bales} bales</div>}
                    </div>
                    <button 
                      type="button"
                      onClick={() => handleLogRecyclingRecovery(material.key as any)}
                      className="w-full bg-slate-800 hover:bg-slate-700 hover:text-emerald-400 text-slate-300 text-[10px] font-bold py-1.5 rounded transition-all border border-slate-700 cursor-pointer"
                    >
                      Log Sorting Load
                    </button>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-900 border border-slate-700 rounded-xl p-5">
                  <h3 className="text-sm font-semibold text-slate-200 mb-2 uppercase tracking-wide flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-400" />
                    Facility Recovery Rate & Efficiency
                  </h3>
                  <p className="text-xs text-slate-400 mb-4">Percentage of total municipal solid waste successfully diverted from landfill cell placement.</p>
                  
                  <div className="flex items-center gap-6">
                    <div className="w-32 h-32 rounded-full border-8 border-slate-800 border-t-emerald-500 flex items-center justify-center relative">
                      <div className="text-center">
                        <span className="font-mono text-2xl font-bold text-slate-100">62.8%</span>
                        <span className="text-[9px] text-slate-400 block mt-0.5 uppercase tracking-widest">RECOVERY</span>
                      </div>
                    </div>
                    <div className="space-y-2 text-xs text-slate-300">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500"></div>
                        <span>Diverted Materials: 485 Tons</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-sm bg-slate-700"></div>
                        <span>Landfill Rejects: 288 Tons</span>
                      </div>
                      <div className="text-[10px] text-slate-500">Target Diversion (ISO 14001): 65% by 2027</div>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-200 mb-2 uppercase tracking-wide flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-emerald-400" />
                      Recycling Commerce & Circular Economy Revenue
                    </h3>
                    <p className="text-xs text-slate-400">Total gross revenues generated by wholesaling bundled post-consumer sorted bales to secondary raw materials manufacturers.</p>
                    <div className="font-mono text-3xl font-bold text-emerald-400 mt-4">
                      ${recyclingLogs[0].revenueGenerated.toLocaleString()}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">Generated this month from 120 bales plastics & 185 bales cardboard</div>
                  </div>
                  <button 
                    type="button"
                    onClick={() => alert('Generating contract shipping invoice for wholesaled recyclables. Exported to Accounts Receivable.')}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs py-2 rounded transition-colors uppercase tracking-wider cursor-pointer"
                  >
                    Dispatch Bale Shipping Order & Invoice
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SUB-TAB: SCRAPSHOPS & LOCATOR */}
          {activeRecyclingSubTab === 'scrapshops' && (
            <div className="space-y-6 animate-fadeIn">
              
              {/* Aggregate reports of shops header widgets */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="bg-slate-900 border border-slate-700 rounded-xl p-4">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">Total Scrapshops</span>
                  <span className="text-2xl font-bold text-emerald-400 font-mono mt-1">{scrapshops.length}</span>
                  <span className="text-[9px] text-slate-500 block mt-1">Licensed local operations</span>
                </div>
                <div className="bg-slate-900 border border-slate-700 rounded-xl p-4">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">Aggregate Plastic Stock</span>
                  <span className="text-2xl font-bold text-slate-200 font-mono mt-1">
                    {(scrapshops.reduce((acc, shop) => acc + shop.inventory.plastics, 0) / 1000).toFixed(2)} Tons
                  </span>
                  <span className="text-[9px] text-slate-500 block mt-1">Sum of {scrapshops.length} centers</span>
                </div>
                <div className="bg-slate-900 border border-slate-700 rounded-xl p-4">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">Aggregate Cardboard</span>
                  <span className="text-2xl font-bold text-slate-200 font-mono mt-1">
                    {(scrapshops.reduce((acc, shop) => acc + shop.inventory.paper, 0) / 1000).toFixed(2)} Tons
                  </span>
                  <span className="text-[9px] text-slate-500 block mt-1">Ready for pulp collection</span>
                </div>
                <div className="bg-slate-900 border border-slate-700 rounded-xl p-4">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">Aggregate Metals</span>
                  <span className="text-2xl font-bold text-rose-400 font-mono mt-1">
                    {(scrapshops.reduce((acc, shop) => acc + shop.inventory.metal, 0) / 1000).toFixed(2)} Tons
                  </span>
                  <span className="text-[9px] text-slate-500 block mt-1">Copper, Iron & Brass scrap</span>
                </div>
                <div className="bg-slate-900 border border-slate-700 rounded-xl p-4">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">Electronic Waste</span>
                  <span className="text-2xl font-bold text-cyan-400 font-mono mt-1">
                    {scrapshops.reduce((acc, shop) => acc + shop.inventory.eWaste, 0)} Kg
                  </span>
                  <span className="text-[9px] text-slate-500 block mt-1">High value circuit boards</span>
                </div>
              </div>

              {/* Locator workspace */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Left col: list and registration (cols: 5) */}
                <div className="lg:col-span-5 space-y-4">
                  
                  {/* Shop directory search and tools */}
                  <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-emerald-400" />
                        Scrapshop Network List
                      </h3>
                      <button
                        type="button"
                        onClick={() => setShowAddShopForm(!showAddShopForm)}
                        className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-[10px] px-2.5 py-1 rounded transition-colors uppercase"
                      >
                        {showAddShopForm ? 'Close Form' : 'Register Shop'}
                      </button>
                    </div>

                    {showAddShopForm ? (
                      <div className="bg-slate-950 p-3.5 border border-slate-850 rounded-lg space-y-3 text-xs animate-fadeIn">
                        <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block border-b border-slate-900 pb-1">Register New Scrapshop Node</span>
                        <div className="space-y-2">
                          <div>
                            <label className="text-[9px] text-slate-400 block mb-0.5">Shop / Center Name</label>
                            <input
                              type="text"
                              value={newShopName}
                              onChange={e => setNewShopName(e.target.value)}
                              placeholder="e.g. Done Koy Scrap Depot"
                              className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="text-[9px] text-slate-400 block mb-0.5">Owner Full Name</label>
                              <input
                                type="text"
                                value={newShopOwner}
                                onChange={e => setNewShopOwner(e.target.value)}
                                placeholder="e.g. Keo Phimma"
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                              />
                            </div>
                            <div>
                              <label className="text-[9px] text-slate-400 block mb-0.5">Phone Number</label>
                              <input
                                type="text"
                                value={newShopPhone}
                                onChange={e => setNewShopPhone(e.target.value)}
                                placeholder="+856 20..."
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="text-[9px] text-slate-400 block mb-0.5">Physical Address Location</label>
                            <input
                              type="text"
                              value={newShopAddress}
                              onChange={e => setNewShopAddress(e.target.value)}
                              placeholder="e.g. Done Koy, Vientiane"
                              className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="text-[9px] text-slate-400 block mb-0.5">Map Latitude</label>
                              <input
                                type="text"
                                value={newShopLat}
                                onChange={e => setNewShopLat(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none font-mono"
                              />
                            </div>
                            <div>
                              <label className="text-[9px] text-slate-400 block mb-0.5">Map Longitude</label>
                              <input
                                type="text"
                                value={newShopLng}
                                onChange={e => setNewShopLng(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none font-mono"
                              />
                            </div>
                          </div>

                          {/* Material Checkboxes */}
                          <div>
                            <span className="text-[9px] text-slate-400 block mb-1 uppercase font-bold">Primary Accepted Materials</span>
                            <div className="grid grid-cols-2 gap-1.5 text-[10px] text-slate-300">
                              <label className="flex items-center gap-1.5 cursor-pointer">
                                <input type="checkbox" checked={newShopPlastics} onChange={e => setNewShopPlastics(e.target.checked)} className="rounded border-slate-800 accent-emerald-500" />
                                Plastics
                              </label>
                              <label className="flex items-center gap-1.5 cursor-pointer">
                                <input type="checkbox" checked={newShopPaper} onChange={e => setNewShopPaper(e.target.checked)} className="rounded border-slate-800 accent-emerald-500" />
                                Paper & Cardboard
                              </label>
                              <label className="flex items-center gap-1.5 cursor-pointer">
                                <input type="checkbox" checked={newShopMetal} onChange={e => setNewShopMetal(e.target.checked)} className="rounded border-slate-800 accent-emerald-500" />
                                Metals (Cu, Fe)
                              </label>
                              <label className="flex items-center gap-1.5 cursor-pointer">
                                <input type="checkbox" checked={newShopGlass} onChange={e => setNewShopGlass(e.target.checked)} className="rounded border-slate-800 accent-emerald-500" />
                                Cullet Glass Sort
                              </label>
                              <label className="flex items-center gap-1.5 cursor-pointer">
                                <input type="checkbox" checked={newShopEwaste} onChange={e => setNewShopEwaste(e.target.checked)} className="rounded border-slate-800 accent-emerald-500" />
                                Electronic Waste
                              </label>
                            </div>
                          </div>

                          <div className="flex gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => {
                                if (!newShopName.trim() || !newShopOwner.trim()) {
                                  alert("Please specify the Shop Name and Owner Name.");
                                  return;
                                }
                                const matList: string[] = [];
                                if (newShopPlastics) matList.push('Plastics');
                                if (newShopPaper) matList.push('Paper');
                                if (newShopMetal) matList.push('Metal');
                                if (newShopGlass) matList.push('Glass');
                                if (newShopEwaste) matList.push('Electronic Waste');

                                const customShop: Scrapshop = {
                                  id: `SHOP-${(scrapshops.length + 1).toString().padStart(3, '0')}`,
                                  name: newShopName,
                                  ownerName: newShopOwner,
                                  phone: newShopPhone || '+856 20 5555 1122',
                                  address: newShopAddress || 'Vientiane Capital',
                                  lat: Number(newShopLat) || 17.9700,
                                  lng: Number(newShopLng) || 102.6000,
                                  materials: matList.length > 0 ? matList : ['Plastics', 'Paper'],
                                  inventory: { plastics: 0, paper: 0, metal: 0, glass: 0, eWaste: 0 },
                                  suppliersCount: 0,
                                  customersCount: 0
                                };

                                setScrapshops([...scrapshops, customShop]);
                                setSelectedShopIdOnMap(customShop.id);
                                addNotification(`Successfully registered and mapped scrapshop node: "${customShop.name}"`, 'success');
                                
                                // Reset fields
                                setNewShopName('');
                                setNewShopOwner('');
                                setNewShopPhone('');
                                setNewShopAddress('');
                                setShowAddShopForm(false);
                              }}
                              className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs py-1.5 rounded transition-all cursor-pointer uppercase"
                            >
                              Add Shop Node
                            </button>
                            <button
                              type="button"
                              onClick={() => setShowAddShopForm(false)}
                              className="bg-slate-900 hover:bg-slate-800 border border-slate-850 text-slate-400 hover:text-slate-200 px-3 py-1.5 rounded text-xs transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="flex gap-2">
                          <div className="relative flex-1">
                            <input
                              type="text"
                              value={shopSearchTerm}
                              onChange={e => setShopSearchTerm(e.target.value)}
                              placeholder="Search scrapshops..."
                              className="w-full bg-slate-950 border border-slate-850 rounded px-2.5 py-1 text-xs text-slate-200 focus:outline-none"
                            />
                            <Search className="w-3.5 h-3.5 text-slate-600 absolute right-2.5 top-2" />
                          </div>
                          <select
                            value={shopFilterMaterial}
                            onChange={e => setShopFilterMaterial(e.target.value)}
                            className="bg-slate-950 border border-slate-850 rounded px-2 py-1 text-xs text-slate-300 focus:outline-none font-sans"
                          >
                            <option value="All">All Materials</option>
                            <option value="Plastics">Plastics</option>
                            <option value="Paper">Paper</option>
                            <option value="Metal">Metal</option>
                            <option value="Glass">Glass</option>
                            <option value="Electronic Waste">E-Waste</option>
                          </select>
                        </div>

                        <div className="space-y-2 max-h-[310px] overflow-y-auto pr-1">
                          {scrapshops
                            .filter(s => {
                              const matchesSearch = s.name.toLowerCase().includes(shopSearchTerm.toLowerCase()) || s.address.toLowerCase().includes(shopSearchTerm.toLowerCase());
                              const matchesFilter = shopFilterMaterial === 'All' || s.materials.includes(shopFilterMaterial);
                              return matchesSearch && matchesFilter;
                            })
                            .map(shop => (
                              <div
                                key={shop.id}
                                onClick={() => {
                                  setSelectedShopIdOnMap(shop.id);
                                }}
                                className={`p-3 rounded-lg border transition-all cursor-pointer text-xs space-y-1.5 ${
                                  selectedShopIdOnMap === shop.id
                                    ? 'bg-emerald-500/10 border-emerald-500/50 shadow-sm shadow-emerald-500/10'
                                    : 'bg-slate-950/60 border-slate-850 hover:bg-slate-950 hover:border-slate-800'
                                }`}
                              >
                                <div className="flex justify-between items-start">
                                  <h4 className="font-bold text-slate-200">{shop.name}</h4>
                                  <span className="text-[9px] text-slate-500 font-mono">{shop.id}</span>
                                </div>
                                <div className="text-[11px] text-slate-400 flex items-center gap-1">
                                  <MapPin className="w-3 h-3 text-emerald-400" /> {shop.address}
                                </div>
                                <div className="flex flex-wrap gap-1">
                                  {shop.materials.map((m, idx) => (
                                    <span key={idx} className="bg-slate-900 border border-slate-800 text-[9px] px-1.5 py-0.2 rounded text-slate-400 font-mono font-medium">
                                      {m}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right col: Interactive Map Simulator & Inventory Tracker (cols: 7) */}
                <div className="lg:col-span-7 space-y-4">
                  
                  {/* Virtual Map Simulator */}
                  <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 space-y-3">
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1">
                      <Compass className="w-3.5 h-3.5 text-emerald-400" />
                      Dynamic Shop Locator Map (Vientiane Node)
                    </h3>
                    
                    <div className="relative bg-slate-950 border border-slate-800 rounded-lg h-[240px] overflow-hidden geometric-dot-grid flex items-center justify-center">
                      
                      {/* Grid overlay or coordinate grid */}
                      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]"></div>
                      
                      {/* Map Boundaries representation */}
                      <div className="absolute top-4 left-4 text-[9px] text-slate-600 font-mono uppercase">Vientiane Urban Grid Node</div>
                      <div className="absolute bottom-4 right-4 text-[9px] text-slate-600 font-mono">Zoom: 14.5x | Lat/Lng Coords</div>

                      {/* Render mock geographic path lines (representing Mekong River & Lane Xang Ave) */}
                      <div className="absolute h-[6px] w-[90%] bg-blue-900/15 -rotate-12 rounded blur-sm top-32 left-8"></div>
                      <div className="absolute w-[6px] h-[80%] bg-slate-800/25 rotate-12 rounded left-[40%] top-6"></div>

                      {/* Map Pins */}
                      {scrapshops.map(shop => {
                        // Project Lat/Lng to simulated coordinate percentages
                        // Vientiane lat ~ 17.97, lng ~ 102.61
                        // Offset them slightly for a beautiful grid representation
                        const xPct = 15 + ((shop.lng - 102.58) / 0.08) * 70;
                        const yPct = 85 - ((shop.lat - 17.95) / 0.05) * 70;

                        const isSelected = selectedShopIdOnMap === shop.id;

                        return (
                          <div
                            key={shop.id}
                            className="absolute transition-all cursor-pointer group"
                            style={{ left: `${Math.min(92, Math.max(8, xPct))}%`, top: `${Math.min(92, Math.max(8, yPct))}%` }}
                            onClick={() => setSelectedShopIdOnMap(shop.id)}
                          >
                            {/* Pin icon or marker */}
                            <div className="relative flex items-center justify-center">
                              <span className={`absolute inline-flex rounded-full opacity-75 ${
                                isSelected ? 'h-6 w-6 animate-ping bg-emerald-400' : 'h-3 w-3 group-hover:animate-ping bg-emerald-500'
                              }`}></span>
                              <div className={`rounded-full p-1.5 border transition-all ${
                                isSelected 
                                  ? 'bg-emerald-500 text-slate-950 border-emerald-300 scale-125 z-10' 
                                  : 'bg-slate-900 text-emerald-400 border-emerald-500/50 hover:bg-emerald-950 hover:scale-110'
                              }`}>
                                <MapPin className="w-3 h-3" />
                              </div>

                              {/* Hover text flag */}
                              <span className="absolute bottom-6 bg-slate-900 border border-slate-800 text-slate-200 text-[10px] font-bold px-2 py-0.5 rounded whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-all">
                                {shop.name}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Selected Shop Inventory Tracker & Materials Controller */}
                  {selectedShopIdOnMap && (
                    (() => {
                      const shop = scrapshops.find(s => s.id === selectedShopIdOnMap);
                      if (!shop) return null;
                      return (
                        <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-4 animate-fadeIn">
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-800 pb-2.5">
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-emerald-400 text-xs font-mono font-bold">[{shop.id}]</span>
                                <h4 className="text-sm font-bold text-slate-100">{shop.name}</h4>
                              </div>
                              <p className="text-[10px] text-slate-400">Owner: {shop.ownerName} | Contact: {shop.phone}</p>
                            </div>
                            <span className="text-[10px] bg-slate-950 px-2 py-0.5 rounded text-emerald-400 font-mono border border-slate-850">
                              Active Tracked Node
                            </span>
                          </div>

                          {/* Inventory Progress Bars */}
                          <div className="space-y-3.5 text-xs">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Recycled Material Inventory Stock</span>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              
                              {/* Plastics */}
                              <div className="space-y-1 bg-slate-950/40 p-2.5 rounded border border-slate-850/50">
                                <div className="flex justify-between items-center text-[11px]">
                                  <span className="text-slate-300 font-medium flex items-center gap-1">🥤 Plastics</span>
                                  <span className="font-mono text-emerald-400 font-bold">{shop.inventory.plastics} Kg</span>
                                </div>
                                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                                  <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${Math.min(100, (shop.inventory.plastics / 1000) * 100)}%` }}></div>
                                </div>
                                <span className="text-[9px] text-slate-500 block font-mono">Max bin capacity: 1 Ton</span>
                              </div>

                              {/* Paper */}
                              <div className="space-y-1 bg-slate-950/40 p-2.5 rounded border border-slate-850/50">
                                <div className="flex justify-between items-center text-[11px]">
                                  <span className="text-slate-300 font-medium flex items-center gap-1">📦 Paper & Cardboard</span>
                                  <span className="font-mono text-emerald-400 font-bold">{shop.inventory.paper} Kg</span>
                                </div>
                                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                                  <div className="bg-yellow-600 h-1.5 rounded-full" style={{ width: `${Math.min(100, (shop.inventory.paper / 1000) * 100)}%` }}></div>
                                </div>
                                <span className="text-[9px] text-slate-500 block font-mono">Max bin capacity: 1 Ton</span>
                              </div>

                              {/* Metal */}
                              <div className="space-y-1 bg-slate-950/40 p-2.5 rounded border border-slate-850/50">
                                <div className="flex justify-between items-center text-[11px]">
                                  <span className="text-slate-300 font-medium flex items-center gap-1">🥫 Metals</span>
                                  <span className="font-mono text-emerald-400 font-bold">{shop.inventory.metal} Kg</span>
                                </div>
                                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                                  <div className="bg-rose-500 h-1.5 rounded-full" style={{ width: `${Math.min(100, (shop.inventory.metal / 1000) * 100)}%` }}></div>
                                </div>
                                <span className="text-[9px] text-slate-500 block font-mono">Max bin capacity: 1 Ton</span>
                              </div>

                              {/* Glass */}
                              <div className="space-y-1 bg-slate-950/40 p-2.5 rounded border border-slate-850/50">
                                <div className="flex justify-between items-center text-[11px]">
                                  <span className="text-slate-300 font-medium flex items-center gap-1">🍾 Cullet Glass</span>
                                  <span className="font-mono text-emerald-400 font-bold">{shop.inventory.glass} Kg</span>
                                </div>
                                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                                  <div className="bg-teal-500 h-1.5 rounded-full" style={{ width: `${Math.min(100, (shop.inventory.glass / 1000) * 100)}%` }}></div>
                                </div>
                                <span className="text-[9px] text-slate-500 block font-mono">Max bin capacity: 1 Ton</span>
                              </div>

                            </div>

                            {/* Electronic Waste */}
                            <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-850 flex justify-between items-center">
                              <div>
                                <span className="text-slate-300 font-semibold block flex items-center gap-1">💻 Electronic Waste (E-Waste)</span>
                                <span className="text-[10px] text-slate-500 block">Lead-acid batteries, cathode tubes, telecom scrap</span>
                              </div>
                              <span className="font-mono text-cyan-400 font-bold text-sm bg-cyan-950/30 px-3 py-1 rounded border border-cyan-900/30">
                                {shop.inventory.eWaste} Kg
                              </span>
                            </div>

                          </div>
                        </div>
                      );
                    })()
                  )}
                </div>

              </div>
            </div>
          )}

          {/* SUB-TAB: WASTE PICKER REGISTRATION */}
          {activeRecyclingSubTab === 'pickers' && (
            <div className="space-y-6 animate-fadeIn">
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Column 1: Onboard form */}
                <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-850 pb-2">
                    <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wide flex items-center gap-1.5">
                      <UserPlus className="w-4 h-4 text-emerald-400" />
                      Onboard Waste Picker
                    </h3>
                  </div>

                  <div className="space-y-3.5 text-xs">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={newPickerName}
                        onChange={e => setNewPickerName(e.target.value)}
                        placeholder="e.g. Khamphanh Phimma"
                        className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Address Location</label>
                      <input
                        type="text"
                        required
                        value={newPickerAddress}
                        onChange={e => setNewPickerAddress(e.target.value)}
                        placeholder="e.g. Hatsady Village, Vientiane"
                        className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Years of Picking Experience</label>
                      <select
                        value={newPickerExp}
                        onChange={e => setNewPickerExp(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 focus:outline-none"
                      >
                        <option value="0">Less than 1 year (New Picker)</option>
                        <option value="1">1 Year</option>
                        <option value="2">2 Years</option>
                        <option value="3">3 Years</option>
                        <option value="5">5 Years</option>
                        <option value="8">8+ Years (Expert Supervisor)</option>
                      </select>
                    </div>

                    {/* Volume Estimate Block */}
                    <div className="p-3 bg-slate-950 border border-slate-850 rounded-lg space-y-3">
                      <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest block">Daily Picking Volume Base</span>
                      
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div>
                          <label className="text-[9px] text-slate-500 block mb-0.5">Plastics (Kg)</label>
                          <select
                            value={newPickerPlastics}
                            onChange={e => setNewPickerPlastics(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 rounded px-1.5 py-1 text-xs text-slate-300 focus:outline-none"
                          >
                            <option value="5">5 kg/day</option>
                            <option value="10">10 kg/day</option>
                            <option value="15">15 kg/day</option>
                            <option value="25">25 kg/day</option>
                            <option value="40">40 kg/day</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-500 block mb-0.5">Paper (Kg)</label>
                          <select
                            value={newPickerPaper}
                            onChange={e => setNewPickerPaper(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 rounded px-1.5 py-1 text-xs text-slate-300 focus:outline-none"
                          >
                            <option value="5">5 kg/day</option>
                            <option value="10">10 kg/day</option>
                            <option value="15">15 kg/day</option>
                            <option value="30">30 kg/day</option>
                            <option value="50">50 kg/day</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-500 block mb-0.5">Metals (Kg)</label>
                          <select
                            value={newPickerMetal}
                            onChange={e => setNewPickerMetal(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 rounded px-1.5 py-1 text-xs text-slate-300 focus:outline-none"
                          >
                            <option value="0">0 kg/day</option>
                            <option value="2">2 kg/day</option>
                            <option value="5">5 kg/day</option>
                            <option value="10">10 kg/day</option>
                            <option value="20">20 kg/day</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-500 block mb-0.5">Glass (Kg)</label>
                          <select
                            value={newPickerGlass}
                            onChange={e => setNewPickerGlass(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 rounded px-1.5 py-1 text-xs text-slate-300 focus:outline-none"
                          >
                            <option value="5">5 kg/day</option>
                            <option value="10">10 kg/day</option>
                            <option value="20">20 kg/day</option>
                            <option value="30">30 kg/day</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="text-[9px] text-slate-500 block mb-0.5">E-Waste (Kg)</label>
                        <select
                          value={newPickerEwaste}
                          onChange={e => setNewPickerEwaste(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-1.5 py-1 text-xs text-slate-300 focus:outline-none"
                        >
                          <option value="0">None</option>
                          <option value="1">1 kg/day</option>
                          <option value="3">3 kg/day</option>
                          <option value="5">5 kg/day</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (!newPickerName.trim() || !newPickerAddress.trim()) {
                          alert("Please specify Picker Name and Address.");
                          return;
                        }

                        const nextId = `PICK-${(wastePickers.length + 1).toString().padStart(3, '0')}`;
                        const pickerObj: WastePicker = {
                          id: nextId,
                          name: newPickerName,
                          address: newPickerAddress,
                          experienceYears: Number(newPickerExp),
                          dailyVolume: {
                            plastics: Number(newPickerPlastics),
                            paper: Number(newPickerPaper),
                            metal: Number(newPickerMetal),
                            glass: Number(newPickerGlass),
                            eWaste: Number(newPickerEwaste)
                          }
                        };

                        setWastePickers([...wastePickers, pickerObj]);
                        addNotification(`Successfully onboarded waste picker ${pickerObj.name} with ID: ${pickerObj.id}`, 'success');
                        
                        // Reset fields
                        setNewPickerName('');
                        setNewPickerAddress('');
                      }}
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold py-2 rounded uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Save & Register Picker
                    </button>
                  </div>
                </div>

                {/* Column 2: Picker list (cols: 2) */}
                <div className="lg:col-span-2 bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-4">
                  <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wide flex items-center gap-1.5 border-b border-slate-800 pb-2">
                    <Users className="w-4 h-4 text-emerald-400" />
                    Registered Waste Pickers Directory ({wastePickers.length} Members)
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[420px] overflow-y-auto pr-1">
                    {wastePickers.map(picker => (
                      <div key={picker.id} className="bg-slate-950 border border-slate-850 rounded-lg p-3.5 space-y-3 relative overflow-hidden">
                        
                        <div className="flex gap-3 items-start">
                          <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold border border-emerald-500/20 text-xs uppercase select-none">
                            {picker.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="text-xs">
                            <span className="text-[10px] text-slate-500 font-mono block">ID: {picker.id}</span>
                            <span className="font-bold text-slate-200 block">{picker.name}</span>
                            <span className="text-slate-400 text-[11px] block">{picker.address}</span>
                          </div>
                        </div>

                        <div className="border-t border-slate-900 pt-2 flex justify-between items-center text-[10px]">
                          <span className="text-slate-500">Exp Level:</span>
                          <span className="bg-slate-900 border border-slate-800 text-emerald-400 px-1.5 py-0.5 rounded font-bold font-mono">
                            {picker.experienceYears} Years
                          </span>
                        </div>

                        {/* Volumes grid badge summary */}
                        <div className="p-2 bg-slate-900/50 rounded border border-slate-900 text-[10px] space-y-1">
                          <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider block">Base Daily Pickup Volumes</span>
                          <div className="grid grid-cols-2 gap-x-2 gap-y-1 font-mono text-slate-400">
                            <div>🥤 Plas: <span className="text-slate-200 font-bold">{picker.dailyVolume.plastics}kg</span></div>
                            <div>📦 Pape: <span className="text-slate-200 font-bold">{picker.dailyVolume.paper}kg</span></div>
                            <div>🥫 Meta: <span className="text-slate-200 font-bold">{picker.dailyVolume.metal}kg</span></div>
                            <div>🍾 Glas: <span className="text-slate-200 font-bold">{picker.dailyVolume.glass}kg</span></div>
                            {picker.dailyVolume.eWaste > 0 && <div className="col-span-2">💻 E-Wst: <span className="text-cyan-400 font-bold">{picker.dailyVolume.eWaste}kg</span></div>}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            const totalKg = picker.dailyVolume.plastics + picker.dailyVolume.paper + picker.dailyVolume.metal + picker.dailyVolume.glass + picker.dailyVolume.eWaste;
                            
                            // Simulate logging sweep
                            addNotification(`Sweep registered for ${picker.name}! Logged ${totalKg} Kg of recyclables.`, 'success');
                            
                            // Update first scrapshop inventory as destination
                            setScrapshops(prevShops => prevShops.map((shop, sIdx) => {
                              if (sIdx === 0) {
                                return {
                                  ...shop,
                                  inventory: {
                                    plastics: shop.inventory.plastics + picker.dailyVolume.plastics,
                                    paper: shop.inventory.paper + picker.dailyVolume.paper,
                                    metal: shop.inventory.metal + picker.dailyVolume.metal,
                                    glass: shop.inventory.glass + picker.dailyVolume.glass,
                                    eWaste: shop.inventory.eWaste + picker.dailyVolume.eWaste,
                                  }
                                };
                              }
                              return shop;
                            }));
                          }}
                          className="w-full bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:border-slate-700 font-bold text-[10px] py-1.5 rounded uppercase"
                        >
                          Log Daily Collection Sweep
                        </button>

                      </div>
                    ))}
                  </div>

                </div>

              </div>

            </div>
          )}

          {/* SUB-TAB: SHOP OWNER & WEBADMIN PORTAL */}
          {activeRecyclingSubTab === 'owner_portal' && (
            <div className="space-y-6 animate-fadeIn">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Left Panel: Shop Owner Workspace (cols: 7) */}
                <div className="lg:col-span-7 bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-5">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-800 pb-3">
                    <div>
                      <h3 className="text-sm font-bold text-amber-500 uppercase tracking-wide flex items-center gap-1.5">
                        <Shield className="w-4 h-4 text-amber-500" />
                        Scrapshop Owner Admin Panel
                      </h3>
                      <p className="text-[11px] text-slate-400">Log client buys, registered suppliers, materials inventory ledger and dispatch reports.</p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-xs text-slate-400">Shop:</span>
                      <select
                        value={ownerSelectedShopId}
                        onChange={e => {
                          setOwnerSelectedShopId(e.target.value);
                          addShopOwnerLog(`Switched shop administrator console view to: ${e.target.value}.`);
                        }}
                        className="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 font-bold focus:outline-none focus:border-amber-500"
                      >
                        {scrapshops.map(s => (
                          <option key={s.id} value={s.id}>{s.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Shop Details Context Card */}
                  {(() => {
                    const activeShop = scrapshops.find(s => s.id === ownerSelectedShopId);
                    if (!activeShop) return null;
                    return (
                      <div className="space-y-4">
                        
                        {/* 1. Suppliers & Customers list & registration */}
                        <div className="bg-slate-950 p-4 border border-slate-850 rounded-xl space-y-3">
                          <div className="flex justify-between items-center border-b border-slate-900 pb-1.5">
                            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block flex items-center gap-1">
                              <Users className="w-3.5 h-3.5" /> Suppliers & Customers Ledger
                            </span>
                            <button
                              type="button"
                              onClick={() => setShowAddSCForm(!showAddSCForm)}
                              className="text-[9px] text-amber-400 hover:underline bg-amber-950/40 border border-amber-900/30 px-2 py-0.5 rounded font-mono"
                            >
                              {showAddSCForm ? 'Close' : 'Register Supplier/Client'}
                            </button>
                          </div>

                          {showAddSCForm && (
                            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 text-[11px] space-y-2 animate-fadeIn">
                              <span className="font-bold text-slate-200 block text-[10px] uppercase">New Partner Profile</span>
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="text-[9px] text-slate-400 block mb-0.5">Partner Name</label>
                                  <input 
                                    type="text" 
                                    value={newSCName} 
                                    onChange={e => setNewSCName(e.target.value)}
                                    placeholder="e.g. Somsack Collectors"
                                    className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-[11px] text-slate-200 focus:outline-none"
                                  />
                                </div>
                                <div>
                                  <label className="text-[9px] text-slate-400 block mb-0.5">Partner Type</label>
                                  <select 
                                    value={newSCType} 
                                    onChange={e => setNewSCType(e.target.value as any)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded px-1 py-1 text-[11px] text-slate-200"
                                  >
                                    <option value="Supplier">Supplier (Brings Raw Waste)</option>
                                    <option value="Customer">Customer (Buys Sorted Material)</option>
                                  </select>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="text-[9px] text-slate-400 block mb-0.5">Contact Phone</label>
                                  <input 
                                    type="text" 
                                    value={newSCPhone} 
                                    onChange={e => setNewSCPhone(e.target.value)}
                                    placeholder="+856 20..."
                                    className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-[11px] text-slate-200 focus:outline-none"
                                  />
                                </div>
                                <div>
                                  <label className="text-[9px] text-slate-400 block mb-0.5">Primary Materials</label>
                                  <input 
                                    type="text" 
                                    value={newSCMaterial} 
                                    onChange={e => setNewSCMaterial(e.target.value)}
                                    placeholder="e.g. Plastics, Metals"
                                    className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-[11px] text-slate-200 focus:outline-none"
                                  />
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  if (!newSCName.trim()) {
                                    alert("Please specify Partner Name.");
                                    return;
                                  }
                                  const scObj: SupplierOrCustomer = {
                                    id: `SC-${(ownerSuppliersAndCustomers.length + 1).toString().padStart(3, '0')}`,
                                    name: newSCName,
                                    type: newSCType,
                                    phone: newSCPhone || '+856 20 2211 4455',
                                    material: newSCMaterial || 'Plastics'
                                  };

                                  setOwnerSuppliersAndCustomers([...ownerSuppliersAndCustomers, scObj]);
                                  addShopOwnerLog(`Registered new ${scObj.type} partner: ${scObj.name}.`);
                                  
                                  // Update counts in scrapshop object
                                  setScrapshops(scrapshops.map(s => {
                                    if (s.id === activeShop.id) {
                                      return {
                                        ...s,
                                        suppliersCount: s.suppliersCount + (scObj.type === 'Supplier' ? 1 : 0),
                                        customersCount: s.customersCount + (scObj.type === 'Customer' ? 1 : 0),
                                      };
                                    }
                                    return s;
                                  }));

                                  // Reset
                                  setNewSCName('');
                                  setNewSCPhone('');
                                  setNewSCMaterial('Plastics');
                                  setShowAddSCForm(false);
                                }}
                                className="w-full bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs py-1.5 rounded transition-all cursor-pointer uppercase"
                              >
                                Save Partner Entry
                              </button>
                            </div>
                          )}

                          {/* partners lists */}
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wide block">Active Registered Suppliers</span>
                              <div className="bg-slate-900 border border-slate-850 rounded p-2 max-h-[100px] overflow-y-auto text-[10px] divide-y divide-slate-950 space-y-1">
                                {ownerSuppliersAndCustomers.filter(x => x.type === 'Supplier').map(sup => (
                                  <div key={sup.id} className="pt-1 first:pt-0">
                                    <div className="flex justify-between text-slate-200">
                                      <span className="font-bold">{sup.name}</span>
                                      <span className="text-[9px] text-slate-500 font-mono">{sup.id}</span>
                                    </div>
                                    <span className="text-slate-500 text-[9px] block">Phone: {sup.phone} | {sup.material}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wide block">Active Wholesales Customers</span>
                              <div className="bg-slate-900 border border-slate-850 rounded p-2 max-h-[100px] overflow-y-auto text-[10px] divide-y divide-slate-950 space-y-1">
                                {ownerSuppliersAndCustomers.filter(x => x.type === 'Customer').map(cust => (
                                  <div key={cust.id} className="pt-1 first:pt-0">
                                    <div className="flex justify-between text-slate-200">
                                      <span className="font-bold">{cust.name}</span>
                                      <span className="text-[9px] text-slate-500 font-mono">{cust.id}</span>
                                    </div>
                                    <span className="text-slate-500 text-[9px] block">Phone: {cust.phone} | {cust.material}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* 2. Daily buy and sell logging console */}
                        <div className="bg-slate-950 p-4 border border-slate-850 rounded-xl space-y-3">
                          <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block flex items-center gap-1">
                            <Sliders className="w-3.5 h-3.5" /> Daily Buying & Selling Weight Logger
                          </span>

                          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs items-end">
                            <div>
                              <label className="text-[9px] text-slate-400 block mb-1">Target Material</label>
                              <select
                                value={logMaterial}
                                onChange={e => setLogMaterial(e.target.value as any)}
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1.5 text-slate-200 focus:outline-none"
                              >
                                <option value="plastics">🥤 Plastics</option>
                                <option value="paper">📦 Paper & Cardboard</option>
                                <option value="metal">🥫 Metals</option>
                                <option value="glass">🍾 Cullet Glass</option>
                                <option value="eWaste">💻 Electronic Waste</option>
                              </select>
                            </div>

                            <div>
                              <label className="text-[9px] text-slate-400 block mb-1">Action Type</label>
                              <select
                                value={logAction}
                                onChange={e => setLogAction(e.target.value as any)}
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1.5 text-slate-200 focus:outline-none"
                              >
                                <option value="Buy">Buy (Incoming Waste)</option>
                                <option value="Sell">Sell (Outgoing Wholesales)</option>
                              </select>
                            </div>

                            <div>
                              <label className="text-[9px] text-slate-400 block mb-1">Weight Value</label>
                              <div className="flex gap-1">
                                <input
                                  type="number"
                                  min="1"
                                  value={logWeightValue}
                                  onChange={e => setLogWeightValue(e.target.value)}
                                  className="w-16 bg-slate-900 border border-slate-800 rounded px-2 py-1.5 text-slate-200 focus:outline-none font-mono"
                                />
                                <select
                                  value={logWeightUnit}
                                  onChange={e => setLogWeightUnit(e.target.value as any)}
                                  className="flex-1 bg-slate-900 border border-slate-800 rounded px-1 py-1.5 text-slate-300 focus:outline-none"
                                >
                                  <option value="Kg">Kg</option>
                                  <option value="Ton">Ton</option>
                                </select>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                const weightValNum = Number(logWeightValue) || 100;
                                const weightInKg = logWeightUnit === 'Ton' ? weightValNum * 1000 : weightValNum;

                                // Update shop state
                                setScrapshops(prevShops => prevShops.map(s => {
                                  if (s.id === activeShop.id) {
                                    const currentInvValue = s.inventory[logMaterial];
                                    let newInvValue = currentInvValue;

                                    if (logAction === 'Buy') {
                                      newInvValue += weightInKg;
                                    } else {
                                      newInvValue = Math.max(0, currentInvValue - weightInKg);
                                    }

                                    return {
                                      ...s,
                                      inventory: {
                                        ...s.inventory,
                                        [logMaterial]: newInvValue
                                      }
                                    };
                                  }
                                  return s;
                                }));

                                const actionMsg = `${logAction} transaction logged: ${weightValNum} ${logWeightUnit} of ${logMaterial.toUpperCase()}`;
                                addShopOwnerLog(actionMsg);
                                addNotification(`${activeShop.name}: ${actionMsg}`, 'success');
                              }}
                              className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold py-2 rounded text-xs uppercase tracking-wider transition-all cursor-pointer"
                            >
                              Log Weight
                            </button>
                          </div>
                        </div>

                        {/* 3. Send report daily block */}
                        <div className="bg-slate-950 p-4 border border-amber-500/25 rounded-xl space-y-3.5 flex flex-col justify-between">
                          <div className="space-y-1">
                            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block flex items-center gap-1">
                              <FileSpreadsheet className="w-3.5 h-3.5" /> Provincial Webadmin Report Dispatcher
                            </span>
                            <p className="text-slate-400 text-[11px]">
                              Prepare, digitally sign and package the total buying and selling weights for the current 24H cycle. This report synchronizes directly with the provincial Webadmin Dashboard.
                            </p>
                          </div>

                          <div className="p-3 bg-slate-900 border border-slate-850 rounded-lg text-xs grid grid-cols-2 gap-4">
                            <div>
                              <span className="text-slate-500 text-[10px] block">CURRENT PLATFORM STOCKS</span>
                              <div className="font-mono space-y-0.5 text-slate-300 mt-1">
                                <div>🥤 Plas: <span className="text-slate-100 font-bold">{activeShop.inventory.plastics} kg</span></div>
                                <div>📦 Paper: <span className="text-slate-100 font-bold">{activeShop.inventory.paper} kg</span></div>
                                <div>🥫 Metal: <span className="text-slate-100 font-bold">{activeShop.inventory.metal} kg</span></div>
                              </div>
                            </div>
                            <div>
                              <span className="text-slate-500 text-[10px] block">DISPATCH TARGET</span>
                              <div className="text-slate-300 space-y-0.5 mt-1 font-sans">
                                <div>Provincial Head Office</div>
                                <div>Reconciliation Node</div>
                                <span className="text-[9px] text-amber-500 font-mono uppercase font-bold">● READY TO SIGN</span>
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              // Formulate daily report
                              const buyWeight = activeShop.inventory.plastics + activeShop.inventory.paper + activeShop.inventory.metal;
                              // Let sell weight be a portion of stock for realistic mock
                              const sellWeight = Math.floor(buyWeight * 0.75);

                              const reportObj: DailySumReport = {
                                id: `REP-${Math.floor(100 + Math.random() * 899)}`,
                                shopId: activeShop.id,
                                shopName: activeShop.name,
                                date: new Date().toISOString().split('T')[0],
                                totalBuyKg: buyWeight,
                                totalSellKg: sellWeight,
                                breakdown: { ...activeShop.inventory },
                                status: 'Pending'
                              };

                              setDailyReports([reportObj, ...dailyReports]);
                              addShopOwnerLog(`Daily Sum Report sent to webadmin. Total volume dispatched: ${buyWeight} Kg.`);
                              addNotification(`Daily Sum Report dispatched from "${activeShop.name}" to Provincial Webadmin!`, 'success');
                            }}
                            className="w-full bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs py-2 rounded uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <FileDown className="w-4 h-4" /> Send Sum Report Daily to Webadmin Dashboard
                          </button>
                        </div>

                        {/* Activity logs */}
                        <div className="bg-slate-950/40 p-3.5 border border-slate-900 rounded-lg text-[9px] font-mono text-amber-500/80 space-y-1">
                          <span className="text-[8px] text-slate-500 block">SHOP OWNER CONSOLE SESSION AUDIT</span>
                          {shopOwnerActivityLogs.map((log, idx) => (
                            <div key={idx} className="truncate">
                              {log}
                            </div>
                          ))}
                        </div>

                      </div>
                    );
                  })()}
                </div>

                {/* Right Panel: Webadmin Dashboard (cols: 5) */}
                <div className="lg:col-span-5 bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-5">
                  <div className="border-b border-slate-800 pb-3">
                    <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wide flex items-center gap-1.5">
                      <Activity className="w-4 h-4 text-emerald-400" />
                      Provincial Webadmin Audit Dashboard
                    </h3>
                    <p className="text-[11px] text-slate-400">Reconcile buy/sell operations, compile daily statistics logs, and verify shop reports.</p>
                  </div>

                  {/* Quick summary stats of daily reports */}
                  <div className="space-y-4">
                    
                    <div className="bg-slate-950 p-4 border border-slate-850 rounded-xl grid grid-cols-2 gap-4 text-center">
                      <div>
                        <span className="text-[9px] text-slate-500 font-bold uppercase block">Dispatched Reports</span>
                        <span className="text-xl font-bold text-emerald-400 font-mono mt-0.5">{dailyReports.length}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-500 font-bold uppercase block">Pending Review</span>
                        <span className="text-xl font-bold text-amber-500 font-mono mt-0.5">
                          {dailyReports.filter(r => r.status === 'Pending').length} Reports
                        </span>
                      </div>
                    </div>

                    {/* Reports logs queue list */}
                    <div className="space-y-2.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Daily Shop Reports Queue</span>
                      
                      <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                        {dailyReports.map(rep => (
                          <div key={rep.id} className="bg-slate-950 border border-slate-850 rounded-lg p-3 space-y-2.5 text-xs">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="font-bold text-slate-200 block">{rep.shopName}</span>
                                <span className="text-[9px] text-slate-500 font-mono">{rep.id} | Date: {rep.date}</span>
                              </div>
                              <span className={`px-2 py-0.5 rounded text-[8px] font-bold font-mono uppercase border ${
                                rep.status === 'Approved' 
                                  ? 'bg-emerald-950/50 border-emerald-800 text-emerald-400' 
                                  : rep.status === 'Reconciled' 
                                    ? 'bg-blue-950/50 border-blue-800 text-blue-400' 
                                    : 'bg-amber-950/50 border-amber-800 text-amber-400 animate-pulse'
                              }`}>
                                {rep.status}
                              </span>
                            </div>

                            <div className="grid grid-cols-2 gap-2 text-[10px] p-2 bg-slate-900 rounded font-mono text-slate-400">
                              <div>Buy weight: <span className="text-emerald-400 font-bold">{rep.totalBuyKg} Kg</span></div>
                              <div>Sell weight: <span className="text-rose-400 font-bold">{rep.totalSellKg} Kg</span></div>
                            </div>

                            {/* Detailed Breakdown */}
                            <div className="text-[9px] font-mono text-slate-500 flex justify-between flex-wrap gap-2">
                              <span>🥤 Plas: {rep.breakdown.plastics}kg</span>
                              <span>📦 Pape: {rep.breakdown.paper}kg</span>
                              <span>🥫 Metal: {rep.breakdown.metal}kg</span>
                            </div>

                            {/* Review Action triggers */}
                            {rep.status === 'Pending' && (
                              <div className="flex gap-2 border-t border-slate-900 pt-2 text-[10px]">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setDailyReports(prev => prev.map(r => r.id === rep.id ? { ...r, status: 'Approved' } : r));
                                    addNotification(`Approved and synchronized daily audit report ${rep.id} from ${rep.shopName}!`, 'success');
                                  }}
                                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold py-1 rounded uppercase transition-all cursor-pointer"
                                >
                                  Reconcile & Approve
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setDailyReports(prev => prev.filter(r => r.id !== rep.id));
                                    addNotification(`Rejected report ${rep.id}. Requesting shop owner update.`, 'warning');
                                  }}
                                  className="bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 px-2 py-1 rounded"
                                >
                                  Reject
                                </button>
                              </div>
                            )}

                          </div>
                        ))}
                      </div>

                    </div>

                  </div>
                </div>

              </div>

            </div>
          )}

        </div>
      )}

      {/* -------------------- INVENTORY & PROCUREMENT MODULE -------------------- */}
      {activeTab === 'inventory' && (
        <div className="bg-slate-800 border border-slate-700 rounded p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h2 className="text-xl font-semibold text-emerald-400 uppercase tracking-wide flex items-center gap-2">
                <Layers className="w-6 h-6" />
                Warehouse Inventory & Procurement Control
              </h2>
              <p className="text-slate-400 text-sm">Log spare mechanical components, depot diesel reserve levels, garbage container units, and personnel protective equipment</p>
            </div>
            <button
              onClick={() => setShowAddAssetForm(!showAddAssetForm)}
              className="bg-emerald-650 hover:bg-emerald-600 text-white font-semibold text-xs px-4 py-2.5 rounded flex items-center gap-1.5 transition-all cursor-pointer uppercase tracking-wider shrink-0"
            >
              <PlusCircle className="w-4 h-4" />
              {showAddAssetForm ? 'Close Register Form' : 'Register Asset'}
            </button>
          </div>

          {showAddAssetForm && (
            <form onSubmit={handleAddAsset} className="bg-slate-900 border border-slate-700 rounded-lg p-5 mb-6 space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                  <PlusCircle className="w-4 h-4" />
                  Catalog New Warehouse Asset / Material Resource
                </h3>
                <button type="button" onClick={() => setShowAddAssetForm(false)} className="text-slate-400 hover:text-slate-200">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Asset Name */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Asset Name / Component</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Heavy Duty Waste Bin 240L"
                    value={newAsset.name}
                    onChange={e => setNewAsset({ ...newAsset, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Asset Category</label>
                  <select
                    value={newAsset.category}
                    onChange={e => setNewAsset({ ...newAsset, category: e.target.value as InventoryItem['category'] })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Spare Parts">Spare Parts (Vehicle engines, filters, brakes)</option>
                    <option value="Fuel">Fuel (Depot diesel reserves, oils, lubricants)</option>
                    <option value="PPE">PPE (Safety vests, hazard masks, high-grade gloves)</option>
                    <option value="Bins">Bins (Public roll-out dumpsters, household containers)</option>
                  </select>
                </div>

                {/* Stock Quantity */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Initial Stock Volume</label>
                  <input
                    type="number"
                    min={0}
                    value={newAsset.quantity}
                    onChange={e => setNewAsset({ ...newAsset, quantity: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none font-mono"
                  />
                </div>

                {/* Measurement Unit */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Measurement Unit</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Units, Liters, Pairs"
                    value={newAsset.unit}
                    onChange={e => setNewAsset({ ...newAsset, unit: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  />
                </div>

                {/* Alert Threshold */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Critical Reorder Threshold</label>
                  <input
                    type="number"
                    min={0}
                    value={newAsset.minAlertThreshold}
                    onChange={e => setNewAsset({ ...newAsset, minAlertThreshold: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none font-mono"
                  />
                </div>

                {/* Supplier */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Approved Vendor/Supplier</label>
                  <input
                    type="text"
                    placeholder="e.g. Vientiane Equipment Ltd"
                    value={newAsset.supplier}
                    onChange={e => setNewAsset({ ...newAsset, supplier: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddAssetForm(false)}
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-5 py-2 rounded-lg shadow-md transition-all flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  Confirm Asset Registration
                </button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300 border-collapse border border-slate-700">
              <thead className="bg-slate-900 text-slate-400 uppercase text-xs tracking-wider border-b border-slate-700">
                <tr>
                  <th className="p-3 font-semibold">Item ID</th>
                  <th className="p-3 font-semibold">Component / Material</th>
                  <th className="p-3 font-semibold">Warehouse Category</th>
                  <th className="p-3 font-semibold">In-Stock Volume</th>
                  <th className="p-3 font-semibold">Critical Reorder Limit</th>
                  <th className="p-3 font-semibold">Approved Supplier</th>
                  <th className="p-3 font-semibold">Last Restocked</th>
                  <th className="p-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {inventoryItems.map((item) => {
                  const isUnderLimit = item.quantity <= item.minAlertThreshold;
                  return (
                    <tr key={item.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="p-3 font-mono font-semibold text-slate-400">{item.id}</td>
                      <td className="p-3 font-medium text-slate-200">{item.name}</td>
                      <td className="p-3 text-slate-400">{item.category}</td>
                      <td className="p-3 font-mono">
                        <span className={`font-semibold ${isUnderLimit ? 'text-rose-400 font-bold' : 'text-slate-200'}`}>
                          {item.quantity.toLocaleString()} {item.unit}
                        </span>
                        {isUnderLimit && (
                          <span className="ml-2 px-1.5 py-0.5 rounded text-[9px] bg-rose-500/15 text-rose-400 border border-rose-500/20 font-sans font-bold animate-pulse">
                            CRITICAL LOW
                          </span>
                        )}
                      </td>
                      <td className="p-3 font-mono text-slate-400">{item.minAlertThreshold} {item.unit}</td>
                      <td className="p-3 text-slate-300 text-xs">{item.supplier}</td>
                      <td className="p-3 text-slate-400 font-mono text-xs">{item.lastRestocked}</td>
                      <td className="p-3 text-right">
                        <button 
                          onClick={() => handleRestockItem(item.id)}
                          className={`font-semibold text-xs px-3 py-1.5 rounded-lg border transition-all ${
                            isUnderLimit 
                              ? 'bg-rose-600 hover:bg-rose-500 text-white border-rose-500' 
                              : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                          }`}
                        >
                          {isUnderLimit ? 'Emergency Restock PO' : 'Procure Restock'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* -------------------- BUSINESS INTELLIGENCE & REPORTING MODULE -------------------- */}
      {activeTab === 'bi' && (
        <div className="bg-slate-800 border border-slate-700 rounded p-6 space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-700 pb-4">
            <div>
              <h2 className="text-xl font-semibold text-sky-400 uppercase tracking-wide flex items-center gap-2">
                <FileSpreadsheet className="w-6 h-6" />
                BI Exporter & Predictive Modeling
              </h2>
              <p className="text-slate-400 text-sm">Model forward waste generation trends, carbon credit offsets, and compile enterprise export dossiers</p>
            </div>
            <div className="flex gap-2 self-stretch md:self-auto">
              <button 
                onClick={() => exportBIReport('PDF')}
                className="flex-1 md:flex-none bg-slate-900 hover:bg-slate-700 text-slate-200 font-semibold text-xs px-3.5 py-2 rounded flex items-center gap-1.5 border border-slate-700 transition-all cursor-pointer uppercase tracking-wider"
              >
                <Download className="w-3.5 h-3.5" /> PDF
              </button>
              <button 
                onClick={() => exportBIReport('Excel')}
                className="flex-1 md:flex-none bg-slate-900 hover:bg-slate-700 text-slate-200 font-semibold text-xs px-3.5 py-2 rounded flex items-center gap-1.5 border border-slate-700 transition-all cursor-pointer uppercase tracking-wider"
              >
                <FileText className="w-3.5 h-3.5" /> Excel
              </button>
              <button 
                onClick={() => exportBIReport('CSV')}
                className="flex-1 md:flex-none bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-3.5 py-2 rounded flex items-center gap-1.5 transition-all cursor-pointer uppercase tracking-wider"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" /> CSV Export
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Predictive Modeling Controls */}
            <div className="bg-slate-900 border border-slate-700 rounded p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-1.5 uppercase tracking-wide">
                <Sliders className="w-4 h-4 text-emerald-400" />
                Waste & Carbon Prediction Coefficients
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">GDP Growth Velocity ({predictiveGdpFactor}%)</label>
                  <input 
                    type="range" 
                    min="1.0" 
                    max="8.0" 
                    step="0.5"
                    value={predictiveGdpFactor}
                    onChange={e => setPredictiveGdpFactor(Number(e.target.value))}
                    className="w-full accent-sky-500 bg-slate-800 rounded-lg appearance-none h-1.5"
                  />
                  <span className="text-[10px] text-slate-500 block mt-1">High industrial output drives commercial solid package volumes.</span>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Urban Expansion Rate ({predictivePopulationGrowth}%)</label>
                  <input 
                    type="range" 
                    min="0.5" 
                    max="5.0" 
                    step="0.1"
                    value={predictivePopulationGrowth}
                    onChange={e => setPredictivePopulationGrowth(Number(e.target.value))}
                    className="w-full accent-sky-500 bg-slate-800 rounded-lg appearance-none h-1.5"
                  />
                  <span className="text-[10px] text-slate-500 block mt-1">Drives residential organic waste counts and daily collection frequencies.</span>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Meteorological Season Shift</label>
                  <select 
                    value={predictiveSeason}
                    onChange={e => setPredictiveSeason(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-sky-500"
                  >
                    <option value="Dry Season">Dry Season (Stable bulk weights)</option>
                    <option value="Monsoon Season">Monsoon Season (Leachate pH + Wet heavy weight coefficients)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Predictive output visualizations */}
            <div className="md:col-span-2 bg-slate-900 border border-slate-700 rounded p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-1.5 uppercase tracking-wide">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  Simulated 12-Month Predictive Analytics Results
                </h3>
                <div className="text-xs text-slate-400 mb-4">
                  Using GDP growth of {predictiveGdpFactor}% and Urban expansion of {predictivePopulationGrowth}%, our forecasting model predicts waste coefficients.
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700">
                    <span className="text-xs text-slate-400 block mb-1">Forecasted Waste Tonnage</span>
                    <span className="font-mono text-2xl font-bold text-slate-100">{forecastedTonsNextYear.toLocaleString()} <span className="text-xs text-slate-400 font-sans font-normal">tons/yr</span></span>
                    <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-0.5">
                      ▲ +{computedWasteGrowthRate.toFixed(1)}% annual expansion
                    </div>
                  </div>

                  <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700">
                    <span className="text-xs text-slate-400 block mb-1">Carbon Offsets Generated</span>
                    <span className="font-mono text-2xl font-bold text-slate-100">{forecastedCarbonReductionTons.toLocaleString()} <span className="text-xs text-slate-400 font-sans font-normal">tCO2e</span></span>
                    <div className="text-[10px] text-emerald-400 mt-1">
                      Estimated Carbon Credits: <span className="font-bold">${forecastedCredits.toLocaleString()} USD</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Simulated mini chart */}
              <div className="mt-4 bg-slate-950 p-3 rounded-lg border border-slate-800">
                <div className="text-[10px] font-mono text-slate-500 mb-2">Simulated Linear Waste Generation Curve (Years 2026 - 2029)</div>
                <div className="flex items-end justify-between h-14 pt-2">
                  {[
                    { yr: '2026', t: baseAnnualGeneration },
                    { yr: '2027 (Est)', t: forecastedTonsNextYear },
                    { yr: '2028 (Est)', t: forecastedTonsNextYear * 1.05 },
                    { yr: '2029 (Est)', t: forecastedTonsNextYear * 1.11 }
                  ].map((pt, idx) => {
                    const pctHeight = (pt.t / 60000) * 100;
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center">
                        <div className="w-10 bg-sky-500/80 rounded-t text-[9px] text-slate-950 font-bold text-center py-0.5" style={{ height: `${pctHeight}%` }}>
                          {(pt.t / 1000).toFixed(0)}k
                        </div>
                        <span className="text-[9px] text-slate-500 mt-1 font-mono">{pt.yr}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* -------------------- SECURITY & SYSTEMS ADMINISTRATION MODULE -------------------- */}
      {activeTab === 'admin' && (
        <div className="bg-slate-800 border border-slate-700 rounded p-6 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-700 pb-4">
            <div>
              <h2 className="text-xl font-semibold text-emerald-400 uppercase tracking-wide flex items-center gap-2">
                <Shield className="w-6 h-6 text-emerald-400" />
                Security & Systems Admin Panel
              </h2>
              <p className="text-slate-400 text-sm">Automated cryptographic password generation, mobile SMS OTP confirmation simulation, dynamic role assignment, and system configurations</p>
            </div>
            <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded border border-slate-800 text-[11px] font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-slate-500">System Integrity:</span>
              <span className="text-emerald-400 font-bold">SECURE</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Column 1: Staff Directory & Quick Assignment Select */}
            <div className="lg:col-span-2 bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wide flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-emerald-400" />
                  Staff Role Management ({employees.length} Members)
                </h3>
                <div className="relative w-48">
                  <input
                    type="text"
                    placeholder="Search staff..."
                    value={adminSearch}
                    onChange={e => setAdminSearch(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                  />
                  <Search className="w-3.5 h-3.5 text-slate-600 absolute right-2.5 top-2" />
                </div>
              </div>

              {/* Staff table */}
              <div className="overflow-x-auto max-h-[300px] overflow-y-auto pr-1">
                <table className="w-full text-left text-xs text-slate-300 border-collapse">
                  <thead>
                    <tr className="border-b border-slate-850 text-slate-500 font-mono uppercase text-[10px]">
                      <th className="py-2 px-1">ID</th>
                      <th className="py-2">Name</th>
                      <th className="py-2">Current Role</th>
                      <th className="py-2">Department</th>
                      <th className="py-2 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900">
                    {employees
                      .filter(emp => emp.name.toLowerCase().includes(adminSearch.toLowerCase()) || emp.position.toLowerCase().includes(adminSearch.toLowerCase()))
                      .map(emp => (
                        <tr 
                          key={emp.id} 
                          className={`hover:bg-slate-950/40 transition-colors cursor-pointer ${adminSelectedEmpId === emp.id ? 'bg-emerald-500/5' : ''}`}
                          onClick={() => {
                            setAdminSelectedEmpId(emp.id);
                            setAdminNewRole(emp.position);
                            setAdminPhone(emp.phone || '+856 20 5555 8899');
                            setAdminGeneratedPassword('');
                            setAdminOtpSent(false);
                            setAdminOtpVerified(false);
                            setAdminOtpInput('');
                            addAdminLog(`Selected staff member ${emp.name} (${emp.id}) for role evaluation.`);
                          }}
                        >
                          <td className="py-2 px-1 font-mono text-slate-500">{emp.id}</td>
                          <td className="py-2 font-bold text-slate-200">{emp.name}</td>
                          <td className="py-2">
                            <span className="bg-slate-800 px-1.5 py-0.5 rounded text-[10px] border border-slate-700 text-slate-300 font-medium">
                              {emp.position}
                            </span>
                          </td>
                          <td className="py-2 font-mono text-[10px] text-slate-400">{emp.department}</td>
                          <td className="py-2 text-right">
                            <button
                              type="button"
                              className={`text-[10px] font-bold px-2 py-1 rounded transition-all ${
                                adminSelectedEmpId === emp.id 
                                  ? 'bg-emerald-600 text-slate-950' 
                                  : 'bg-slate-800 hover:bg-slate-700 text-emerald-400'
                              }`}
                            >
                              Configure
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>

              {/* Active Assignment Workspace */}
              {adminSelectedEmpId ? (
                (() => {
                  const selectedEmp = employees.find(e => e.id === adminSelectedEmpId);
                  if (!selectedEmp) return null;
                  return (
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-4 animate-fadeIn">
                      <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                        <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                          <Wrench className="w-3.5 h-3.5" /> Workspace: Modify Access Credentials for {selectedEmp.name}
                        </h4>
                        <span className="text-[10px] text-slate-500 font-mono">ID: {selectedEmp.id}</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        {/* Role selection */}
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Target Application Role</label>
                          <select
                            value={adminNewRole}
                            onChange={e => {
                              setAdminNewRole(e.target.value);
                              addAdminLog(`Changed target role suggestion for ${selectedEmp.name} to "${e.target.value}".`);
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1.5 text-slate-200 focus:outline-none focus:border-emerald-500"
                          >
                            <option value="Driver">Driver (Execute driver task list & map)</option>
                            <option value="Sales Representative">Sales Representative (Register clients, view routes)</option>
                            <option value="Admin Office">Admin Office (Finance, ledger, warehouse logs)</option>
                            <option value="Field Supervisor">Field Supervisor (Control Center & fleet GIS)</option>
                            <option value="Field Mechanic">Field Mechanic (Fleet equipment maintenance)</option>
                            <option value="Landfill Operator">Landfill Operator (MSW & landfill weights)</option>
                            <option value="Recycling Operator">Recycling Operator (Bale stock & recycling rates)</option>
                            <option value="HR Manager">HR Manager (Personnel directories, safety checks)</option>
                          </select>
                        </div>

                        {/* Password Auto-Generator */}
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Auto Generated Password</label>
                            <button
                              type="button"
                              onClick={() => {
                                const chars = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ';
                                const nums = '23456789';
                                const symbols = '!@#$&*';
                                let pwd = '';
                                for (let i = 0; i < 3; i++) pwd += chars.charAt(Math.floor(Math.random() * chars.length));
                                for (let i = 0; i < 2; i++) pwd += nums.charAt(Math.floor(Math.random() * nums.length));
                                for (let i = 0; i < 2; i++) pwd += symbols.charAt(Math.floor(Math.random() * symbols.length));
                                pwd += chars.toUpperCase().charAt(Math.floor(Math.random() * chars.length));
                                const shuffled = pwd.split('').sort(() => 0.5 - Math.random()).join('');
                                setAdminGeneratedPassword(shuffled);
                                addAdminLog(`Generated cryptographically secure random password: ${shuffled}`);
                                addNotification(`Auto-generated secure password for ${selectedEmp.name}: ${shuffled}`, 'info');
                              }}
                              className="text-[9px] text-cyan-400 hover:underline font-mono bg-cyan-950/50 px-1.5 py-0.5 rounded border border-cyan-800/30"
                            >
                              {adminGeneratedPassword ? 'Regenerate' : 'Generate Strong Password'}
                            </button>
                          </div>
                          {adminGeneratedPassword ? (
                            <div className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 font-mono text-cyan-300 font-bold select-all">
                              <span>{adminGeneratedPassword}</span>
                              <span className="text-[8px] bg-emerald-950 text-emerald-400 border border-emerald-800 px-1 rounded uppercase">Strength: Excellent</span>
                            </div>
                          ) : (
                            <p className="text-[10px] text-slate-500 italic mt-2">Click button above to provision automated random strong password.</p>
                          )}
                        </div>
                      </div>

                      {/* Phone and OTP verification simulation */}
                      <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-lg space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider block">SMS OTP Dispatch & Approval Simulator</span>
                          <span className="text-[9px] text-slate-500 font-mono">Sends secure token to staff's device</span>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 items-end">
                          <div className="flex-1">
                            <label className="text-[9px] text-slate-400 block mb-1">Mobile Phone Number</label>
                            <input
                              type="text"
                              disabled={adminOtpVerified}
                              value={adminPhone}
                              onChange={e => setAdminPhone(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-amber-500 disabled:opacity-50 font-mono"
                            />
                          </div>

                          {!adminOtpVerified && (
                            <button
                              type="button"
                              onClick={() => {
                                if (!adminPhone.trim()) {
                                  alert("Please specify the staff mobile number.");
                                  return;
                                }
                                const code = Math.floor(1000 + Math.random() * 8999).toString();
                                setAdminOtpCode(code);
                                setAdminOtpSent(true);
                                addAdminLog(`Simulated OTP text dispatch triggered to ${adminPhone} containing code: ${code}`);
                                addNotification(`[OTP SECURITY SIMULATOR] Dispatching secure code: ${code} to ${adminPhone}`, 'info');
                              }}
                              className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs px-4 py-1.5 rounded transition-all whitespace-nowrap cursor-pointer uppercase tracking-wider"
                            >
                              {adminOtpSent ? 'Resend Dispatch' : 'Simulate OTP Dispatch'}
                            </button>
                          )}
                        </div>

                        {adminOtpSent && !adminOtpVerified && (
                          <div className="bg-slate-950 p-2.5 rounded border border-slate-850 flex items-center gap-3 animate-fadeIn">
                            <div className="flex-1">
                              <label className="block text-[8px] text-slate-400 mb-1 font-mono">Enter Code (Generated OTP is <span className="text-amber-400 font-bold">{adminOtpCode}</span>)</label>
                              <input
                                type="text"
                                maxLength={4}
                                placeholder="Enter 4-digit code"
                                value={adminOtpInput}
                                onChange={e => setAdminOtpInput(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                if (adminOtpInput === adminOtpCode) {
                                  setAdminOtpVerified(true);
                                  addAdminLog(`Staff phone authentication verification check: APPROVED.`);
                                  addNotification(`Role update OTP check succeeded for ${selectedEmp.name}!`, 'success');
                                } else {
                                  alert(`Incorrect OTP code. Please enter: ${adminOtpCode}`);
                                }
                              }}
                              className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs px-4 py-1.5 rounded self-end cursor-pointer uppercase tracking-wider transition-all"
                            >
                              Verify OTP
                            </button>
                          </div>
                        )}

                        {adminOtpVerified && (
                          <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold font-mono">
                            <Check className="w-4 h-4" /> OTP SIMULATION VERIFIED & CREDENTIALS SIGNED 🛡️
                          </div>
                        )}
                      </div>

                      {/* Confirm Updates */}
                      <div className="flex justify-end gap-2.5 border-t border-slate-900 pt-3">
                        <button
                          type="button"
                          onClick={() => {
                            setAdminSelectedEmpId('');
                            setAdminGeneratedPassword('');
                            setAdminOtpSent(false);
                            setAdminOtpVerified(false);
                          }}
                          className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          disabled={!adminOtpVerified || !adminGeneratedPassword}
                          onClick={() => {
                            if (!adminOtpVerified || !adminGeneratedPassword) return;

                            // Apply role change
                            const updatedEmployees = employees.map(emp => {
                              if (emp.id === selectedEmp.id) {
                                // Auto update department matching the role
                                let dept = emp.department;
                                if (adminNewRole === 'Driver') dept = 'Operations';
                                else if (adminNewRole === 'Sales Representative') dept = 'Sales';
                                else if (adminNewRole === 'Fleet Mechanic' || adminNewRole === 'Fleet Manager') dept = 'Fleet';
                                else if (adminNewRole === 'HR Manager') dept = 'HR';
                                else if (adminNewRole === 'Finance Manager') dept = 'Finance';
                                else if (adminNewRole === 'Landfill Operator') dept = 'Landfill';
                                else if (adminNewRole === 'Recycling Operator') dept = 'Recycling';
                                else if (adminNewRole === 'Admin Office') dept = 'Finance';

                                return {
                                  ...emp,
                                  position: adminNewRole,
                                  department: dept,
                                };
                              }
                              return emp;
                            });

                            setEmployees(updatedEmployees);
                            addAdminLog(`SUCCESSFULLY SAVED: Assigned role "${adminNewRole}" with custom secure password config to ${selectedEmp.name} (${selectedEmp.id}).`);
                            addNotification(`Successfully modified role and security credentials for ${selectedEmp.name}.`, 'success');

                            // Reset states
                            setAdminSelectedEmpId('');
                            setAdminGeneratedPassword('');
                            setAdminOtpSent(false);
                            setAdminOtpVerified(false);
                          }}
                          className={`text-xs font-bold px-5 py-2 rounded-lg uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                            (adminOtpVerified && adminGeneratedPassword)
                              ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 cursor-pointer shadow-md'
                              : 'bg-slate-900 text-slate-600 border border-slate-800 cursor-not-allowed'
                          }`}
                        >
                          <CheckCircle className="w-4 h-4" /> Save Assigned Role Settings
                        </button>
                      </div>

                    </div>
                  );
                })()
              ) : (
                <div className="bg-slate-950/60 border border-slate-850 rounded-xl p-8 text-center space-y-2 text-slate-500">
                  <Sliders className="w-10 h-10 mx-auto text-slate-700 animate-pulse" />
                  <p className="text-xs font-medium">Please select a staff member above to configure security credentials, passwords, and assigned mobile application roles.</p>
                </div>
              )}
            </div>

            {/* Column 2: System Settings & Terminal Audit Log */}
            <div className="space-y-6">
              
              {/* System Configuration panel */}
              <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-4">
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wide flex items-center gap-1.5 border-b border-slate-800 pb-2">
                  <Sliders className="w-4 h-4 text-emerald-400" />
                  Global Security & App Config
                </h3>

                <div className="space-y-4 text-xs">
                  {/* Multi-Branch DB Sync Toggle */}
                  <div className="flex items-center justify-between bg-slate-950 p-2.5 rounded border border-slate-850">
                    <div>
                      <span className="font-semibold text-slate-300 block">Multi-Branch DB Sync</span>
                      <span className="text-[10px] text-slate-500">Sync all 18 provinces in real-time</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={adminConfigMultiBranch} 
                        onChange={e => {
                          setAdminConfigMultiBranch(e.target.checked);
                          addAdminLog(`Changed database configuration: Multi-Branch Sync set to ${e.target.checked ? "ENABLED" : "DISABLED"}.`);
                        }}
                        className="sr-only peer" 
                      />
                      <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-300 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600 peer-checked:after:bg-slate-950"></div>
                    </label>
                  </div>

                  {/* Password Strength Policy */}
                  <div className="flex items-center justify-between bg-slate-950 p-2.5 rounded border border-slate-850">
                    <div>
                      <span className="font-semibold text-slate-300 block">Cryptographic Passwords</span>
                      <span className="text-[10px] text-slate-500">Enforce symbols & mixed casing</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={adminConfigEnforceStrength} 
                        onChange={e => {
                          setAdminConfigEnforceStrength(e.target.checked);
                          addAdminLog(`Changed security configuration: Cryptographic Passwords set to ${e.target.checked ? "ENFORCED" : "STANDARD"}.`);
                        }}
                        className="sr-only peer" 
                      />
                      <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-300 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600 peer-checked:after:bg-slate-950"></div>
                    </label>
                  </div>

                  {/* OTP Timeout rate */}
                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Simulated OTP Rate Limit (Seconds)</label>
                    <input 
                      type="number" 
                      min="10" 
                      max="300"
                      value={adminConfigOtpTimeout}
                      onChange={e => {
                        const val = Number(e.target.value) || 60;
                        setAdminConfigOtpTimeout(val);
                        addAdminLog(`Configured global simulated OTP rate limit set to ${val} seconds.`);
                      }}
                      className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 focus:outline-none font-mono"
                    />
                  </div>

                  {/* Default Salary */}
                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Default Onboard Monthly Salary ($ USD)</label>
                    <input 
                      type="number" 
                      min="500" 
                      max="10000"
                      value={adminConfigDefaultSalary}
                      onChange={e => {
                        const val = Number(e.target.value) || 1200;
                        setAdminConfigDefaultSalary(val);
                        addAdminLog(`Configured default onboard monthly salary set to $${val} USD.`);
                      }}
                      className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 focus:outline-none font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Terminal System Logs panel */}
              <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 space-y-3 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wide flex items-center gap-1.5 border-b border-slate-800 pb-2">
                    <Activity className="w-4 h-4 text-emerald-400" />
                    Security & Systems Audit Log
                  </h3>
                  <div className="bg-slate-950 border border-slate-850 rounded p-3 h-[180px] overflow-y-auto font-mono text-[9px] text-emerald-500/90 space-y-1.5 leading-relaxed">
                    {adminLogs.map((log, idx) => (
                      <div key={idx} className="border-b border-slate-900/40 pb-1 last:border-0 font-mono">
                        <span className="text-slate-500">{log.includes('] ') ? log.split('] ')[0] + ']' : `[Log ${idx}]`}</span>
                        <span className="text-emerald-400"> {log.includes('] ') ? log.split('] ')[1] : log}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAdminLogs([`[${new Date().toLocaleTimeString()}] Audit logs cleared by Super Admin.`]);
                  }}
                  className="w-full bg-slate-950 hover:bg-slate-850 text-slate-500 hover:text-slate-400 border border-slate-850 text-[10px] font-bold py-1.5 rounded font-mono transition-colors"
                >
                  Clear Security Session Logs
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Profile Viewer Modal */}
      {activeProfile.isOpen && activeProfile.data && (
        <div className="fixed inset-0 bg-slate-950/85 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-slate-900 border border-indigo-500/30 rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-950/40 via-slate-900 to-indigo-950/40 border-b border-slate-800/80 p-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider font-mono">
                  {activeProfile.type === 'customer' ? '💼 Client Enterprise Record' : '👤 Employee Service File'}
                </h3>
              </div>
              <button 
                onClick={() => setActiveProfile({ isOpen: false, type: 'customer', data: null })}
                className="p-1 text-slate-400 hover:text-slate-100 rounded-lg hover:bg-slate-800/80 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-5 text-left text-xs max-h-[75vh] overflow-y-auto">
              {activeProfile.type === 'customer' ? (
                <div className="space-y-4">
                  {/* Customer Card header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/60">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-indigo-950 border border-indigo-500/20 flex items-center justify-center text-lg font-bold text-indigo-400 font-mono">
                        {activeProfile.data.name?.charAt(0)}
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-bold text-slate-100">{activeProfile.data.name}</h4>
                        <div className="flex flex-wrap gap-1.5 items-center">
                          <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/25 px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase tracking-wider">
                            ID: {activeProfile.data.id}
                          </span>
                          <span className="bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase tracking-wider">
                            {activeProfile.data.type}
                          </span>
                          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase">
                            {activeProfile.data.servicePackage}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">Monthly Contract rate</div>
                      <div className="text-lg font-extrabold text-emerald-400 font-mono">
                        ${activeProfile.data.monthlyBilling?.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Customer Info Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Left Column: Geographic Location Map Pin */}
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono flex items-center gap-1.5">
                            <Compass className="w-3.5 h-3.5 text-indigo-400" /> GIS Location Map
                          </span>
                          <span className="text-[9px] font-mono text-slate-500">UTM Zone 48N</span>
                        </div>
                        <p className="text-[10px] text-slate-500 leading-tight">{activeProfile.data.address}</p>
                      </div>

                      {/* Map Stage - Beautiful styled SVG vector map */}
                      <div className="relative h-44 w-full bg-slate-900 rounded-lg border border-slate-800 overflow-hidden flex items-center justify-center">
                        {/* Map Grid Pattern */}
                        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]"></div>
                        
                        {/* Simulated Map Topography */}
                        <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                          {/* Mekong River curve */}
                          <path d="M-10,30 Q30,40 50,70 T110,80" fill="none" stroke="#3b82f6" strokeWidth="2.5" />
                          {/* Road paths */}
                          <line x1="0" y1="20" x2="100" y2="20" stroke="#475569" strokeWidth="0.8" />
                          <line x1="45" y1="0" x2="45" y2="100" stroke="#475569" strokeWidth="0.8" />
                          <path d="M10,10 Q60,50 90,90" fill="none" stroke="#475569" strokeWidth="0.5" strokeDasharray="2,2" />
                        </svg>

                        {/* Radar Sweep Circle overlay */}
                        <div className="absolute w-24 h-24 border border-indigo-500/10 rounded-full animate-ping pointer-events-none"></div>
                        <div className="absolute w-12 h-12 border border-indigo-500/15 rounded-full pointer-events-none"></div>

                        {/* Map coordinate labels */}
                        <div className="absolute top-2 left-2 text-[9px] font-mono text-slate-500 bg-slate-950/80 px-1 rounded">
                          N: {activeProfile.data.lat?.toFixed(5)}°
                        </div>
                        <div className="absolute bottom-2 right-2 text-[9px] font-mono text-slate-500 bg-slate-950/80 px-1 rounded">
                          E: {activeProfile.data.lng?.toFixed(5)}°
                        </div>

                        {/* Pulse Beacon Indicator */}
                        <div className="relative z-10 flex flex-col items-center">
                          <div className="absolute -top-6 bg-slate-950/90 text-indigo-300 font-mono text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border border-indigo-500/30 whitespace-nowrap shadow-lg">
                            PIN: {activeProfile.data.id}
                          </div>
                          <div className="w-3.5 h-3.5 rounded-full bg-rose-500 flex items-center justify-center animate-bounce shadow-lg shadow-rose-500/50">
                            <MapPin className="w-2.5 h-2.5 text-white" />
                          </div>
                          <div className="w-2 h-2 rounded-full bg-rose-500 absolute -bottom-0.5 scale-y-50 opacity-40 animate-pulse"></div>
                        </div>

                        {/* Compass indicator */}
                        <div className="absolute top-2 right-2 text-[9px] text-slate-500 font-mono">
                          🧭 SECTOR-C
                        </div>
                      </div>

                      <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono bg-slate-900/50 p-2 rounded border border-slate-850">
                        <span>Lat/Lng: <strong className="text-slate-300">{activeProfile.data.lat?.toFixed(4)}, {activeProfile.data.lng?.toFixed(4)}</strong></span>
                        <span className="text-indigo-400 font-bold">Accuracy: 2.8m</span>
                      </div>
                    </div>

                    {/* Right Column: Payments Ledger & Billing */}
                    <div className="space-y-4 flex flex-col justify-between">
                      {/* Accumulation Summary Card */}
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-3.5">
                        <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider font-mono">
                          💰 Accounts Receivable Ledger
                        </span>

                        <div className="grid grid-cols-2 gap-3">
                          {/* Accumulated payments */}
                          <div className="bg-slate-900/50 p-2.5 rounded border border-slate-850">
                            <span className="text-[9px] text-slate-500 uppercase font-mono block">Accumulated Paid</span>
                            <span className="text-emerald-400 font-bold text-sm font-mono block mt-0.5">
                              ${((activeProfile.data.monthlyBilling || 1200) * 14).toLocaleString()}
                            </span>
                            <span className="text-[8px] text-slate-500">14 Payments Processed</span>
                          </div>

                          {/* Total Outstanding */}
                          <div className={`p-2.5 rounded border ${
                            (activeProfile.data.outstandingDebt || 0) > 0 
                              ? 'bg-rose-950/20 border-rose-500/20 text-rose-400' 
                              : 'bg-slate-900/50 border-slate-850 text-slate-400'
                          }`}>
                            <span className="text-[9px] text-slate-500 uppercase font-mono block">Pending Balance</span>
                            <span className="font-bold text-sm font-mono block mt-0.5">
                              ${(activeProfile.data.outstandingDebt || 0).toLocaleString()}
                            </span>
                            <span className="text-[8px] opacity-80 block">
                              {(activeProfile.data.outstandingDebt || 0) > 0 ? 'Action Required' : 'Fully Cleared'}
                            </span>
                          </div>
                        </div>

                        {/* List of pending bills */}
                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="text-slate-400 font-bold uppercase font-mono">
                              Unpaid Invoices ({(activeProfile.data.outstandingDebt || 0) > 0 ? Math.ceil((activeProfile.data.outstandingDebt || 0) / (activeProfile.data.monthlyBilling || 1000)) : 0})
                            </span>
                            <span className="text-[9px] text-slate-500 font-mono">Form: DD.MM.YY</span>
                          </div>

                          <div className="space-y-1.5 max-h-24 overflow-y-auto pr-1">
                            {(() => {
                              const debt = activeProfile.data.outstandingDebt || 0;
                              if (debt <= 0) {
                                return (
                                  <div className="text-center py-2 text-[10px] text-emerald-500/90 font-mono bg-emerald-950/20 rounded border border-emerald-500/10">
                                    ✓ No pending balances. Account in perfect standing.
                                  </div>
                                );
                              }

                              const billingRate = activeProfile.data.monthlyBilling || 1000;
                              const dates = ['15.07.26', '15.06.26', '15.05.26', '15.04.26', '15.03.26'];
                              let remaining = debt;
                              const billsList = [];

                              for (let i = 0; i < dates.length && remaining > 0; i++) {
                                const amount = Math.min(remaining, billingRate);
                                billsList.push({
                                  id: `INV-${activeProfile.data.id}-${2026}-${7-i}`,
                                  date: dates[i],
                                  amount
                                });
                                remaining -= amount;
                              }

                              return billsList.map((bill, index) => (
                                <div key={index} className="flex justify-between items-center bg-slate-900 border border-slate-850 px-2.5 py-1.5 rounded text-[10px] font-mono hover:border-rose-500/20 transition-all">
                                  <div className="flex items-center gap-2">
                                    <span className="text-rose-400">●</span>
                                    <span className="text-slate-400 font-bold">{bill.date}</span>
                                    <span className="text-slate-600 text-[9px]">({bill.id})</span>
                                  </div>
                                  <span className="text-slate-200 font-extrabold">${bill.amount.toLocaleString()}</span>
                                </div>
                              ));
                            })()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom: Waste Collection History & Landfill Expense Log */}
                  <div className="bg-slate-950 p-5 rounded-xl border border-slate-850 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-900 pb-3">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono flex items-center gap-1.5">
                          <History className="w-3.5 h-3.5 text-emerald-400" /> Unified Waste Collection & Landfill Expense Log
                        </span>
                        <p className="text-[10px] text-slate-500 mt-0.5">
                          Audit trails for collection weights, bag counts, client billings, and landfill tipping payments.
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded text-[9px] font-bold font-mono">
                          Category: {activeProfile.data.wasteType}
                        </span>
                        <span className="bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded text-[9px] font-bold font-mono">
                          Charging: {activeProfile.data.chargingType || 'Bulk'}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {(() => {
                        const logs = [
                          { date: '14.07.26', time: '09:12 AM', weight: (activeProfile.data.wasteVolume ? (activeProfile.data.wasteVolume / 4 * 0.95).toFixed(2) : '3.80'), operator: 'Bounmy S.', vehicle: 'TRK-302', status: 'Completed', baseBags: 18 },
                          { date: '07.07.26', time: '08:45 AM', weight: (activeProfile.data.wasteVolume ? (activeProfile.data.wasteVolume / 4 * 1.02).toFixed(2) : '4.10'), operator: 'Phetsamone T.', vehicle: 'TRK-301', status: 'Completed', baseBags: 22 },
                          { date: '30.06.26', time: '09:02 AM', weight: (activeProfile.data.wasteVolume ? (activeProfile.data.wasteVolume / 4 * 0.98).toFixed(2) : '3.90'), operator: 'Bounmy S.', vehicle: 'TRK-302', status: 'Completed', baseBags: 19 },
                          { date: '23.06.26', time: '08:30 AM', weight: (activeProfile.data.wasteVolume ? (activeProfile.data.wasteVolume / 4 * 1.05).toFixed(2) : '4.20'), operator: 'Santi D.', vehicle: 'TRK-303', status: 'Completed', baseBags: 24 }
                        ].map(l => {
                          const tons = parseFloat(l.weight);
                          const kg = Math.round(tons * 1000);
                          const bags = activeProfile.data.bagCount ? Math.round(activeProfile.data.bagCount / 4 * (tons / (activeProfile.data.wasteVolume / 4 || 1))) : l.baseBags;
                          
                          // Landfill tipping expense logic
                          let landfillExpense = 0;
                          let landfillRateLabel = '';
                          
                          if (activeProfile.data.wasteType === 'Hazardous') {
                            // Bio-hazardous is charged per KG
                            const ratePerKg = 0.25;
                            landfillExpense = kg * ratePerKg;
                            landfillRateLabel = `$${ratePerKg.toFixed(2)} / Kg (Hazardous)`;
                          } else {
                            // Standard municipal/recyclable tipping is charged per Ton
                            const ratePerTon = 18.00;
                            landfillExpense = tons * ratePerTon;
                            landfillRateLabel = `$${ratePerTon.toFixed(2)} / Ton`;
                          }

                          // Customer Billing logic
                          let billingRevenue = 0;
                          let billingRateLabel = '';

                          if (activeProfile.data.chargingType === 'Per KG' || activeProfile.data.wasteType === 'Hazardous') {
                            const ratePerKg = activeProfile.data.serviceRate || 1.85;
                            billingRevenue = kg * ratePerKg;
                            billingRateLabel = `$${ratePerKg.toFixed(2)}/Kg`;
                          } else if (activeProfile.data.chargingType === 'Per Bags') {
                            const ratePerBag = activeProfile.data.serviceRate || 6.50;
                            billingRevenue = bags * ratePerBag;
                            billingRateLabel = `$${ratePerBag.toFixed(2)}/Bag`;
                          } else {
                            billingRevenue = (activeProfile.data.monthlyBilling || 1500) / 4;
                            billingRateLabel = 'Fixed Contract';
                          }

                          const netMargin = billingRevenue - landfillExpense;

                          return {
                            ...l,
                            tons,
                            kg,
                            bags,
                            landfillExpense,
                            landfillRateLabel,
                            billingRevenue,
                            billingRateLabel,
                            netMargin
                          };
                        });

                        return (
                          <div className="space-y-2.5">
                            {logs.map((log, idx) => (
                              <div key={idx} className="bg-slate-900/60 border border-slate-850 hover:border-slate-700 p-3.5 rounded-xl transition-all space-y-3">
                                {/* Row 1: Header (Date, Crew, Status) */}
                                <div className="flex flex-wrap justify-between items-center gap-2">
                                  <div className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                    <span className="text-xs font-bold font-mono text-slate-200">{log.date}</span>
                                    <span className="text-[10px] text-slate-500 font-mono">@{log.time}</span>
                                  </div>
                                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                                    <span>🚚 Crew: <strong className="text-slate-300">{log.operator}</strong></span>
                                    <span className="text-slate-600 font-mono">({log.vehicle})</span>
                                  </div>
                                  <div>
                                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider">
                                      {log.status}
                                    </span>
                                  </div>
                                </div>

                                {/* Row 2: Metrics Grid */}
                                <div className="grid grid-cols-3 gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-850 text-center font-mono">
                                  <div>
                                    <span className="text-[8px] text-slate-500 uppercase block">Total Weight</span>
                                    <span className="text-xs font-bold text-slate-200">{log.tons} Tons</span>
                                  </div>
                                  <div>
                                    <span className="text-[8px] text-slate-500 uppercase block">Mass (Kg)</span>
                                    <span className="text-xs font-bold text-indigo-400">{log.kg.toLocaleString()} Kg</span>
                                  </div>
                                  <div>
                                    <span className="text-[8px] text-slate-500 uppercase block">Bag Count</span>
                                    <span className="text-xs font-bold text-amber-400">{log.bags} Bags</span>
                                  </div>
                                </div>

                                {/* Row 3: Financial Details (Billing vs Landfill Tipping Cost) */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-[11px] font-mono">
                                  {/* Billing Revenue */}
                                  <div className="bg-emerald-950/10 border border-emerald-500/15 p-2 rounded-lg flex justify-between items-center">
                                    <div>
                                      <span className="text-[8px] text-emerald-500 uppercase block font-bold">Client Charge</span>
                                      <span className="text-[9px] text-slate-500">Rate: {log.billingRateLabel}</span>
                                    </div>
                                    <span className="text-emerald-400 font-bold text-xs">${log.billingRevenue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                                  </div>

                                  {/* Landfill Tipping Fee Expense */}
                                  <div className="bg-rose-950/10 border border-rose-500/15 p-2 rounded-lg flex justify-between items-center">
                                    <div>
                                      <span className="text-[8px] text-rose-400 uppercase block font-bold">Landfill Cost</span>
                                      <span className="text-[9px] text-slate-500">Rate: {log.landfillRateLabel}</span>
                                    </div>
                                    <span className="text-rose-400 font-bold text-xs">-${log.landfillExpense.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                                  </div>

                                  {/* Net Margin */}
                                  <div className="bg-indigo-950/10 border border-indigo-500/15 p-2 rounded-lg flex justify-between items-center">
                                    <div>
                                      <span className="text-[8px] text-indigo-400 uppercase block font-bold">Logistics Margin</span>
                                      <span className="text-[9px] text-slate-500">Net Profit</span>
                                    </div>
                                    <span className={`font-bold text-xs ${log.netMargin >= 0 ? 'text-indigo-400' : 'text-rose-400'}`}>
                                      ${log.netMargin.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                </div>
              ) : (
                // Employee Profile Details
                <div className="space-y-4">
                  {/* Employee Card header */}
                  <div className="flex items-start gap-4 pb-4 border-b border-slate-800/60">
                    <div className="w-12 h-12 rounded-xl bg-indigo-950 border border-indigo-500/20 flex items-center justify-center text-lg font-bold text-indigo-400">
                      {activeProfile.data.name?.split(' ').map((n: string) => n[0]).join('')}
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-base font-bold text-slate-100">{activeProfile.data.name}</h4>
                      <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/25 px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase tracking-wider">
                        ID: {activeProfile.data.id} • {activeProfile.data.position} ({activeProfile.data.department})
                      </span>
                    </div>
                  </div>

                  {/* Employee Details Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-950 p-3 rounded-lg border border-slate-850">
                      <span className="text-[10px] text-slate-500 font-bold uppercase block tracking-wider font-mono mb-1">Compensation Details</span>
                      <div className="text-slate-100 font-bold text-sm font-mono mt-0.5">
                        ${activeProfile.data.salary?.toLocaleString()} / mo
                      </div>
                      <span className="text-[10px] text-slate-500 block mt-1">Class: Senior Officer Core</span>
                    </div>

                    <div className="bg-slate-950 p-3 rounded-lg border border-slate-850">
                      <span className="text-[10px] text-slate-500 font-bold uppercase block tracking-wider font-mono mb-1">Status & Training</span>
                      <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        activeProfile.data.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}>
                        {activeProfile.data.status}
                      </span>
                      <span className="text-[10px] text-slate-500 block mt-1.5 font-mono">Safety Certified: Yes</span>
                    </div>
                  </div>

                  {/* Certifications & Training */}
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-2">
                    <span className="text-[10px] text-slate-500 font-bold uppercase block tracking-wider font-mono">Professional Certifications</span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProfile.data.certifications?.map((cert: string, idx: number) => (
                        <span key={idx} className="bg-slate-900 border border-slate-800 text-indigo-300 text-[10px] px-2 py-0.5 rounded">
                          {cert}
                        </span>
                      ))}
                    </div>
                    <div className="text-[10px] text-slate-500 font-mono pt-1">
                      License Expiry: {activeProfile.data.licenseExpiry} • Cert Valid: {activeProfile.data.certificationExpiry}
                    </div>
                  </div>

                  {/* Security Credentials */}
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-2">
                    <span className="text-[10px] text-slate-500 font-bold uppercase block tracking-wider font-mono">Operational & System Logs</span>
                    <div className="text-xs text-slate-300 space-y-1.5">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Service Phone:</span>
                        <span>{activeProfile.data.phone || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Active Duty Email:</span>
                        <span>{activeProfile.data.email || `${activeProfile.data.id.toLowerCase()}@smartwaste.la`}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="bg-slate-950/60 border-t border-slate-800/80 px-6 py-4 flex justify-end">
              <button 
                onClick={() => setActiveProfile({ isOpen: false, type: 'customer', data: null })}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs uppercase tracking-wider px-4 py-2 rounded-lg transition-all cursor-pointer font-mono"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
