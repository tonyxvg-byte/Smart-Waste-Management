/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { jsPDF } from 'jspdf';
import { 
  Users, Phone, Mail, Award, CheckCircle, AlertTriangle, Play, Truck, 
  Compass, Navigation, Search, Check, FileText, BarChart2, Shield, 
  RefreshCw, Layers, PlusCircle, ArrowUpRight, DollarSign, Activity, 
  FileSpreadsheet, Download, Sliders, MapPin, Eye, Fuel, Trash2, 
  Calendar, ClipboardList, PenTool, CheckSquare, ShieldCheck, HelpCircle, Laptop, Landmark, Globe, Smartphone,
  Lock, Unlock, Database, Map, UserCog, AlertCircle
} from 'lucide-react';

import { UserRole, Language, translations } from './types';
import { 
  initialCustomers, initialLeads, initialTransactions, initialEmployees, 
  initialVehicles, initialRoutes, initialJobs, initialLandfillLogs, 
  initialRecyclingLogs, initialInventoryItems 
} from './mockData';

import { 
  LAOS_PROVINCES, LaosProvince, ProvincialAdmin, ProvincialData, 
  INITIAL_PROVINCIAL_ADMINS, generateProvinceDatabase, PROVINCIAL_DISTRICTS 
} from './provincialDb';

import { ERPModules } from './components/ERPModules';
import { MobileSimulation } from './components/MobileSimulation';
import { TechDocumentation } from './components/TechDocumentation';

export default function App() {
  // Localization & Persona States
  const [lang, setLang] = useState<Language>('en');
  const [role, setRole] = useState<UserRole>('Super Admin');
  const [activePortalTab, setActivePortalTab] = useState<'enterprise' | 'mobile' | 'techdoc'>('enterprise');
  
  // 13 Core Modules Subtab
  const [activeERPModule, setActiveERPModule] = useState<string>('dashboard');

  // Geographic Lock & Focus States
  const selectedCountry = 'Laos';
  const [isCountryLocked, setIsCountryLocked] = useState<boolean>(true); // Locked focus to Laos by default!
  const [selectedProvince, setSelectedProvince] = useState<LaosProvince>("Vientiane Capital (Prefecture)");
  const [adminProvince, setAdminProvince] = useState<LaosProvince>("Vientiane Capital (Prefecture)");
  const [provincialAdmins, setProvincialAdmins] = useState<Record<LaosProvince, ProvincialAdmin>>(INITIAL_PROVINCIAL_ADMINS);

  // Master databases state for each of the 18 provinces
  const [provincialDatabases, setProvincialDatabases] = useState<Record<LaosProvince, ProvincialData>>(() => {
    const dbs = {} as Record<LaosProvince, ProvincialData>;
    const defaultData = {
      customers: initialCustomers,
      leads: initialLeads,
      transactions: initialTransactions,
      employees: initialEmployees,
      vehicles: initialVehicles,
      routes: initialRoutes,
      jobs: initialJobs,
      landfillLogs: initialLandfillLogs,
      recyclingLogs: initialRecyclingLogs,
      inventoryItems: initialInventoryItems
    };
    LAOS_PROVINCES.forEach(prov => {
      dbs[prov] = generateProvinceDatabase(prov, defaultData);
    });
    return dbs;
  });

  const initialVientianeDb = provincialDatabases["Vientiane Capital (Prefecture)"];

  // Database State - Shared across all modules & mobile simulations!
  const [customers, setCustomers] = useState(initialVientianeDb.customers);
  const [leads, setLeads] = useState(initialVientianeDb.leads);
  const [transactions, setTransactions] = useState(initialVientianeDb.transactions);
  
  // Date filtering state for Dashboard & Financial Ledger
  const [startDate, setStartDate] = useState<string>('2026-07-01');
  const [endDate, setEndDate] = useState<string>('2026-07-31');

  // Filtered transactions based on date range selection
  const filteredTransactions = transactions.filter(t => {
    if (startDate && t.date < startDate) return false;
    if (endDate && t.date > endDate) return false;
    return true;
  });

  const [employees, setEmployees] = useState(initialVientianeDb.employees);
  const [vehicles, setVehicles] = useState(initialVientianeDb.vehicles);
  const [routes, setRoutes] = useState(initialVientianeDb.routes);
  const [jobs, setJobs] = useState(initialVientianeDb.jobs);
  const [landfillLogs, setLandfillLogs] = useState(initialVientianeDb.landfillLogs);
  const [recyclingLogs, setRecyclingLogs] = useState(initialVientianeDb.recyclingLogs);
  const [inventoryItems, setInventoryItems] = useState(initialVientianeDb.inventoryItems);

  // Active Provincial Admin edit form states
  const [editingProvince, setEditingProvince] = useState<LaosProvince | null>(null);
  const [editAdminForm, setEditAdminForm] = useState<ProvincialAdmin>({ name: '', email: '', phone: '', status: 'Active', assignedAt: '' });
  const [viewingDistrictsProvince, setViewingDistrictsProvince] = useState<LaosProvince | null>(null);

  // Function to switch province databases safely
  const switchProvince = (nextProv: LaosProvince) => {
    // 1. Pack current active state
    const currentActiveData: ProvincialData = {
      customers,
      leads,
      transactions,
      employees,
      vehicles,
      routes,
      jobs,
      landfillLogs,
      recyclingLogs,
      inventoryItems,
      admin: provincialAdmins[selectedProvince]
    };

    // 2. Save active state to databases map
    setProvincialDatabases(prev => ({
      ...prev,
      [selectedProvince]: currentActiveData
    }));

    // 3. Load next province data
    const nextData = provincialDatabases[nextProv];
    if (nextData) {
      setCustomers(nextData.customers);
      setLeads(nextData.leads);
      setTransactions(nextData.transactions);
      setEmployees(nextData.employees);
      setVehicles(nextData.vehicles);
      setRoutes(nextData.routes);
      setJobs(nextData.jobs);
      setLandfillLogs(nextData.landfillLogs);
      setRecyclingLogs(nextData.recyclingLogs);
      setInventoryItems(nextData.inventoryItems);
    }

    // 4. Update state pointer
    setSelectedProvince(nextProv);
    addNotification(`Database Swapped: Switched context to [${nextProv}] province database.`, 'success');
  };

  // Real-Time Notification State for Admins & Customer portal alerts
  const [notifications, setNotifications] = useState<{ id: string; text: string; type: 'info' | 'success' | 'warning'; time: string }[]>([
    { id: 'initial-gis', text: "ERP core system successfully synchronized with regional GIS telemetry streams", type: 'info', time: new Date().toLocaleTimeString() }
  ]);

  const addNotification = (text: string, type: 'info' | 'success' | 'warning' = 'info') => {
    const newNotif = {
      id: `NOTIF-${Math.floor(10000 + Math.random() * 90000)}`,
      text,
      type,
      time: new Date().toLocaleTimeString()
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const generatePDFReport = () => {
    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      // Page dimensions
      const pageWidth = 210;
      const pageHeight = 297;
      const marginX = 15;
      let currentY = 15;

      // Helper function: Draw Section Title
      const drawSectionHeader = (title: string, accentColor: [number, number, number] = [16, 185, 129]) => {
        doc.setFillColor(accentColor[0], accentColor[1], accentColor[2]);
        doc.rect(marginX, currentY - 4, 3, 6, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(30, 41, 59);
        doc.text(title, marginX + 5, currentY);
        doc.setDrawColor(226, 232, 240);
        doc.setLineWidth(0.3);
        doc.line(marginX, currentY + 3, pageWidth - marginX, currentY + 3);
        currentY += 10;
      };

      // 1. HEADER BANNER
      doc.setFillColor(15, 23, 42); // slate-900
      doc.rect(marginX, currentY, pageWidth - (marginX * 2), 22, 'F');
      
      // Top accent line in header
      doc.setFillColor(16, 185, 129); // emerald-500
      doc.rect(marginX, currentY, pageWidth - (marginX * 2), 1.5, 'F');

      // Title Text
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text("SMART WASTE MANAGEMENT ERP", marginX + 6, currentY + 9);
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(148, 163, 184); // slate-400
      doc.text("LAO PDR NATIONAL OPERATIONAL EXECUTIVE DOSSIER", marginX + 6, currentY + 14);

      // Metadata on the right of header
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(16, 185, 129); // emerald-400
      doc.text("CLASSIFICATION: CONFIDENTIAL", pageWidth - marginX - 6, currentY + 9, { align: 'right' });
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'normal');
      doc.text("SYSTEM SYNC STATUS: SECURE", pageWidth - marginX - 6, currentY + 14, { align: 'right' });

      currentY += 28;

      // 2. META DATA
      doc.setFillColor(248, 250, 252); // slate-50
      doc.rect(marginX, currentY, pageWidth - (marginX * 2), 24, 'F');
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.3);
      doc.rect(marginX, currentY, pageWidth - (marginX * 2), 24, 'S');

      doc.setFontSize(8);
      doc.setTextColor(71, 85, 105); // slate-600

      // Column 1
      doc.setFont('helvetica', 'bold');
      doc.text("REPORTING PARAMETERS", marginX + 5, currentY + 5);
      doc.setFont('helvetica', 'normal');
      doc.text(`Generated On:  ${new Date().toLocaleString()}`, marginX + 5, currentY + 11);
      doc.text(`Operator Role:  ${role} Workspace`, marginX + 5, currentY + 16);
      doc.text(`Active Segment: ${selectedCountry === 'Laos' ? `Lao National Unified Grid (${selectedProvince} Province)` : 'External Hub'}`, marginX + 5, currentY + 21);

      // Column 2
      doc.setFont('helvetica', 'bold');
      doc.text("CRYPTOGRAPHIC LEDGER DATA", marginX + 95, currentY + 5);
      doc.setFont('helvetica', 'normal');
      doc.text(`Active Transactions: ${transactions.length} records parsed`, marginX + 95, currentY + 11);
      doc.text(`Fleet Assets:        ${vehicles.length} units registered`, marginX + 95, currentY + 16);
      doc.text(`System Integration:  v4.2 PROD-SECURE`, marginX + 95, currentY + 21);

      currentY += 32;

      // 3. SECTION 1: SYSTEM KEY PERFORMANCE INDICATORS
      drawSectionHeader("1. ACTIVE SYSTEM KEY PERFORMANCE INDICATORS (KPIs)");

      // Render KPIs in 2x2 grid
      const kpis = [
        { label: "ACCRUED SYSTEM REVENUE", value: `$${transactions.filter(t => t.type === 'Revenue').reduce((s, c) => s + c.amount, 0).toLocaleString()}`, desc: "Aggregated municipal & industrial billing" },
        { label: "COLLECTION EFFICIENCY RATE", value: "98.6%", desc: "On-time GPS route sweep completion rate" },
        { label: "RECYCLING RECOVERY RATE", value: "62.8%", desc: "Material volume diverted from landfill cells" },
        { label: "FLEET MECHANICAL AVAILABILITY", value: `${vehicles.filter(v => v.status === 'Available').length} / ${vehicles.length} Units`, desc: "Operational vehicles in non-breakdown status" }
      ];

      // Draw 2x2 KPI blocks
      const blockWidth = 87;
      const blockHeight = 16;
      
      // Block 0 (Top-Left)
      doc.setFillColor(248, 250, 252);
      doc.rect(marginX, currentY, blockWidth, blockHeight, 'F');
      doc.setDrawColor(226, 232, 240);
      doc.rect(marginX, currentY, blockWidth, blockHeight, 'S');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(100, 116, 139); // slate-500
      doc.text(kpis[0].label, marginX + 4, currentY + 4);
      doc.setFontSize(11);
      doc.setTextColor(16, 185, 129); // emerald-500
      doc.text(kpis[0].value, marginX + 4, currentY + 9);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(148, 163, 184);
      doc.text(kpis[0].desc, marginX + 4, currentY + 13);

      // Block 1 (Top-Right)
      doc.setFillColor(248, 250, 252);
      doc.rect(marginX + blockWidth + 6, currentY, blockWidth, blockHeight, 'F');
      doc.rect(marginX + blockWidth + 6, currentY, blockWidth, blockHeight, 'S');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(100, 116, 139);
      doc.text(kpis[1].label, marginX + blockWidth + 10, currentY + 4);
      doc.setFontSize(11);
      doc.setTextColor(14, 165, 233); // sky-500
      doc.text(kpis[1].value, marginX + blockWidth + 10, currentY + 9);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(148, 163, 184);
      doc.text(kpis[1].desc, marginX + blockWidth + 10, currentY + 13);

      currentY += blockHeight + 4;

      // Block 2 (Bottom-Left)
      doc.setFillColor(248, 250, 252);
      doc.rect(marginX, currentY, blockWidth, blockHeight, 'F');
      doc.rect(marginX, currentY, blockWidth, blockHeight, 'S');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(100, 116, 139);
      doc.text(kpis[2].label, marginX + 4, currentY + 4);
      doc.setFontSize(11);
      doc.setTextColor(245, 158, 11); // amber-500
      doc.text(kpis[2].value, marginX + 4, currentY + 9);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(148, 163, 184);
      doc.text(kpis[2].desc, marginX + 4, currentY + 13);

      // Block 3 (Bottom-Right)
      doc.setFillColor(248, 250, 252);
      doc.rect(marginX + blockWidth + 6, currentY, blockWidth, blockHeight, 'F');
      doc.rect(marginX + blockWidth + 6, currentY, blockWidth, blockHeight, 'S');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(100, 116, 139);
      doc.text(kpis[3].label, marginX + blockWidth + 10, currentY + 4);
      doc.setFontSize(11);
      doc.setTextColor(71, 85, 105); // slate-600
      doc.text(kpis[3].value, marginX + blockWidth + 10, currentY + 9);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(148, 163, 184);
      doc.text(kpis[3].desc, marginX + blockWidth + 10, currentY + 13);

      currentY += blockHeight + 10;

      // 4. SECTION 2: SYSTEM EXCEPTION LOG & WARNING ALERTS
      drawSectionHeader("2. SYSTEM ALERTS & COMPLIANCE EXCEPTIONS (LIVE FEED)", [239, 68, 68]); // Rose accent

      // Collate exceptions
      const alertsList: { id: string; category: string; text: string; severity: string }[] = [];

      // A. Fleet Breakdowns
      vehicles.filter(v => v.status === 'Breakdown').forEach(v => {
        alertsList.push({
          id: v.id,
          category: "FLEET DISPATCH",
          text: `Mechanical Breakdown: Asset reported inactive in field. Needs urgent towing/lube diagnostics.`,
          severity: "CRITICAL"
        });
      });

      // B. Low Stock Warehouse
      inventoryItems.filter(item => item.quantity <= item.minAlertThreshold).forEach(item => {
        alertsList.push({
          id: item.id,
          category: "WAREHOUSE SUPPLY",
          text: `Critical stock level: ${item.name} is down to ${item.quantity} ${item.unit} (reorder threshold ${item.minAlertThreshold}).`,
          severity: "WARNING"
        });
      });

      // C. Safety Compliance
      employees.filter(e => !e.safetyTrainingCompleted).forEach(e => {
        alertsList.push({
          id: `EMP-${e.id.substring(4)}`,
          category: "HR COMPLIANCE",
          text: `Uncertified Operator: ${e.name} lacks active Class-A heavy safety certifications.`,
          severity: "WARNING"
        });
      });

      // D. Recent notifications (max 3)
      notifications.slice(0, 3).forEach(n => {
        alertsList.push({
          id: n.id,
          category: "SYSTEM TELEMETRY",
          text: n.text,
          severity: n.type === 'warning' ? 'CRITICAL' : n.type === 'success' ? 'RESOLVED' : 'INFO'
        });
      });

      // Render alerts in a table
      doc.setFillColor(241, 245, 249); // slate-100
      doc.rect(marginX, currentY, pageWidth - (marginX * 2), 6, 'F');
      
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(51, 65, 85); // slate-700
      doc.text("EXCEPTION ID", marginX + 3, currentY + 4.5);
      doc.text("CATEGORY", marginX + 28, currentY + 4.5);
      doc.text("EXCEPTION DETAIL SUMMARY", marginX + 63, currentY + 4.5);
      doc.text("SEVERITY", pageWidth - marginX - 25, currentY + 4.5);
      
      currentY += 6;

      if (alertsList.length === 0) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(16, 185, 129);
        doc.text("ALL SYSTEMS NOMINAL. No exceptions reported in the current 24H cycle.", marginX + 5, currentY + 6);
        currentY += 10;
      } else {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7);
        doc.setTextColor(30, 41, 59);

        // Render up to 5 exceptions to avoid single-page overflows
        alertsList.slice(0, 5).forEach((alert, idx) => {
          // Zebra striping
          if (idx % 2 === 1) {
            doc.setFillColor(248, 250, 252);
            doc.rect(marginX, currentY, pageWidth - (marginX * 2), 7, 'F');
          }
          
          doc.setDrawColor(241, 245, 249);
          doc.line(marginX, currentY + 7, pageWidth - marginX, currentY + 7);

          doc.setFont('helvetica', 'bold');
          doc.text(alert.id, marginX + 3, currentY + 4.5);
          
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(6.5);
          doc.setTextColor(100, 116, 139);
          doc.text(alert.category, marginX + 28, currentY + 4.5);
          
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(7);
          doc.setTextColor(30, 41, 59);
          
          // Truncate text if too long
          let txt = alert.text;
          if (txt.length > 72) {
            txt = txt.substring(0, 70) + "...";
          }
          doc.text(txt, marginX + 63, currentY + 4.5);

          // Severity highlight
          doc.setFont('helvetica', 'bold');
          if (alert.severity === 'CRITICAL') {
            doc.setTextColor(239, 68, 68); // Red
          } else if (alert.severity === 'WARNING') {
            doc.setTextColor(245, 158, 11); // Amber
          } else if (alert.severity === 'RESOLVED') {
            doc.setTextColor(16, 185, 129); // Green
          } else {
            doc.setTextColor(59, 130, 246); // Blue
          }
          doc.text(alert.severity, pageWidth - marginX - 25, currentY + 4.5);
          
          // Reset text color
          doc.setTextColor(30, 41, 59);
          currentY += 7;
        });
      }

      currentY += 6;

      // 5. FINANCIAL AUDIT HIGHLIGHT
      drawSectionHeader("3. FINANCIAL LEDGER AUDIT TRAILS");
      
      const totalRevenue = transactions.filter(t => t.type === 'Revenue').reduce((s, c) => s + c.amount, 0);
      const totalExpense = transactions.filter(t => t.type === 'Expense').reduce((s, c) => s + c.amount, 0);
      const netCashBalance = totalRevenue - totalExpense;

      doc.setFillColor(248, 250, 252);
      doc.rect(marginX, currentY, pageWidth - (marginX * 2), 20, 'F');
      doc.rect(marginX, currentY, pageWidth - (marginX * 2), 20, 'S');

      doc.setFontSize(8);
      doc.setTextColor(71, 85, 105);
      doc.setFont('helvetica', 'normal');
      doc.text(`Total Ledger Inflows (Revenue):  $${totalRevenue.toLocaleString()}`, marginX + 5, currentY + 6);
      doc.text(`Total Tipping/Asset Outflows (Expense): $${totalExpense.toLocaleString()}`, marginX + 5, currentY + 11);
      
      doc.setFont('helvetica', 'bold');
      doc.text("Calculated Cash Operating Buffer:", marginX + 95, currentY + 6);
      doc.setFontSize(10);
      doc.setTextColor(netCashBalance >= 0 ? 16 : 239, netCashBalance >= 0 ? 185 : 68, netCashBalance >= 0 ? 129 : 68);
      doc.text(`$${netCashBalance.toLocaleString()}`, marginX + 95, currentY + 12);
      doc.setFontSize(7);
      doc.setTextColor(148, 163, 184);
      doc.text("All ledger calculations synced instantly.", marginX + 95, currentY + 16);

      // Footer signature space or disclaimer
      currentY = pageHeight - 20;
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.3);
      doc.line(marginX, currentY, pageWidth - marginX, currentY);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(148, 163, 184);
      doc.text("Lao PDR Unified Solid Waste Management ERP Platform • Automated Security Ledger Protocol", marginX, currentY + 4);
      doc.text("This report is digitally certified and cryptographically bound to the Super Admin session token.", marginX, currentY + 7);
      doc.text("Page 1 of 1", pageWidth - marginX, currentY + 4, { align: 'right' });

      // Save PDF
      const formattedDate = new Date().toISOString().split('T')[0];
      doc.save(`ERP_Executive_Report_${formattedDate}.pdf`);

      addNotification("Executive PDF report generated and downloaded successfully!", "success");
    } catch (err: any) {
      console.error(err);
      addNotification(`Failed to generate PDF Report: ${err.message}`, "warning");
    }
  };

  const t = translations[lang];

  // RBAC Lock check. Defines which roles have permission for which ERP modules.
  const isModuleAllowed = (moduleKey: string): boolean => {
    if (moduleKey === 'admin') {
      return role === 'Super Admin';
    }
    if (role === 'Super Admin' || role === 'CEO' || role === 'General Manager' || role === 'Provincial Admin') return true;

    switch (moduleKey) {
      case 'dashboard':
        return true;
      case 'crm':
        return ['Sales Manager', 'Dispatcher', 'Customer Service', 'Customer Portal User'].includes(role);
      case 'sales':
        return ['Sales Manager'].includes(role);
      case 'finance':
        return ['Finance Manager'].includes(role);
      case 'hr':
        return ['HR Manager'].includes(role);
      case 'fleet':
        return ['Fleet Manager', 'Route Planner'].includes(role);
      case 'gps':
        return ['Fleet Manager', 'Route Planner', 'Dispatcher', 'Field Supervisor'].includes(role);
      case 'route':
        return ['Fleet Manager', 'Route Planner', 'Dispatcher'].includes(role);
      case 'jobs':
        return ['Dispatcher', 'Field Supervisor', 'Route Planner'].includes(role);
      case 'landfill':
        return ['Landfill Manager', 'Field Supervisor'].includes(role);
      case 'recycling':
        return ['Landfill Manager', 'Field Supervisor'].includes(role); // recycling and landfill under general operations
      case 'inventory':
        return ['Finance Manager', 'Fleet Manager', 'Landfill Manager'].includes(role);
      case 'bi':
        return ['Finance Manager', 'Sales Manager'].includes(role);
      default:
        return false;
    }
  };

  // Automate switching to appropriate view if driver/supervisor persona is loaded
  useEffect(() => {
    if (role === 'Driver') {
      setActivePortalTab('mobile');
    } else if (role === 'Field Supervisor') {
      setActivePortalTab('enterprise');
      setActiveERPModule('jobs');
    } else if (role === 'Provincial Admin') {
      setActivePortalTab('enterprise');
      if (selectedProvince !== adminProvince) {
        switchProvince(adminProvince);
      }
    }
  }, [role, adminProvince]);

  // AI Diagnostic assistant simulation state
  const [aiPrompt, setAiPrompt] = useState('audit');
  const [aiOutput, setAiOutput] = useState<string>('');
  const [aiLoading, setAiLoading] = useState(false);

  const triggerAIDiagnostic = (type: string) => {
    setAiLoading(true);
    setAiPrompt(type);
    
    setTimeout(() => {
      setAiLoading(false);
      if (type === 'audit') {
        const expiringCerts = employees.filter(e => !e.safetyTrainingCompleted).map(e => e.name).join(', ');
        const lowStockItems = inventoryItems.filter(i => i.quantity <= i.minAlertThreshold).map(i => i.name).join(', ');
        const breakdownTrucks = vehicles.filter(v => v.status === 'Breakdown').map(v => v.id).join(', ');

        setAiOutput(`[AI SYSTEM HEALTH DIAGNOSTIC REPORT]
--------------------------------------------------
1. COMPLIANCE AUDIT:
   - Warning: Employees missing active safety training completions: ${expiringCerts || 'None'}.
   - Notice: Bounmy Sisoulith's heavy compactor Class-A license expires on 2026-10-01.

2. ASSET OPERATIONS CHECK:
   - Alert: Breakdown status currently reported on: ${breakdownTrucks || 'None (All systems nominal)'}.
   - Service forecast: Heavy equipment bulldozer (EQ-04) is scheduled for piston lube checks on 2026-07-18.

3. SUPPLY CHAIN & WAREHOUSE INVENTORY:
   - Warning: Items currently running under critical thresholds: ${lowStockItems || 'None'}. Suggesting immediate procurement orders.`);
      } else if (type === 'route') {
        setAiOutput(`[AI ROUTE & LOGISTICS OPTIMIZER]
--------------------------------------------------
Analysis of Vientiane Capital collection grid:
- Base path: Vientiane Depot North -> Mekong Riverside Residence -> Sino-Laos Depot -> Phoukhyo Landfill Base.
- Optimal sequence calculated using fuel consumption index.
- Output: Distance reduced to 28.4 km (Saved 6.2 km).
- Impact: 16.3 kg of CO2 prevented, adding $2.40 of carbon offsets credits to financial ledger.`);
      } else if (type === 'churn') {
        setAiOutput(`[AI CUSTOMER CHURN PREDICTION]
--------------------------------------------------
Evaluating customer retention risks:
- Mekong Riverside Plaza & Residences (CSAT Score: 4.7/5.0) -> Churn Risk: Extremely Low (<1%).
- Bangkok Industrial Estate Corp (CSAT Score: 4.5/5.0) -> Churn Risk: Low (2%).
- Sino-Laos Railway Logistics Depot (CSAT Score: 4.2/5.0) -> Churn Risk: Moderate (12%).
- Recommendation: Dispatch relations specialist to Sino-Laos Depot before contract renewal date (2026-03-09) to address container wheel locks.`);
      }
    }, 1000);
  };

  // Trigger default audit report on mount
  useEffect(() => {
    triggerAIDiagnostic('audit');
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* -------------------- MAIN TOP NAV BAR -------------------- */}
      <header className="bg-slate-800 border-b border-slate-700 py-4 px-8 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Platform Identity */}
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500/10 p-2 rounded border border-emerald-500/20 text-emerald-400">
              <RefreshCw className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-100 flex items-center gap-2 uppercase">
                Smart Waste <span className="text-emerald-500">ERP</span>
                <span className="text-[10px] font-mono bg-slate-900 text-slate-400 px-2 py-0.5 rounded border border-slate-700 font-normal normal-case">v4.0 Enterprise</span>
              </h1>
              <p className="text-xs text-slate-500 font-mono">
                {isCountryLocked && selectedCountry === 'Laos' 
                  ? "🔒 GEOGRAPHIC ISOLATION LOCK ACTIVE: Lao PDR Operations Only" 
                  : "Vientiane, Bangkok & HCMC Regional Solid Waste Operations"}
              </p>
            </div>
          </div>

          {/* Dynamic Controls: Language, Role Selectors & Mode Selectors */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
            
            {/* Country Selector with Geofence Lock */}
            {role === 'Provincial Admin' ? (
              <div className="flex items-center gap-1.5 bg-slate-900 border border-amber-500/30 rounded px-2.5 py-1.5 text-xs text-amber-400 font-mono">
                <MapPin className="w-3.5 h-3.5 text-amber-500 animate-bounce" />
                <span className="text-[10px] text-slate-500 font-bold uppercase">Admin Prov:</span>
                <select
                  value={adminProvince}
                  onChange={e => setAdminProvince(e.target.value as LaosProvince)}
                  className="bg-transparent text-xs font-bold text-amber-400 focus:outline-none cursor-pointer"
                >
                  {LAOS_PROVINCES.map(prov => (
                    <option key={prov} value={prov} className="bg-slate-900 text-slate-300">{prov}</option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 bg-slate-900 border border-indigo-500/20 rounded px-2.5 py-1.5 text-xs text-indigo-300 font-mono">
                <Globe className="w-3.5 h-3.5 text-indigo-400" />
                <span className="text-[10px] text-slate-500 uppercase font-bold">Country:</span>
                <span className="font-semibold">Laos (Lao PDR)</span>
              </div>
            )}

            {/* Active Laos Province DB Selector */}
            {selectedCountry === 'Laos' && role !== 'Provincial Admin' && (
              <div className="flex items-center gap-1.5 bg-slate-900 border border-indigo-500/30 rounded px-2.5 py-1.5 text-xs text-indigo-400 font-mono">
                <Database className="w-3.5 h-3.5 text-indigo-400" />
                <span className="text-[10px] text-slate-500 uppercase font-bold">Lao Province DB:</span>
                <select
                  value={selectedProvince}
                  onChange={e => switchProvince(e.target.value as LaosProvince)}
                  className="bg-transparent text-xs font-bold text-indigo-400 focus:outline-none cursor-pointer"
                >
                  {LAOS_PROVINCES.map(prov => (
                    <option key={prov} value={prov} className="bg-slate-900 text-slate-300">{prov}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Multi-language Selector */}
            <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5">
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <select 
                value={lang}
                onChange={e => setLang(e.target.value as Language)}
                className="bg-transparent text-xs font-semibold text-slate-300 focus:outline-none cursor-pointer"
              >
                <option value="en">English (EN)</option>
                <option value="lo">ພາສາລາວ (LO)</option>
                <option value="th">ภาษาไทย (TH)</option>
                <option value="zh">简体中文 (ZH)</option>
                <option value="vi">Tiếng Việt (VI)</option>
              </select>
            </div>

            {/* User Role Simulator (RBAC) */}
            <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5">
              <Users className="w-3.5 h-3.5 text-emerald-400" />
              <select 
                value={role}
                onChange={e => setRole(e.target.value as UserRole)}
                className="bg-transparent text-xs font-semibold text-emerald-400 focus:outline-none cursor-pointer font-mono"
              >
                <option value="Super Admin">Super Admin</option>
                <option value="Provincial Admin">Provincial Admin</option>
                <option value="CEO">CEO</option>
                <option value="General Manager">General Manager</option>
                <option value="Finance Manager">Finance Manager</option>
                <option value="HR Manager">HR Manager</option>
                <option value="Sales Manager">Sales Manager</option>
                <option value="Fleet Manager">Fleet Manager</option>
                <option value="Route Planner">Route Planner</option>
                <option value="Landfill Manager">Landfill Manager</option>
                <option value="Dispatcher">Dispatcher</option>
                <option value="Driver">Driver (Mobile Mode)</option>
                <option value="Field Supervisor">Field Supervisor</option>
                <option value="Customer Service">Customer Service</option>
                <option value="Customer Portal User">Customer Portal User</option>
              </select>
            </div>

          </div>

        </div>
      </header>

      {/* -------------------- MIDDLE STRUCTURAL SWITCH BAR -------------------- */}
      <section className="bg-slate-800/80 border-b border-slate-700 py-2.5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          
          <div className="flex gap-2">
            {[
              { id: 'enterprise', label: 'Enterprise Core ERP Dashboard', icon: <Laptop className="w-4 h-4" /> },
              { id: 'mobile', label: 'Mobile App Companion Simulation', icon: <Smartphone className="w-4 h-4" /> },
              { id: 'techdoc', label: 'Technical Specs & Blueprints', icon: <FileText className="w-4 h-4" /> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActivePortalTab(tab.id as any)}
                className={`px-4 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  activePortalTab === tab.id
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                    : 'bg-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          <div className="text-[11px] text-slate-500 font-mono flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            RBAC Profile Active: <span className="text-slate-300 font-bold">{role}</span>
          </div>

        </div>
      </section>

      {/* -------------------- ENTERPRISE CORE ERP PORTAL -------------------- */}
      {activePortalTab === 'enterprise' && (
        <div className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar Navigation: 13 Core Modules */}
          <nav className="lg:col-span-3 bg-slate-800 border border-slate-700 rounded p-4 space-y-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block px-2.5 pb-2 font-mono">ERP Functional Modules</span>
            
            {[
              { id: 'dashboard', label: t.dashboard, icon: <Activity className="w-4 h-4" /> },
              { id: 'crm', label: t.crm, icon: <Users className="w-4 h-4" /> },
              { id: 'sales', label: t.sales, icon: <BarChart2 className="w-4 h-4" /> },
              { id: 'finance', label: t.finance, icon: <DollarSign className="w-4 h-4" /> },
              { id: 'hr', label: t.hr, icon: <Award className="w-4 h-4" /> },
              { id: 'fleet', label: t.fleet, icon: <Truck className="w-4 h-4" /> },
              { id: 'gps', label: t.gps, icon: <Compass className="w-4 h-4" /> },
              { id: 'route', label: t.route, icon: <Navigation className="w-4 h-4" /> },
              { id: 'jobs', label: t.jobs, icon: <ClipboardList className="w-4 h-4" /> },
              { id: 'landfill', label: t.landfill, icon: <Layers className="w-4 h-4" /> },
              { id: 'recycling', label: t.recycling, icon: <RefreshCw className="w-4 h-4" /> },
              { id: 'inventory', label: t.inventory, icon: <Laptop className="w-4 h-4" /> },
              { id: 'bi', label: t.aiForecasting, icon: <Sliders className="w-4 h-4" /> },
              { id: 'admin', label: 'Security & Systems Admin', icon: <Shield className="w-4 h-4" /> }
            ].map(mod => {
              const allowed = isModuleAllowed(mod.id);
              return (
                <button
                  key={mod.id}
                  onClick={() => allowed && setActiveERPModule(mod.id)}
                  className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center justify-between transition-all ${
                    !allowed 
                      ? 'opacity-40 cursor-not-allowed bg-transparent text-slate-600'
                      : activeERPModule === mod.id
                        ? 'bg-emerald-500/10 text-emerald-400 border-l-4 border-emerald-500 rounded-r rounded-l-none font-bold'
                        : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200 rounded'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {mod.icon}
                    {mod.label}
                  </span>
                  {!allowed && <Shield className="w-3.5 h-3.5 text-slate-600" />}
                </button>
              );
            })}
          </nav>

          {/* Main ERP Tab Output Board */}
          <main className="lg:col-span-9 space-y-6">

            {/* Locked screen if RBAC does not permit activeERPModule */}
            {!isModuleAllowed(activeERPModule) ? (
              <div className="bg-slate-800 border border-slate-700 rounded p-8 text-center space-y-4">
                <div className="bg-rose-500/10 p-4 rounded-full w-16 h-16 flex items-center justify-center text-rose-400 mx-auto border border-rose-500/20">
                  <Shield className="w-8 h-8" />
                </div>
                <h2 className="text-lg font-bold text-slate-200 uppercase tracking-wider">ERP Access Control (RBAC) Isolation Active</h2>
                <p className="text-sm text-slate-400 max-w-md mx-auto">
                  Your simulated persona <span className="text-rose-400 font-semibold font-mono">[{role}]</span> does not possess cryptographic credentials for the <span className="text-slate-100 font-semibold">"{activeERPModule.toUpperCase()}"</span> functional block.
                </p>
                <div className="text-xs text-slate-500">
                  To view this system dashboard, elevate your persona in the top header to <span className="text-emerald-400 font-bold font-mono">Super Admin</span> or <span className="text-emerald-400 font-bold font-mono">CEO</span>.
                </div>
              </div>
            ) : (
              <>
                {/* Executive dashboard widgets summary */}
                {activeERPModule === 'dashboard' && (
                  <div className="space-y-6">
                    
                    {/* Welcome Banner */}
                    <div className="bg-gradient-to-r from-emerald-950/25 to-slate-800 border border-slate-700 p-6 rounded flex flex-col md:flex-row md:items-center justify-between gap-4 geometric-dot-grid relative overflow-hidden">
                      <div className="relative z-10">
                        <span className="text-[10px] bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-bold font-mono uppercase tracking-wider">Multi-Branch Sync Active</span>
                        <h2 className="text-xl font-bold text-slate-100 mt-2 uppercase tracking-wide">Welcome Back, {role}</h2>
                        <p className="text-xs text-slate-400 mt-1">Platform active in 3 cities. 500+ employees synchronized. Mechanical GPS beacons transmitting on secure channels.</p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3 relative z-10 self-start md:self-auto w-full sm:w-auto">
                        <button 
                          onClick={() => alert("Downloading all synchronized municipal, industrial and hazardous waste spreadsheets.")}
                          className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs px-4 py-2.5 rounded flex items-center justify-center gap-1.5 transition-colors uppercase tracking-wider cursor-pointer"
                        >
                          <Download className="w-4 h-4 text-emerald-400" /> Download General Audit Dossier
                        </button>
                        <button 
                          onClick={generatePDFReport}
                          className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs px-4 py-2.5 rounded flex items-center justify-center gap-1.5 transition-all uppercase tracking-wider shadow-lg shadow-emerald-900/20 cursor-pointer"
                        >
                          <FileText className="w-4 h-4" /> Generate PDF Report
                        </button>
                      </div>
                    </div>

                    {/* Executive High-Contrast KPI Cards */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { title: t.revenue, value: `$${transactions.filter(t => t.type === 'Revenue').reduce((s, c) => s + c.amount, 0).toLocaleString()}`, desc: 'Aggregated monthly collections', color: 'text-emerald-400' },
                        { title: t.collectionEfficiency, value: '98.6%', desc: 'Scheduled sweeps completed', color: 'text-sky-400' },
                        { title: t.recoveryRate, value: '62.8%', desc: 'Tons diverted from cells', color: 'text-amber-400' },
                        { title: t.fleetAvailability, value: `${vehicles.filter(v => v.status === 'Available').length} / ${vehicles.length} Units`, desc: 'Active mechanical availability', color: 'text-slate-300' }
                      ].map((kpi, i) => (
                        <div key={i} className="bg-slate-800 border border-slate-700 p-4 rounded flex flex-col justify-between h-32 relative overflow-hidden">
                          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest block">{kpi.title}</span>
                          <span className={`text-3xl font-bold font-mono block ${kpi.color}`}>{kpi.value}</span>
                          <span className="text-[10px] text-slate-400 block">{kpi.desc}</span>
                        </div>
                      ))}
                    </div>

                    {/* SUPER ADMIN OR PROVINCIAL ADMIN CONTROL CENTER */}
                    {(role === 'Super Admin' || role === 'Provincial Admin') && (
                      <div className="space-y-6">
                        
                        {/* 1. Super Admin Provincial Database Isolation Core */}
                        {role === 'Super Admin' && (
                          <div className="bg-slate-900 border border-indigo-500/30 rounded p-5 shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>
                            
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="bg-indigo-500/15 text-indigo-400 border border-indigo-500/20 font-mono font-bold text-[10px] px-2.5 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
                                    <Shield className="w-3 h-3 animate-pulse" /> Super Admin Security Core
                                  </span>
                                  <span className="text-slate-500 text-xs font-mono">v4.2 Protocol</span>
                                </div>
                                <h3 className="text-base font-bold text-slate-100 uppercase tracking-wide flex items-center gap-2 mt-1">
                                  <Globe className="w-5 h-5 text-indigo-400" />
                                  Provincial Database Isolation Lock & Geofencing Desk
                                </h3>
                                <p className="text-xs text-slate-400 max-w-2xl">
                                  Govern Lao PDR's 18 distinct provincial database clusters. Restrict non-Super Admin roles to their assigned territories to guarantee strict cross-border cryptographic and regional data privacy.
                                </p>
                              </div>

                              <div className={`flex items-center gap-2 px-3 py-1.5 rounded border font-mono text-[11px] shrink-0 ${
                                isCountryLocked ? 'bg-rose-950/30 border-rose-500/30 text-rose-400' : 'bg-slate-950 border-slate-800 text-slate-400'
                              }`}>
                                <Lock className="w-3.5 h-3.5" />
                                <span>Provincial Lock:</span>
                                <span className="font-bold">{isCountryLocked ? 'STRICT LOCK' : 'UNLOCKED'}</span>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-5">
                              {/* Left column: Assign Region */}
                              <div className="bg-slate-950/50 p-4 rounded border border-slate-850 space-y-3">
                                <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider block">1. Operational National Cluster</span>
                                <div className="p-3 bg-indigo-950/20 border border-indigo-500/10 rounded space-y-2">
                                  <div className="text-xs font-bold text-slate-200">Laos Unified Grid</div>
                                  <div className="text-[10px] text-slate-400 leading-relaxed font-sans">
                                    All 18 provinces are active with synchronized tables (dashboard, CRM, fleet GPS tracking, routes, accounting ledger, and recycling facility logs).
                                  </div>
                                  <div className="pt-1.5 flex flex-wrap gap-1 font-mono text-[9px]">
                                    <span className="bg-slate-900 border border-slate-800 text-slate-300 px-1.5 py-0.5 rounded">Vientiane</span>
                                    <span className="bg-slate-900 border border-slate-800 text-slate-300 px-1.5 py-0.5 rounded">Luang Prabang</span>
                                    <span className="bg-slate-900 border border-slate-800 text-slate-300 px-1.5 py-0.5 rounded">Champasak</span>
                                    <span className="bg-slate-900 border border-slate-850 text-slate-500 px-1.5 py-0.5 rounded">+15 More</span>
                                  </div>
                                </div>
                              </div>

                              {/* Center column: Toggle Security Lock */}
                              <div className="bg-slate-950/50 p-4 rounded border border-slate-850 flex flex-col justify-between space-y-4">
                                <div className="space-y-2">
                                  <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider block">2. Security Isolation Switch</span>
                                  <p className="text-xs text-slate-400 leading-relaxed">
                                    Enforce database-level isolation. When locked, provincial admins and landfill operators are geofenced and cannot swap databases to other provinces.
                                  </p>
                                </div>

                                <div className="space-y-2.5 pt-2">
                                  <button
                                    onClick={() => {
                                      setIsCountryLocked(!isCountryLocked);
                                      addNotification(
                                        isCountryLocked 
                                          ? "Provincial database isolation disabled. Staff cross-viewing unlocked." 
                                          : "Provincial database isolation activated! Locked all local admins to their assigned nodes.",
                                        isCountryLocked ? 'warning' : 'success'
                                      );
                                    }}
                                    className={`w-full py-2.5 rounded text-xs uppercase tracking-wider font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                                      isCountryLocked
                                        ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-950/20'
                                        : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                                    }`}
                                  >
                                    {isCountryLocked ? (
                                      <>
                                        <Lock className="w-4 h-4" /> Deactivate Strict Isolation Lock
                                      </>
                                    ) : (
                                      <>
                                        <Unlock className="w-4 h-4" /> Activate Strict Isolation Lock
                                      </>
                                    )}
                                  </button>
                                  <span className="text-[9px] text-slate-500 text-center block font-mono">
                                    {isCountryLocked 
                                      ? "🔒 STATUS: Strict regional fencing blocks cross-provincial data leakages." 
                                      : "⚠️ STATUS: Administrative sandbox open. Cross-province databases viewable."}
                                  </span>
                                </div>
                              </div>

                              {/* Right column: Dynamic Isolation Manifest */}
                              <div className="bg-slate-950/50 p-4 rounded border border-slate-850 space-y-3 flex flex-col justify-between">
                                <div className="space-y-1.5">
                                  <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider block">3. Cryptographic Active Nodes</span>
                                  <div className="space-y-1 text-[11px] font-mono text-slate-300">
                                    <div className="flex justify-between border-b border-slate-900 pb-1">
                                      <span className="text-slate-500">Vientiane Central DB:</span>
                                      <span className="text-emerald-400 font-bold">Online & Active</span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-900 pb-1 pt-1">
                                      <span className="text-slate-500">North Region Hub DB:</span>
                                      <span className="text-indigo-400 font-bold">Online & Encrypted</span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-900 pb-1 pt-1">
                                      <span className="text-slate-500">South Region Hub DB:</span>
                                      <span className="text-indigo-400 font-bold">Online & Encrypted</span>
                                    </div>
                                  </div>
                                </div>
                                <div className="p-2 bg-slate-900/80 rounded border border-slate-800 text-[10px] text-slate-400 font-mono">
                                  🛡️ Current compliance policy enforces separate databases for each of Lao PDR's 18 provinces under individual Provincial Admins.
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 2. Laos 18 Provincial Admin & Database Base (Only shown if selectedCountry is Laos) */}
                        {selectedCountry === 'Laos' && (
                          <div className="bg-slate-900 border border-slate-700 rounded p-5 space-y-4">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-3">
                              <div>
                                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                                  <Map className="w-4 h-4 text-emerald-400" />
                                  {role === 'Super Admin' ? 'Laos Provincial Admin & Database Control Base' : 'Provincial Database Administration Desk'}
                                </h3>
                                <p className="text-xs text-slate-400 mt-0.5">
                                  {role === 'Super Admin' 
                                    ? "Control Lao PDR's 18 distinct provincial databases, view active telemetry counts, manage separate admins, and instantly impersonate local director workspace."
                                    : `Currently accessing the isolated database workspace for the assigned province of ${selectedProvince}.`}
                                </p>
                              </div>
                              <div className="flex items-center gap-2 bg-slate-950 px-2.5 py-1 rounded border border-slate-800 text-[10px] font-mono">
                                <Database className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-slate-500">Database Engine:</span>
                                <span className="text-emerald-400 font-bold">18 Multi-Tenant Schemas</span>
                              </div>
                            </div>

                            {/* Detailed Districts List Modal */}
                            {viewingDistrictsProvince && (
                              <div className="bg-slate-950 border border-indigo-500/30 p-4 rounded space-y-3.5">
                                <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                                  <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                                    🏛️ Provincial District Ledger: {viewingDistrictsProvince} ({PROVINCIAL_DISTRICTS[viewingDistrictsProvince]?.length || 0} Districts mapped)
                                  </h4>
                                  <button 
                                    onClick={() => setViewingDistrictsProvince(null)}
                                    className="text-slate-400 hover:text-slate-200 text-xs font-bold cursor-pointer font-mono"
                                  >
                                    Close Table
                                  </button>
                                </div>
                                <p className="text-[11px] text-slate-400 leading-relaxed">
                                  The table below displays the officially synchronized administrative districts of <strong className="text-slate-300">{viewingDistrictsProvince}</strong>. These nodes define the geographic boundaries for municipal solid waste collections, tenant registries, and recycling routes.
                                </p>
                                <div className="max-h-[220px] overflow-y-auto border border-slate-900 rounded bg-slate-950">
                                  <table className="w-full text-left text-xs text-slate-300 border-collapse">
                                    <thead>
                                      <tr className="border-b border-slate-900 bg-slate-900/40 text-slate-500 font-mono uppercase text-[9px]">
                                        <th className="py-2 px-3">District Code</th>
                                        <th className="py-2 px-3">English Name</th>
                                        <th className="py-2 px-3">Lao Language Name</th>
                                        <th className="py-2 px-3 text-right">Status</th>
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-900 font-mono text-[11px]">
                                      {(PROVINCIAL_DISTRICTS[viewingDistrictsProvince] || []).map((dist) => (
                                        <tr key={dist.code} className="hover:bg-indigo-950/10 transition-colors">
                                          <td className="py-2.5 px-3 font-bold text-indigo-400">{dist.code}</td>
                                          <td className="py-2.5 px-3 text-slate-200 font-sans">{dist.englishName}</td>
                                          <td className="py-2.5 px-3 text-slate-400 font-sans">{dist.laoName}</td>
                                          <td className="py-2.5 px-3 text-right">
                                            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-bold text-[8px] uppercase tracking-wide">
                                              ACTIVE
                                            </span>
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            )}

                            {/* Inline Provincial Admin Edit Form */}
                            {editingProvince && (
                              <div className="bg-slate-950 border border-emerald-500/30 p-4 rounded space-y-3">
                                <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                                  <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                                    <UserCog className="w-4 h-4" /> Manage Provincial Admin: {editingProvince}
                                  </h4>
                                  <button 
                                    onClick={() => setEditingProvince(null)}
                                    className="text-slate-400 hover:text-slate-200 text-xs font-bold cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
                                  <div>
                                    <label className="block text-slate-400 font-mono text-[10px] uppercase mb-1">Full Name</label>
                                    <input 
                                      type="text" 
                                      value={editAdminForm.name}
                                      onChange={e => setEditAdminForm({ ...editAdminForm, name: e.target.value })}
                                      className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                                      placeholder="e.g. Somphone Sengchanh"
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-slate-400 font-mono text-[10px] uppercase mb-1">Secure Email</label>
                                    <input 
                                      type="email" 
                                      value={editAdminForm.email}
                                      onChange={e => setEditAdminForm({ ...editAdminForm, email: e.target.value })}
                                      className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                                      placeholder="email@smartwaste.gov.la"
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-slate-400 font-mono text-[10px] uppercase mb-1">Government Phone</label>
                                    <input 
                                      type="text" 
                                      value={editAdminForm.phone}
                                      onChange={e => setEditAdminForm({ ...editAdminForm, phone: e.target.value })}
                                      className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                                      placeholder="+856 20 ..."
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-slate-400 font-mono text-[10px] uppercase mb-1">Status</label>
                                    <select
                                      value={editAdminForm.status}
                                      onChange={e => setEditAdminForm({ ...editAdminForm, status: e.target.value as any })}
                                      className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-200 focus:outline-none focus:border-emerald-500 font-mono"
                                    >
                                      <option value="Active">Active</option>
                                      <option value="Suspended">Suspended</option>
                                      <option value="Vacant">Vacant</option>
                                    </select>
                                  </div>
                                </div>
                                <div className="flex justify-end pt-2">
                                  <button
                                    onClick={() => {
                                      // Save the edited admin details
                                      const updatedAdmins = {
                                        ...provincialAdmins,
                                        [editingProvince]: {
                                          ...provincialAdmins[editingProvince],
                                          ...editAdminForm
                                        }
                                      };
                                      setProvincialAdmins(updatedAdmins);

                                      // Also update the database record if loaded
                                      if (selectedProvince === editingProvince) {
                                        // Update active employees table with the admin details
                                        const updatedEmployees = employees.map(emp => {
                                          if (emp.position.includes('Admin') || emp.position.includes('Director')) {
                                            return { ...emp, name: editAdminForm.name, status: editAdminForm.status === 'Active' ? 'Active' as const : 'Suspended' as const };
                                          }
                                          return emp;
                                        });
                                        setEmployees(updatedEmployees);
                                      }

                                      // Update in the master database too
                                      setProvincialDatabases(prev => {
                                        const db = prev[editingProvince];
                                        if (db) {
                                          return {
                                            ...prev,
                                            [editingProvince]: {
                                              ...db,
                                              admin: { ...db.admin, ...editAdminForm }
                                            }
                                          };
                                        }
                                        return prev;
                                      });

                                      addNotification(`Provincial Admin credentials updated for ${editingProvince}`, 'success');
                                      setEditingProvince(null);
                                    }}
                                    className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-[11px] px-3 py-1.5 rounded uppercase tracking-wider transition-colors cursor-pointer"
                                  >
                                    Save Provincial Credentials
                                  </button>
                                </div>
                              </div>
                            )}

                            {/* 18 Provinces Display Grid (Only visible or interactive for Super Admin) */}
                            {role === 'Super Admin' ? (
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[480px] overflow-y-auto pr-2">
                                {LAOS_PROVINCES.map(prov => {
                                  const db = provincialDatabases[prov];
                                  const admin = provincialAdmins[prov];
                                  const isActive = selectedProvince === prov;
                                  
                                  // Gather stats
                                  const customerCount = db ? db.customers.length : 0;
                                  const employeeCount = db ? db.employees.length : 0;
                                  const fleetCount = db ? db.vehicles.length : 0;
                                  const pendingJobs = db ? db.jobs.filter(j => j.status !== 'Completed').length : 0;
                                  const totalRevenue = db ? db.transactions.filter(t => t.type === 'Revenue').reduce((sum, t) => sum + t.amount, 0) : 0;

                                  return (
                                    <div 
                                      key={prov} 
                                      className={`p-3.5 rounded border transition-all flex flex-col justify-between space-y-3 ${
                                        isActive 
                                          ? 'bg-slate-950 border-indigo-500 shadow-lg shadow-indigo-950/25 ring-1 ring-indigo-500/20' 
                                          : 'bg-slate-950/40 border-slate-800 hover:bg-slate-950/60 hover:border-slate-750'
                                      }`}
                                    >
                                      <div>
                                        <div className="flex justify-between items-start">
                                          <div>
                                            <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded font-mono ${
                                              isActive ? 'bg-indigo-500/15 text-indigo-400' : 'bg-slate-900 text-slate-500'
                                            }`}>
                                              {isActive ? 'ACTIVE DATA POOL' : 'TENANT SYNCED'}
                                            </span>
                                            <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                                              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-tight">{prov}</h4>
                                              <span className="text-[9px] bg-slate-900/80 text-indigo-400 border border-slate-800 px-1.5 py-0.5 rounded font-bold font-mono">
                                                {PROVINCIAL_DISTRICTS[prov]?.length || 0} Districts
                                              </span>
                                            </div>
                                          </div>
                                          <div className={`w-2 h-2 rounded-full ${
                                            admin.status === 'Active' ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'
                                          }`}></div>
                                        </div>

                                        {/* Dynamic Database Statistics */}
                                        <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono mt-2 pt-2 border-t border-slate-900 text-slate-400">
                                          <div>
                                            <span className="text-slate-500">Clients:</span> <strong className="text-slate-300">{customerCount}</strong>
                                          </div>
                                          <div>
                                            <span className="text-slate-500">Revenue:</span> <strong className="text-emerald-400">${totalRevenue.toLocaleString()}</strong>
                                          </div>
                                          <div>
                                            <span className="text-slate-500">Fleet:</span> <strong className="text-slate-300">{fleetCount} Units</strong>
                                          </div>
                                          <div>
                                            <span className="text-slate-500">Personnel:</span> <strong className="text-slate-300">{employeeCount}</strong>
                                          </div>
                                        </div>
                                      </div>

                                      {/* Assigned Admin Credentials summary */}
                                      <div className="bg-slate-900 p-2 rounded text-[11px] space-y-0.5 border border-slate-850">
                                        <div className="flex justify-between text-slate-300 font-semibold">
                                          <span>👤 {admin.name}</span>
                                          <span className={`text-[9px] font-mono uppercase font-bold ${
                                            admin.status === 'Active' ? 'text-emerald-400' : 'text-rose-400'
                                          }`}>{admin.status}</span>
                                        </div>
                                        <div className="text-[10px] text-slate-500 font-mono truncate">{admin.email}</div>
                                      </div>

                                      {/* Super Admin Actions */}
                                      <div>
                                        <div className="grid grid-cols-3 gap-1">
                                          <button
                                            onClick={() => {
                                              setEditingProvince(prov);
                                              setEditAdminForm(admin);
                                            }}
                                            className="bg-slate-900 hover:bg-slate-800 text-[9px] font-bold text-slate-400 hover:text-slate-200 py-1 rounded text-center cursor-pointer uppercase border border-slate-800"
                                          >
                                            Edit Admin
                                          </button>
                                          <button
                                            onClick={() => {
                                              setAdminProvince(prov);
                                              setRole('Provincial Admin');
                                              addNotification(`Impersonating Provincial Workspace for ${prov}`, 'success');
                                            }}
                                            className="bg-indigo-600/10 hover:bg-indigo-600/20 text-[9px] font-bold text-indigo-400 py-1 rounded text-center cursor-pointer uppercase border border-indigo-500/25"
                                          >
                                            Impersonate
                                          </button>
                                          <button
                                            onClick={() => {
                                              if (confirm(`Are you sure you want to completely wipe and re-seed the ${prov} database? This resets all log files to default state.`)) {
                                                const defaultData = {
                                                  customers: initialCustomers,
                                                  leads: initialLeads,
                                                  transactions: initialTransactions,
                                                  employees: initialEmployees,
                                                  vehicles: initialVehicles,
                                                  routes: initialRoutes,
                                                  jobs: initialJobs,
                                                  landfillLogs: initialLandfillLogs,
                                                  recyclingLogs: initialRecyclingLogs,
                                                  inventoryItems: initialInventoryItems
                                                };
                                                const resetDb = generateProvinceDatabase(prov, defaultData);
                                                
                                                setProvincialDatabases(prev => ({
                                                  ...prev,
                                                  [prov]: resetDb
                                                }));

                                                if (selectedProvince === prov) {
                                                  setCustomers(resetDb.customers);
                                                  setLeads(resetDb.leads);
                                                  setTransactions(resetDb.transactions);
                                                  setEmployees(resetDb.employees);
                                                  setVehicles(resetDb.vehicles);
                                                  setRoutes(resetDb.routes);
                                                  setJobs(resetDb.jobs);
                                                  setLandfillLogs(resetDb.landfillLogs);
                                                  setRecyclingLogs(resetDb.recyclingLogs);
                                                  setInventoryItems(resetDb.inventoryItems);
                                                }

                                                addNotification(`Database for ${prov} wiped & freshly seeded.`, 'warning');
                                              }
                                            }}
                                            className="bg-rose-500/5 hover:bg-rose-500/15 text-[9px] font-bold text-rose-400 py-1 rounded text-center cursor-pointer uppercase border border-rose-500/15"
                                          >
                                            Reset
                                          </button>
                                        </div>
                                        <button
                                          onClick={() => setViewingDistrictsProvince(prov)}
                                          className="w-full mt-1.5 bg-slate-900/60 hover:bg-slate-900 text-[9px] font-bold text-amber-400 hover:text-amber-300 py-1 rounded text-center cursor-pointer uppercase border border-slate-800 flex items-center justify-center gap-1 transition-colors"
                                        >
                                          🏛️ View {PROVINCIAL_DISTRICTS[prov]?.length || 0} Districts
                                        </button>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            ) : (
                              // Provincial Admin Workspace Summary View
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-slate-950 p-4 rounded border border-slate-850 space-y-3">
                                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                                    <MapPin className="w-4 h-4 text-emerald-400" />
                                    Active Province Office: {selectedProvince}
                                  </div>
                                  
                                  <div className="space-y-1.5 text-xs text-slate-400 font-mono">
                                    <div>
                                      <span className="text-slate-500">Director Name:</span> <strong className="text-slate-300">{provincialAdmins[selectedProvince].name}</strong>
                                    </div>
                                    <div>
                                      <span className="text-slate-500">Direct Contact:</span> <strong className="text-slate-300">{provincialAdmins[selectedProvince].phone}</strong>
                                    </div>
                                    <div>
                                      <span className="text-slate-500">Operational Email:</span> <strong className="text-slate-300">{provincialAdmins[selectedProvince].email}</strong>
                                    </div>
                                    <div>
                                      <span className="text-slate-500">Node Status:</span> <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded uppercase tracking-wider font-bold text-[9px]">ISOLATED & LIVE</span>
                                    </div>
                                  </div>
                                  <div className="pt-2">
                                    <button
                                      onClick={() => {
                                        setEditingProvince(selectedProvince);
                                        setEditAdminForm(provincialAdmins[selectedProvince]);
                                      }}
                                      className="bg-slate-900 hover:bg-slate-800 text-xs font-bold text-slate-300 px-3 py-1.5 rounded transition-all cursor-pointer uppercase tracking-wider border border-slate-800"
                                    >
                                      Update Office Credentials
                                    </button>
                                  </div>
                                </div>

                                <div className="bg-slate-950 p-4 rounded border border-slate-850 space-y-3 flex flex-col justify-between">
                                  <div>
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-mono">Isolated Data Integrity Seal</span>
                                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                                      Your admin profile possesses exclusive read-write rights for the <span className="text-emerald-400 font-semibold font-mono">{selectedProvince}</span> tenant database. The cross-border geofence block is active, restricting database requests strictly to this node.
                                    </p>
                                  </div>
                                  <div className="bg-slate-900 p-2.5 rounded border border-slate-850 flex items-center gap-2 text-[10px] text-slate-400 font-mono">
                                    <Lock className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                                    <span>Geofence prevents accidental viewing of external provincial data streams.</span>
                                  </div>
                                </div>
                              </div>
                            )}

                          </div>
                        )}

                      </div>
                    )}

                    {/* AI ERP Diagnostic Assistant Section */}
                    <div className="bg-slate-800 border border-slate-700 rounded p-5 space-y-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-700 pb-3">
                        <div className="flex items-center gap-2">
                          <Activity className="w-5 h-5 text-emerald-400" />
                          <div>
                            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">AI ERP Diagnostic Assistant</h3>
                            <p className="text-xs text-slate-500 font-mono">Simulated predictive diagnostic logs & compliance scans</p>
                          </div>
                        </div>
                        <div className="flex gap-1.5">
                          {[
                            { id: 'audit', label: 'Compliance Scan' },
                            { id: 'route', label: 'Optimize Routes' },
                            { id: 'churn', label: 'Churn Prediction' }
                          ].map(opt => (
                            <button
                              key={opt.id}
                              onClick={() => triggerAIDiagnostic(opt.id)}
                              className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all cursor-pointer uppercase tracking-wider border ${
                                aiPrompt === opt.id 
                                  ? 'bg-emerald-600 border-emerald-500 text-slate-950' 
                                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {aiLoading ? (
                        <div className="py-8 text-center space-y-2">
                          <RefreshCw className="w-6 h-6 text-emerald-400 animate-spin mx-auto" />
                          <span className="text-xs text-slate-400 font-mono">Running predictive ML classifiers on general ledger database...</span>
                        </div>
                      ) : (
                        <pre className="bg-slate-950 p-4 rounded border border-slate-800 font-mono text-[11px] text-emerald-400 overflow-x-auto whitespace-pre-wrap leading-relaxed shadow-inner">
                          {aiOutput}
                        </pre>
                      )}
                    </div>

                    {/* Quick overview grids */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Left: Active collection jobs dispatch ledger */}
                      <div className="bg-slate-800 border border-slate-700 rounded p-4 space-y-3">
                        <h4 className="font-semibold text-xs uppercase tracking-wider text-slate-400">Live Dispatching Schedule (Job Board)</h4>
                        <div className="space-y-2.5">
                          {jobs.slice(0, 3).map(j => (
                            <div key={j.id} className="bg-slate-900 p-3 rounded border border-slate-700 flex justify-between items-center text-xs">
                              <div>
                                <span className="font-semibold text-slate-100">{j.customerName}</span>
                                <div className="text-[10px] text-slate-400 mt-0.5">{j.title}</div>
                              </div>
                              <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                                j.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                              }`}>
                                {j.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right: Low Stock Bins or parts */}
                      <div className="bg-slate-800 border border-slate-700 rounded p-4 space-y-3">
                        <h4 className="font-semibold text-xs uppercase tracking-wider text-slate-400">Warehouse Reorder Alerts</h4>
                        <div className="space-y-2.5">
                          {inventoryItems.map(item => {
                            const isLow = item.quantity <= item.minAlertThreshold;
                            return (
                              <div key={item.id} className="bg-slate-900 p-3 rounded border border-slate-700 flex justify-between items-center text-xs">
                                <div>
                                  <span className="font-semibold text-slate-100">{item.name}</span>
                                  <div className="text-[10px] text-slate-400 mt-0.5">Supplier: {item.supplier}</div>
                                </div>
                                <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                                  isLow ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-slate-800 text-slate-400'
                                }`}>
                                  {item.quantity} {item.unit}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                    </div>

                  </div>
                )}

                {/* Other 12 Specific Modules */}
                {activeERPModule !== 'dashboard' && (
                  <ERPModules 
                    lang={lang}
                    t={t}
                    customers={customers}
                    setCustomers={setCustomers}
                    leads={leads}
                    setLeads={setLeads}
                    transactions={transactions}
                    setTransactions={setTransactions}
                    employees={employees}
                    setEmployees={setEmployees}
                    vehicles={vehicles}
                    setVehicles={setVehicles}
                    routes={routes}
                    setRoutes={setRoutes}
                    jobs={jobs}
                    setJobs={setJobs}
                    landfillLogs={landfillLogs}
                    setLandfillLogs={setLandfillLogs}
                    recyclingLogs={recyclingLogs}
                    setRecyclingLogs={setRecyclingLogs}
                    inventoryItems={inventoryItems}
                    setInventoryItems={setInventoryItems}
                    activeTab={activeERPModule}
                    addNotification={addNotification}
                  />
                )}
              </>
            )}

          </main>
        </div>
      )}

      {/* -------------------- COMPANION MOBILE SUITE PORTAL -------------------- */}
      {activePortalTab === 'mobile' && (
        <div className="flex-1 max-w-7xl w-full mx-auto p-6">
          <MobileSimulation 
            jobs={jobs}
            setJobs={setJobs}
            vehicles={vehicles}
            setVehicles={setVehicles}
            employees={employees}
            setEmployees={setEmployees}
            customers={customers}
            setCustomers={setCustomers}
            transactions={transactions}
            setTransactions={setTransactions}
            addNotification={addNotification}
            role={role}
          />
        </div>
      )}

      {/* -------------------- TECHNICAL DOCUMENTATION PORTAL -------------------- */}
      {activePortalTab === 'techdoc' && (
        <div className="flex-1 max-w-7xl w-full mx-auto p-6">
          <TechDocumentation />
        </div>
      )}

      {/* -------------------- FLOATING SYSTEM NOTIFICATIONS TOAST -------------------- */}
      <div className="fixed top-20 right-4 z-50 space-y-2.5 max-w-sm pointer-events-none">
        {notifications.slice(0, 5).map(n => (
          <div 
            key={n.id} 
            className={`p-3.5 rounded-xl border shadow-2xl flex items-start gap-3 backdrop-blur-md transition-all duration-300 pointer-events-auto cursor-pointer translate-x-0 ${
              n.type === 'success' 
                ? 'bg-emerald-950/95 border-emerald-500/50 text-emerald-100 shadow-emerald-950/20' 
                : n.type === 'warning' 
                  ? 'bg-rose-950/95 border-rose-500/50 text-rose-100 shadow-rose-950/20' 
                  : 'bg-slate-900/95 border-indigo-500/50 text-slate-100 shadow-slate-950/20'
            }`}
            onClick={() => setNotifications(prev => prev.filter(x => x.id !== n.id))}
          >
            <div className="mt-0.5 shrink-0">
              {n.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-400" />}
              {n.type === 'warning' && <AlertTriangle className="w-4 h-4 text-rose-400 animate-pulse" />}
              {n.type === 'info' && <Activity className="w-4 h-4 text-indigo-400" />}
            </div>
            <div className="flex-1 text-xs">
              <div className="font-semibold leading-normal">{n.text}</div>
              <div className="text-[9px] text-slate-400 font-mono mt-1 flex justify-between">
                <span>{n.time}</span>
                <span className="text-slate-500 font-bold uppercase text-[8px] tracking-wide bg-slate-950 px-1 py-0.2 rounded">{n.type}</span>
              </div>
            </div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setNotifications(prev => prev.filter(x => x.id !== n.id));
              }}
              className="text-slate-400 hover:text-slate-200 text-sm font-bold font-mono pl-1 leading-none self-start"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {/* -------------------- FOOTER -------------------- */}
      <footer className="bg-slate-800 border-t border-slate-700 py-4 px-6 text-center text-xs text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <span>Smart Waste ERP Platform &copy; 2026. All rights reserved.</span>
          <div className="flex gap-4">
            <span>Server Ingress: Port 3000 SSL</span>
            <span>Database Engine: PostgreSQL / PostGIS</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
