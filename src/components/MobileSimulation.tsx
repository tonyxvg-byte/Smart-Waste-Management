/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Smartphone, MapPin, Camera, PenTool, Check, CheckCircle2, 
  User, Clipboard, AlertTriangle, Play, CheckSquare, RefreshCw, Send, Plus,
  MessageSquare, Landmark, QrCode, CreditCard, Sparkles, Navigation, Layers, Compass, Truck,
  Printer, Wifi, WifiOff, Calendar, DollarSign, Activity, FileText, XCircle, ShieldAlert, AlertCircle
} from 'lucide-react';
import { Job, Vehicle, Employee, Customer, Transaction } from '../types';

interface MobileSimulationProps {
  jobs: Job[];
  setJobs: React.Dispatch<React.SetStateAction<Job[]>>;
  vehicles: Vehicle[];
  setVehicles: React.Dispatch<React.SetStateAction<Vehicle[]>>;
  employees: Employee[];
  setEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;
  customers: Customer[];
  setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;
  transactions: Transaction[];
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
  addNotification: (text: string, type?: 'info' | 'success' | 'warning') => void;
  role?: string;
}

export const MobileSimulation: React.FC<MobileSimulationProps> = ({
  jobs,
  setJobs,
  vehicles,
  setVehicles,
  employees,
  setEmployees,
  customers,
  setCustomers,
  transactions,
  setTransactions,
  addNotification,
  role = 'Super Admin'
}) => {
  const [activeApp, setActiveApp] = useState<'driver' | 'supervisor' | 'technician' | 'customer' | 'salesman' | 'super_admin'>('driver');
  
  // Super Admin Mobile App States
  const [superAdminRegName, setSuperAdminRegName] = useState('');
  const [superAdminRegPhone, setSuperAdminRegPhone] = useState('');
  const [superAdminRegRole, setSuperAdminRegRole] = useState('Driver');
  const [superAdminRegPassword, setSuperAdminRegPassword] = useState('');
  const [superAdminOtpSent, setSuperAdminOtpSent] = useState(false);
  const [superAdminOtpCode, setSuperAdminOtpCode] = useState('');
  const [superAdminOtpInput, setSuperAdminOtpInput] = useState('');
  const [superAdminOtpVerified, setSuperAdminOtpVerified] = useState(false);
  const [superAdminRegSuccess, setSuperAdminRegSuccess] = useState(false);
  const [superAdminCreatedId, setSuperAdminCreatedId] = useState('');

  // Driver app states
  const [activeDriverJobId, setActiveDriverJobId] = useState<string>('JOB-9001');
  const [driverCheckIn, setDriverCheckIn] = useState(false);
  const [driverPhotoUploaded, setDriverPhotoUploaded] = useState(false);
  const [driverSignature, setDriverSignature] = useState('');
  const [driverCompleteSuccess, setDriverCompleteSuccess] = useState(false);

  // Field Tech app states
  const [techJobId, setTechJobId] = useState<string>('JOB-9002');
  const [techCheckIn, setTechCheckIn] = useState(false);
  const [inspectionLeachate, setInspectionLeachate] = useState('6.8');
  const [inspectionMethane, setInspectionMethane] = useState('110');
  const [inspectionSoilCover, setInspectionSoilCover] = useState('15'); // cm
  const [techSuccess, setTechSuccess] = useState(false);

  // Supervisor App states
  const [selectedStaffToAudit, setSelectedStaffToAudit] = useState('EMP-005');
  const [supervisorFeed, setSupervisorFeed] = useState<string[]>([
    "Supervisor Somphone checked-in at Station 4 Depot",
    "Bounmy Sisoulith route optimized successfully (Saved 6.2km)"
  ]);
  const [newFeedMessage, setNewFeedMessage] = useState('');

  // Customer App States
  const [customerActiveSubTab, setCustomerActiveSubTab] = useState<'register' | 'service' | 'payment' | 'tracking' | 'whatsapp'>('register');
  const [custRegName, setCustRegName] = useState('');
  const [custRegAddress, setCustRegAddress] = useState('');
  const [custRegPhone, setCustRegPhone] = useState('');
  const [custRegType, setCustRegType] = useState<'Residential' | 'Commercial' | 'Industrial' | 'Government'>('Residential');
  const [custRegSuccess, setCustRegSuccess] = useState(false);

  // Custom Mobile Registration OTP and Package States
  const [custRegOtpSent, setCustRegOtpSent] = useState(false);
  const [custRegOtpCode, setCustRegOtpCode] = useState('');
  const [custRegOtpInput, setCustRegOtpInput] = useState('');
  const [custRegOtpVerified, setCustRegOtpVerified] = useState(false);

  const [custRegChargingType, setCustRegChargingType] = useState<'Bulk' | 'On Call' | 'Per Bags' | 'Per KG'>('Bulk');
  const [custRegWasteType, setCustRegWasteType] = useState<'Municipal' | 'Recyclable' | 'Hazardous' | 'Organic' | 'Construction'>('Municipal');
  const [custRegFrequency, setCustRegFrequency] = useState<number>(3);
  const [custRegDays, setCustRegDays] = useState<string[]>(['Mon', 'Wed', 'Fri']);
  const [custRegBagCount, setCustRegBagCount] = useState<number>(10);
  const [custRegRate, setCustRegRate] = useState<number>(200);

  const [custServiceType, setCustServiceType] = useState('Extra Container Pickup');
  const [custServiceDesc, setCustServiceDesc] = useState('');
  const [custServiceSuccess, setCustServiceSuccess] = useState(false);

  const [custComplaintDesc, setCustComplaintDesc] = useState('');
  const [custComplaintSuccess, setCustComplaintSuccess] = useState(false);

  const [custSelectedInvoiceId, setCustSelectedInvoiceId] = useState(`INV-2026-0${Math.floor(100 + Math.random() * 900)}`);
  const [custSelectedBank, setCustSelectedBank] = useState<'BCEL' | 'LDB' | 'JDB'>('BCEL');
  const [custPaymentSuccess, setCustPaymentSuccess] = useState(false);
  const [selectedPortalCustId, setSelectedPortalCustId] = useState<string>('CUST-101');

  const [trackTruckPosition, setTrackTruckPosition] = useState(25); // Percentage progress of collection truck

  // Salesman App states
  const [salesActiveSubTab, setSalesActiveSubTab] = useState<'register' | 'collection' | 'gps_login' | 'absentee' | 'vehicles'>('register');
  const [salesRegName, setSalesRegName] = useState('');
  const [salesRegAddress, setSalesRegAddress] = useState('');
  const [salesRegPhone, setSalesRegPhone] = useState('');
  const [salesRegType, setSalesRegType] = useState<'Residential' | 'Commercial' | 'Industrial' | 'Government'>('Residential');
  const [salesRegOtpSent, setSalesRegOtpSent] = useState(false);
  const [salesRegOtpCode, setSalesRegOtpCode] = useState('');
  const [salesRegOtpInput, setSalesRegOtpInput] = useState('');
  const [salesRegOtpVerified, setSalesRegOtpVerified] = useState(false);
  const [salesRegChargingType, setSalesRegChargingType] = useState<'Bulk' | 'On Call' | 'Per Bags' | 'Per KG'>('Bulk');
  const [salesRegWasteType, setSalesRegWasteType] = useState<'Municipal' | 'Recyclable' | 'Hazardous' | 'Organic' | 'Construction'>('Municipal');
  const [salesRegFrequency, setSalesRegFrequency] = useState<number>(3);
  const [salesRegDays, setSalesRegDays] = useState<string[]>(['Mon', 'Wed', 'Fri']);
  const [salesRegBagCount, setSalesRegBagCount] = useState<number>(10);
  const [salesRegRate, setSalesRegRate] = useState<number>(150);
  const [salesRegSuccess, setSalesRegSuccess] = useState(false);

  // Salesman Collection states
  const [salesCollectCustId, setSalesCollectCustId] = useState<string>('CUST-101');
  const [salesPaymentAmount, setSalesPaymentAmount] = useState<string>('');
  const [salesPrinterStatus, setSalesPrinterStatus] = useState<'disconnected' | 'connecting' | 'connected'>('connected');
  const [salesIsPrinting, setSalesIsPrinting] = useState(false);
  const [salesPrintStep, setSalesPrintStep] = useState(0); // 0: idle, 1: connecting, 2: printing, 3: completed
  const [salesPrintedReceipt, setSalesPrintedReceipt] = useState<{
    id: string;
    customerName: string;
    customerId: string;
    amount: number;
    date: string;
  } | null>(null);

  // Job Locator states
  const [salesLoginCustId, setSalesLoginCustId] = useState<string>('CUST-101');
  const [salesLoginNotes, setSalesLoginNotes] = useState('');
  const [salesLoginLog, setSalesLoginLog] = useState<{customerName: string, notes: string, lat: number, lng: number, time: string}[]>([]);

  // Absentee states
  const [salesAbsenteeEmployeeId, setSalesAbsenteeEmployeeId] = useState('EMP-001');
  const [salesAbsenteeDate, setSalesAbsenteeDate] = useState(new Date().toISOString().split('T')[0]);
  const [salesAbsenteeReasonType, setSalesAbsenteeReasonType] = useState<'Sick' | 'Personal' | 'Annual Leave' | 'Urgent'>('Sick');
  const [salesAbsenteeExplanation, setSalesAbsenteeExplanation] = useState('');
  const [salesAbsenteeSuccess, setSalesAbsenteeSuccess] = useState(false);

  // Vehicle Locator states
  const [salesVehicleOverride, setSalesVehicleOverride] = useState(false);

  const currentDriverJob = jobs.find(j => j.id === activeDriverJobId) || jobs[0];
  const currentTechJob = jobs.find(j => j.id === techJobId) || jobs.find(j => j.type === 'Bin Delivery') || jobs[1];

  // Actions
  const handleDriverCheckIn = () => {
    setDriverCheckIn(true);
    setJobs(jobs.map(j => {
      if (j.id === activeDriverJobId) {
        return { ...j, status: 'In Progress', checkInTime: new Date().toISOString() };
      }
      return j;
    }));
    addNotification(`Driver Bounmy Checked-in at GPS site coordinates for ${currentDriverJob?.customerName || 'Client'}.`, 'info');
  };

  const handleDriverComplete = (e: React.FormEvent) => {
    e.preventDefault();
    if (!driverSignature) {
      alert("Please provide digital signature name to finalize work order.");
      return;
    }
    
    const clientName = currentDriverJob?.customerName || 'Enterprise Account';
    setJobs(jobs.map(j => {
      if (j.id === activeDriverJobId) {
        return { 
          ...j, 
          status: 'Completed', 
          completedAt: new Date().toISOString(),
          checkOutTime: new Date().toISOString(),
          signatureName: driverSignature,
          photoUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=400&q=80'
        };
      }
      return j;
    }));

    // Real-time admin notification
    addNotification(`Collection Confirmed: Driver Bounmy completed pickup for ${clientName}! Verified with clean-site photo upload.`, 'success');
    
    setDriverCompleteSuccess(true);
    setTimeout(() => {
      setDriverCompleteSuccess(false);
      setDriverCheckIn(false);
      setDriverPhotoUploaded(false);
      setDriverSignature('');
    }, 3000);
  };

  const handleTechSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setJobs(jobs.map(j => {
      if (j.id === techJobId) {
        return {
          ...j,
          status: 'Completed',
          completedAt: new Date().toISOString(),
          notes: `Environmental check verified: Leachate pH ${inspectionLeachate}, Methane Gas ${inspectionMethane} PPM, Cover soil depth ${inspectionSoilCover} cm.`
        };
      }
      return j;
    }));
    setTechSuccess(true);
    setTimeout(() => {
      setTechSuccess(false);
      setTechCheckIn(false);
    }, 3000);
  };

  const addFeedMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFeedMessage.trim()) return;
    setSupervisorFeed([newFeedMessage, ...supervisorFeed]);
    setNewFeedMessage('');
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded p-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Mobile Selection & Explanations */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-emerald-400 flex items-center gap-2 uppercase tracking-wide">
              <Smartphone className="w-6 h-6" />
              Mobile Companion Suite
            </h2>
            <p className="text-slate-400 text-sm mt-1">Simulate operational workflows of frontline drivers, inspectors, and maintenance technicians directly from their responsive phone screens.</p>
          </div>

          <div className="space-y-2">
            {[
              { id: 'super_admin', label: 'Super Admin Portal Mobile', desc: 'Secure staff registration & app role assignment (driver, sales, admin office, technician, supervisor, etc.) with automated strong passwords and SMS OTP confirmation.' },
              { id: 'driver', label: 'Driver App Simulation', desc: 'Allows GPS Check-In/Out, signature capture, and digital photo inspection submission.' },
              { id: 'technician', label: 'Field Tech App Simulation', desc: 'Inspection logs, environmental checks (Methane & Leachate monitoring), and repair logs.' },
              { id: 'supervisor', label: 'Supervisor Portal Simulation', desc: 'Allows on-site audit logging, workforce shift broadcasts, and fleet reassignments.' },
              { id: 'customer', label: 'Lao Citizen Customer App', desc: 'Self-register accounts, file complaints, request instant on-call services, and pay with LaoQR.' },
              { id: 'salesman', label: 'Salesman Mobile App', desc: 'Register clients with SMS OTP, manage bill collection & receipt printing, log job location, absent reporting, and fleet maps.' }
            ].map(app => (
              <button 
                key={app.id}
                onClick={() => setActiveApp(app.id as any)}
                className={`w-full text-left p-4 rounded border transition-all cursor-pointer ${
                  activeApp === app.id 
                    ? 'bg-emerald-500/10 border-emerald-500 text-slate-100 font-semibold' 
                    : 'bg-slate-900 border-slate-700 hover:border-slate-600 text-slate-400'
                }`}
              >
                <div className="font-semibold text-sm flex items-center gap-2 uppercase tracking-wider">
                  <div className={`w-2 h-2 rounded-full ${activeApp === app.id ? 'bg-emerald-400' : 'bg-slate-600'}`}></div>
                  {app.label}
                </div>
                <div className="text-xs text-slate-400 mt-1">{app.desc}</div>
              </button>
            ))}
          </div>

          <div className="bg-slate-900 border border-slate-700 p-4 rounded text-xs text-slate-400 space-y-2">
            <div className="font-semibold text-slate-200 uppercase tracking-wider">🛠️ Real-Time Interactivity:</div>
            <div>Creating or completing jobs on the Enterprise ERP tabs will directly update the list inside this smartphone simulator, and vice-versa! Try creating a job first then selecting "Driver App".</div>
          </div>
        </div>

        {/* Right Side: Smartphone Bezel Frame */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="relative w-[340px] h-[640px] bg-slate-950 border-[10px] border-slate-700 rounded-[40px] shadow-2xl overflow-hidden flex flex-col justify-between">
            
            {/* Phone Speaker & Camera Notch */}
            <div className="absolute top-0 inset-x-0 h-6 bg-slate-800 rounded-b-2xl flex items-center justify-center gap-1.5 z-30">
              <div className="w-12 h-1.5 bg-slate-700 rounded-full"></div>
              <div className="w-2.5 h-2.5 bg-slate-900 rounded-full"></div>
            </div>

            {/* Simulated Phone UI Container */}
            <div className="h-full pt-8 flex flex-col bg-slate-900 text-slate-100 overflow-y-auto">
              
              {/* Phone Header Status Bar */}
              <div className="px-5 py-2 flex justify-between items-center text-[10px] font-mono text-slate-500 bg-slate-950">
                <span>SmartWaste Mobile v3.2</span>
                <span>● 5G | 🔋 98%</span>
              </div>

              {/* -------------------- APPLICATION CONTENT: SUPER ADMIN PORTAL -------------------- */}
              {activeApp === 'super_admin' && (
                <div className="p-4 flex-1 flex flex-col justify-between">
                  {superAdminRegSuccess ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 p-4 animate-fadeIn">
                      <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-full text-emerald-400">
                        <CheckCircle2 className="w-12 h-12 animate-pulse" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Onboarding Complete!</h3>
                        <p className="text-[10px] text-slate-400 mt-1">Staff member credentials and role assignment are now live inside the secure RBAC core.</p>
                      </div>

                      <div className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-left space-y-2 text-[10.5px]">
                        <div className="flex justify-between border-b border-slate-900 pb-1">
                          <span className="text-slate-500">Staff ID:</span>
                          <span className="font-mono text-emerald-400 font-bold">{superAdminCreatedId}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-900 pb-1">
                          <span className="text-slate-500">Full Name:</span>
                          <span className="text-slate-200 font-semibold">{superAdminRegName}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-900 pb-1">
                          <span className="text-slate-500">Assigned Role:</span>
                          <span className="text-amber-400 font-bold uppercase">{superAdminRegRole}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-900 pb-1">
                          <span className="text-slate-500">Mobile Phone:</span>
                          <span className="font-mono text-slate-300">{superAdminRegPhone}</span>
                        </div>
                        <div className="flex justify-between pt-1">
                          <span className="text-slate-500">Auto Password:</span>
                          <span className="font-mono text-cyan-400 bg-cyan-950/40 px-1 rounded font-bold border border-cyan-800/30 select-all">{superAdminRegPassword}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setSuperAdminRegName('');
                          setSuperAdminRegPhone('');
                          setSuperAdminRegRole('Driver');
                          setSuperAdminRegPassword('');
                          setSuperAdminOtpSent(false);
                          setSuperAdminOtpCode('');
                          setSuperAdminOtpInput('');
                          setSuperAdminOtpVerified(false);
                          setSuperAdminRegSuccess(false);
                          setSuperAdminCreatedId('');
                        }}
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs py-2 rounded uppercase tracking-wider transition-all cursor-pointer"
                      >
                        Onboard Another Staff
                      </button>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
                          <User className="w-4 h-4 text-emerald-400" />
                          <div>
                            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wide">Assign & Register Staff</h3>
                            <p className="text-[8.5px] text-slate-400">Add secure credentials, mobile OTP, and live active roles</p>
                          </div>
                        </div>

                        <div className="space-y-2 text-left">
                          {/* Name Input */}
                          <div>
                            <label className="text-[8px] text-slate-400 block mb-0.5 uppercase tracking-wider font-bold">Staff Full Name</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Sisavath Phomvihane"
                              value={superAdminRegName}
                              onChange={e => setSuperAdminRegName(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-850 rounded px-2 py-1 text-[11px] text-slate-200 focus:outline-none focus:border-emerald-500"
                            />
                          </div>

                          {/* App Role Selection */}
                          <div>
                            <label className="text-[8px] text-slate-400 block mb-0.5 uppercase tracking-wider font-bold">Assign Active App Role</label>
                            <select
                              value={superAdminRegRole}
                              onChange={e => setSuperAdminRegRole(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-850 rounded px-1.5 py-1 text-[11px] text-slate-200 focus:outline-none focus:border-emerald-500"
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

                          {/* Auto Generate Password */}
                          <div className="bg-slate-950 border border-slate-850 rounded p-2 space-y-1.5">
                            <div className="flex justify-between items-center">
                              <span className="text-[8px] text-cyan-400 font-bold uppercase tracking-wider">Secured Password System</span>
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
                                  setSuperAdminRegPassword(shuffled);
                                  addNotification(`Super Admin generated temporary password: ${shuffled}`, 'info');
                                }}
                                className="bg-cyan-900/40 hover:bg-cyan-900/80 text-cyan-400 border border-cyan-800/40 text-[7.5px] font-bold px-1.5 py-0.5 rounded cursor-pointer transition-all"
                              >
                                {superAdminRegPassword ? 'Regenerate' : 'Auto Generate Password'}
                              </button>
                            </div>

                            {superAdminRegPassword ? (
                              <div className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded px-2 py-1">
                                <span className="font-mono text-[10.5px] text-cyan-300 font-bold tracking-wider">{superAdminRegPassword}</span>
                                <span className="text-[7.5px] font-bold uppercase text-emerald-400 bg-emerald-950/60 px-1 rounded border border-emerald-800/40">Highly Secure</span>
                              </div>
                            ) : (
                              <p className="text-[8px] text-slate-500 italic">Click the generate button above to auto-provision a cryptographically secure random password.</p>
                            )}
                          </div>

                          {/* Mobile Phone and SMS OTP Section */}
                          <div className="bg-slate-950 border border-slate-850 rounded p-2 space-y-1.5">
                            <span className="text-[8px] text-amber-500 font-bold uppercase tracking-wider block">SMS OTP Mobile Registry</span>
                            <div className="flex gap-1.5 items-end">
                              <div className="flex-1">
                                <label className="text-[7px] text-slate-400 block mb-0.5">Mobile Phone Number</label>
                                <input
                                  type="text"
                                  disabled={superAdminOtpVerified}
                                  placeholder="e.g. +856 20 5555 1234"
                                  value={superAdminRegPhone}
                                  onChange={e => setSuperAdminRegPhone(e.target.value)}
                                  className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-0.5 text-[10px] text-slate-200 focus:outline-none focus:border-amber-500 disabled:opacity-50"
                                />
                              </div>
                              {!superAdminOtpVerified && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!superAdminRegPhone.trim()) {
                                      alert("Please enter staff mobile phone number.");
                                      return;
                                    }
                                    const code = Math.floor(1000 + Math.random() * 8999).toString();
                                    setSuperAdminOtpCode(code);
                                    setSuperAdminOtpSent(true);
                                    addNotification(`[OTP Security Dispatch] Super Admin requested OTP verification code ${code} for ${superAdminRegPhone}.`, 'info');
                                  }}
                                  className="bg-amber-600 hover:bg-amber-500 text-slate-950 text-[8px] font-bold px-2 py-1 rounded cursor-pointer whitespace-nowrap transition-colors"
                                >
                                  {superAdminOtpSent ? 'Resend OTP' : 'Send OTP'}
                                </button>
                              )}
                            </div>

                            {superAdminOtpSent && !superAdminOtpVerified && (
                              <div className="bg-slate-900 p-1.5 rounded border border-slate-800 flex items-center justify-between gap-2 animate-fadeIn">
                                <div className="flex-1">
                                  <label className="block text-[7.5px] text-slate-400">Enter Code (Sent OTP: <span className="font-bold font-mono text-amber-400">{superAdminOtpCode}</span>)</label>
                                  <input
                                    type="text"
                                    maxLength={4}
                                    placeholder="4-digit code"
                                    value={superAdminOtpInput}
                                    onChange={e => setSuperAdminOtpInput(e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-750 rounded px-2 py-0.5 text-[10px] text-slate-200 focus:outline-none"
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (superAdminOtpInput === superAdminOtpCode) {
                                      setSuperAdminOtpVerified(true);
                                      addNotification(`Staff mobile phone verified! Registration OTP approved.`, 'success');
                                    } else {
                                      alert(`Incorrect Code. The simulated dispatch OTP is ${superAdminOtpCode}`);
                                    }
                                  }}
                                  className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-[8px] font-bold px-2 py-1 rounded cursor-pointer self-end transition-colors"
                                >
                                  Verify Code
                                </button>
                              </div>
                            )}

                            {superAdminOtpVerified && (
                              <div className="flex items-center gap-1 text-emerald-400 text-[8.5px] font-semibold">
                                <Check className="w-3.5 h-3.5" /> Mobile OTP Securely Verified
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Register Confirmation Button */}
                      <button
                        type="button"
                        onClick={() => {
                          if (!superAdminRegName.trim()) {
                            alert("Please enter the staff full name.");
                            return;
                          }
                          if (!superAdminRegPhone.trim()) {
                            alert("Please enter the staff mobile phone number.");
                            return;
                          }
                          if (!superAdminRegPassword) {
                            alert("Please auto-generate a secure password first.");
                            return;
                          }
                          if (!superAdminOtpVerified) {
                            alert("Please verify the staff mobile number via OTP first.");
                            return;
                          }

                          // Add the staff to global state
                          const nextIdNum = employees.length + 1;
                          const formattedId = `EMP-${nextIdNum.toString().padStart(3, '0')}`;
                          
                          // Determine department based on selected position
                          let dept: Employee['department'] = 'Operations';
                          const pos = superAdminRegRole;
                          if (pos === 'Driver') dept = 'Operations';
                          else if (pos === 'Sales Representative') dept = 'Sales';
                          else if (pos === 'Field Mechanic' || pos === 'Fleet Manager') dept = 'Fleet';
                          else if (pos === 'HR Manager') dept = 'HR';
                          else if (pos === 'Finance Manager') dept = 'Finance';
                          else if (pos === 'Landfill Operator') dept = 'Landfill';
                          else if (pos === 'Recycling Operator') dept = 'Recycling';
                          else if (pos === 'Admin Office') dept = 'Finance';

                          const newEmpObj: Employee = {
                            id: formattedId,
                            name: superAdminRegName,
                            position: pos,
                            department: dept,
                            salary: 1350,
                            attendanceRate: 100,
                            leaveDaysTaken: 0,
                            safetyTrainingCompleted: true,
                            certifications: pos === 'Driver' 
                              ? ['Heavy Duty License Class B', 'Defensive Driver Training Certificate']
                              : ['Operational Protocols Induction'],
                            licenseExpiry: '2029-06-30',
                            certificationExpiry: '2029-06-30',
                            status: 'Active'
                          };

                          setEmployees([...employees, newEmpObj]);
                          setSuperAdminCreatedId(formattedId);
                          setSuperAdminRegSuccess(true);
                          addNotification(`Onboarded & assigned ${newEmpObj.name} to functional role "${newEmpObj.position}" with security credentials.`, 'success');
                        }}
                        className={`w-full text-xs font-bold py-2 rounded uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                          (superAdminRegName.trim() && superAdminRegPhone.trim() && superAdminRegPassword && superAdminOtpVerified)
                            ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 cursor-pointer'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-750'
                        }`}
                      >
                        <ShieldAlert className="w-4 h-4" />
                        Complete Secure Assignment
                      </button>
                    </div>
                  )}

                  {/* App Footer */}
                  <div className="border-t border-slate-800 pt-2.5 mt-3 flex justify-between items-center text-[8.5px] text-slate-500 font-mono">
                    <span>Authorized Operator: {role}</span>
                    <span>System State: SECURE 🔒</span>
                  </div>
                </div>
              )}

              {/* -------------------- APPLICATION CONTENT: DRIVER APP -------------------- */}
              {activeApp === 'driver' && (
                <div className="p-4 flex-1 flex flex-col justify-between">
                  {driverCompleteSuccess ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 p-4">
                      <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded text-emerald-400 animate-bounce">
                        <CheckCircle2 className="w-12 h-12" />
                      </div>
                      <h3 className="font-semibold text-slate-200 uppercase tracking-wider">Task Signed Off!</h3>
                      <p className="text-xs text-slate-400">GPS timestamps, digital photo proofs, and client signatures synchronized to Enterprise ERP general ledger.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Active job details */}
                      <div className="bg-slate-950 p-3 rounded border border-slate-700 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-bold uppercase tracking-wider">DISPATCHED</span>
                          <span className="text-[10px] text-slate-500 font-mono">Job ID: {currentDriverJob?.id}</span>
                        </div>
                        
                        {/* Job Selector for Driver */}
                        <div className="space-y-1">
                          <label className="text-[8px] text-slate-500 uppercase font-bold block">Assigned Collection Tasks</label>
                          <select 
                            value={activeDriverJobId}
                            onChange={e => {
                              setActiveDriverJobId(e.target.value);
                              setDriverCheckIn(false);
                              setDriverPhotoUploaded(false);
                              setDriverSignature('');
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded px-1.5 py-1 text-[11px] text-slate-200 focus:outline-none"
                          >
                            {jobs.filter(j => j.type === 'Waste Collection').map(j => (
                              <option key={j.id} value={j.id}>{j.id} - {j.customerName.substring(0, 20)}...</option>
                            ))}
                          </select>
                        </div>

                        <h4 className="font-semibold text-xs text-slate-200 uppercase tracking-wide mt-1">{currentDriverJob?.title || 'No active sweeps dispatched'}</h4>
                        <div className="text-[10px] text-slate-400 space-y-1 font-mono">
                          <div>📍 Address: <span className="text-slate-200">{currentDriverJob?.address}</span></div>
                          <div>👤 Client: <span className="text-slate-200">{currentDriverJob?.customerName}</span></div>
                        </div>
                      </div>

                      {/* Unpaid Client Warning */}
                      {(() => {
                        const driverJobClient = customers.find(c => c.name === currentDriverJob?.customerName || c.id === currentDriverJob?.customerId);
                        const isClientUnpaid = driverJobClient && (driverJobClient.outstandingDebt ?? 0) > 0;
                        if (!isClientUnpaid) return null;
                        return (
                          <div className="bg-rose-500/10 border border-rose-500/30 p-2.5 rounded-lg flex items-start gap-2 text-rose-400 animate-pulse text-left">
                            <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-rose-500" />
                            <div>
                              <span className="text-[8px] font-extrabold uppercase tracking-widest block text-rose-500">Unpaid Client Warning</span>
                              <p className="text-[9.5px] leading-snug">Client has an outstanding balance of <strong className="text-rose-300 font-mono">${driverJobClient.outstandingDebt?.toLocaleString()}</strong>. Inform client or verify collection payment.</p>
                            </div>
                          </div>
                        );
                      })()}

                      {/* Client Location & Verification Status */}
                      {(() => {
                        const driverJobClient = customers.find(c => c.name === currentDriverJob?.customerName || c.id === currentDriverJob?.customerId);
                        const isCompleted = currentDriverJob?.status === 'Completed';
                        return (
                          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-left space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-[9px] text-slate-500 font-bold uppercase">Collection Locator</span>
                              <span className={`text-[8.5px] font-bold px-1.5 py-0.5 rounded uppercase font-mono ${
                                isCompleted ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400 animate-pulse'
                              }`}>
                                {isCompleted ? '🟢 Verified Complete' : '🔴 Pending Pickup'}
                              </span>
                            </div>

                            {/* Simulated Coordinates */}
                            <div className="p-2 bg-slate-900 rounded border border-slate-850 flex items-center gap-2">
                              <div className={`p-1 rounded-full ${
                                isCompleted ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400 animate-pulse'
                              }`}>
                                <MapPin className="w-3.5 h-3.5" />
                              </div>
                              <div className="font-mono text-[10px]">
                                <span className="text-slate-500 uppercase block text-[8px]">Client Site GPS</span>
                                <span className={isCompleted ? 'text-emerald-400 font-bold' : 'text-rose-500 font-bold'}>
                                  [{driverJobClient?.lat?.toFixed(4) || '17.9632'}° N, {driverJobClient?.lng?.toFixed(4) || '102.6135'}° E]
                                </span>
                              </div>
                            </div>

                            {/* Simulated Radar / Map View */}
                            <div className="relative h-14 bg-slate-900 border border-slate-850 rounded overflow-hidden flex items-center justify-center">
                              <div className="absolute inset-0 opacity-10">
                                <div className="absolute top-4 inset-x-0 h-[1px] bg-slate-400"></div>
                                <div className="absolute top-9 inset-x-0 h-[1px] bg-slate-400"></div>
                                <div className="absolute left-10 inset-y-0 w-[1px] bg-slate-400"></div>
                                <div className="absolute left-24 inset-y-0 w-[1px] bg-slate-400"></div>
                              </div>
                              <div className="flex flex-col items-center z-10">
                                <MapPin className={`w-4 h-4 ${isCompleted ? 'text-emerald-400' : 'text-rose-500 animate-bounce'}`} />
                                <span className={`text-[7.5px] font-mono px-1 rounded ${
                                  isCompleted ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' : 'bg-rose-950 text-rose-400 border border-rose-500/30'
                                }`}>
                                  {driverJobClient?.name ? driverJobClient.name.substring(0, 18) : 'Client Site'}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })()}

                      {/* Driver Check-In controls */}
                      {!driverCheckIn ? (
                        <div className="bg-slate-800 p-3 border border-slate-700 rounded space-y-3 text-center">
                          <p className="text-[11px] text-slate-400">You must execute on-site geofencing GPS verification before clearing containers.</p>
                          <button 
                            onClick={handleDriverCheckIn}
                            className="w-full bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs py-2 rounded flex items-center justify-center gap-1.5 uppercase tracking-wider cursor-pointer transition-colors"
                          >
                            <MapPin className="w-4 h-4 animate-bounce" /> Check-In (Log GPS Location)
                          </button>
                        </div>
                      ) : (
                        <form onSubmit={handleDriverComplete} className="space-y-3">
                          <div className="bg-emerald-500/10 border border-emerald-500/20 p-2.5 rounded text-[10px] text-emerald-400 font-mono text-center">
                            ✔ GPS locked at target sector coordinates.
                          </div>

                          {/* Virtual Photo Upload */}
                          <div className="border border-slate-700 bg-slate-950 rounded p-3 text-center space-y-2">
                            <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Step 2: Clean Site Photo Proof</span>
                            
                            {!driverPhotoUploaded ? (
                              <button 
                                type="button"
                                onClick={() => setDriverPhotoUploaded(true)}
                                className="mx-auto bg-slate-800 border border-slate-700 text-slate-300 font-bold text-[10px] px-3 py-1.5 rounded flex items-center gap-1 cursor-pointer hover:bg-slate-700 transition-colors"
                              >
                                <Camera className="w-3.5 h-3.5" /> Virtual Photo Upload
                              </button>
                            ) : (
                              <div className="text-emerald-400 text-[10px] font-bold flex items-center gap-1 justify-center uppercase tracking-wider">
                                <Check className="w-3.5 h-3.5" /> Photo upload successful
                              </div>
                            )}
                          </div>

                          {/* Signature capture field */}
                          <div className="border border-slate-700 bg-slate-950 rounded p-3 space-y-2">
                            <label className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Step 3: Secure Sign-off Name</label>
                            <div className="relative">
                              <PenTool className="w-3.5 h-3.5 text-slate-500 absolute left-2 top-2.5" />
                              <input 
                                required
                                type="text" 
                                placeholder="Client Authorized Initials..." 
                                value={driverSignature}
                                onChange={e => setDriverSignature(e.target.value)}
                                className="w-full bg-slate-800 border border-slate-700 rounded pl-7 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                              />
                            </div>
                          </div>

                          <button 
                            type="submit"
                            className="w-full bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs py-2 rounded uppercase tracking-wider cursor-pointer transition-colors"
                          >
                            Finalize & Complete Job Ticket
                          </button>
                        </form>
                      )}
                    </div>
                  )}

                  {/* Shift statistics footer inside driver app */}
                  <div className="border-t border-slate-800 pt-3 flex justify-between items-center text-[10px] text-slate-500 font-mono">
                    <span>Driver on duty: Bounmy</span>
                    <span>Tonnage: 12.8t / 18t max</span>
                  </div>
                </div>
              )}

              {/* -------------------- APPLICATION CONTENT: TECHNICIAN APP -------------------- */}
              {activeApp === 'technician' && (
                <div className="p-4 flex-1 flex flex-col justify-between">
                  {techSuccess ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 p-4">
                      <div className="bg-sky-500/10 border border-sky-500/30 p-4 rounded text-sky-400 animate-bounce">
                        <CheckCircle2 className="w-12 h-12" />
                      </div>
                      <h3 className="font-semibold text-slate-200 uppercase tracking-wider">Inspection Posted!</h3>
                      <p className="text-xs text-slate-400">Landfill cell environmental telemetry log updated. Methane gas indices updated in general manager database.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="bg-slate-950 p-3 rounded border border-slate-700 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] bg-sky-500/10 text-sky-400 px-2 py-0.5 rounded border border-sky-500/20 font-bold uppercase tracking-wider">COMPLIANCE INSPEC</span>
                          <span className="text-[10px] text-slate-500 font-mono">TASK-502</span>
                        </div>
                        <h4 className="font-semibold text-xs text-slate-200 uppercase tracking-wide">Environmental Soil & Gas Check Cell 4</h4>
                      </div>

                      {!techCheckIn ? (
                        <div className="bg-slate-800 p-3 border border-slate-700 rounded space-y-3 text-center">
                          <p className="text-[11px] text-slate-400">Trigger active environmental probe calibrations on site Cell 4.</p>
                          <button 
                            onClick={() => setTechCheckIn(true)}
                            className="w-full bg-sky-600 hover:bg-sky-500 text-slate-950 font-bold text-xs py-2 rounded flex items-center justify-center gap-1.5 uppercase tracking-wider cursor-pointer transition-colors"
                          >
                            <Play className="w-3.5 h-3.5" /> Initialize Probe Sync
                          </button>
                        </div>
                      ) : (
                        <form onSubmit={handleTechSubmit} className="space-y-3">
                          <div className="bg-sky-950/20 p-3 rounded border border-slate-700 space-y-3">
                            <span className="text-[10px] text-sky-400 font-semibold block uppercase tracking-wider">Environmental Reading Entry</span>
                            
                            <div className="grid grid-cols-3 gap-2">
                              <div>
                                <label className="text-[9px] text-slate-400 block mb-0.5">Leachate pH</label>
                                <input 
                                  type="text" 
                                  value={inspectionLeachate}
                                  onChange={e => setInspectionLeachate(e.target.value)}
                                  className="w-full bg-slate-800 border border-slate-700 rounded p-1 text-xs text-center font-mono text-slate-200 focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="text-[9px] text-slate-400 block mb-0.5">Methane (PPM)</label>
                                <input 
                                  type="text" 
                                  value={inspectionMethane}
                                  onChange={e => setInspectionMethane(e.target.value)}
                                  className="w-full bg-slate-800 border border-slate-700 rounded p-1 text-xs text-center font-mono text-slate-200 focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="text-[9px] text-slate-400 block mb-0.5">Cover Soil (cm)</label>
                                <input 
                                  type="text" 
                                  value={inspectionSoilCover}
                                  onChange={e => setInspectionSoilCover(e.target.value)}
                                  className="w-full bg-slate-800 border border-slate-700 rounded p-1 text-xs text-center font-mono text-slate-200 focus:outline-none"
                                />
                              </div>
                            </div>
                          </div>

                          <button 
                            type="submit"
                            className="w-full bg-sky-600 hover:bg-sky-500 text-slate-950 font-bold text-xs py-2 rounded uppercase tracking-wider cursor-pointer transition-colors"
                          >
                            Upload Compliance Metrics
                          </button>
                        </form>
                      )}
                    </div>
                  )}

                  <div className="border-t border-slate-800 pt-3 flex justify-between items-center text-[10px] text-slate-500 font-mono">
                    <span>Environmental Tech: Noy</span>
                    <span>Status: Calibrated</span>
                  </div>
                </div>
              )}

              {/* -------------------- APPLICATION CONTENT: SUPERVISOR APP -------------------- */}
              {activeApp === 'supervisor' && (
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Shift broad caster */}
                    <form onSubmit={addFeedMessage} className="bg-slate-950 p-3 rounded border border-slate-700 space-y-2">
                      <span className="text-[10px] text-emerald-400 font-semibold block uppercase tracking-wider">Broadcast On-Site Dispatch Message</span>
                      <div className="flex gap-1.5">
                        <input 
                          type="text" 
                          placeholder="Broadcast message to team..." 
                          value={newFeedMessage}
                          onChange={e => setNewFeedMessage(e.target.value)}
                          className="flex-1 bg-slate-800 border border-slate-700 rounded px-2.5 py-1 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                        />
                        <button 
                          type="submit"
                          className="bg-emerald-600 hover:bg-emerald-500 p-1.5 rounded text-slate-950 cursor-pointer transition-colors"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </form>

                    {/* Operational feed */}
                    <div className="space-y-2">
                      <span className="text-[10px] text-slate-400 font-semibold block uppercase tracking-wider">Live Operational Updates</span>
                      <div className="space-y-1.5 max-h-[220px] overflow-y-auto">
                        {supervisorFeed.map((msg, idx) => (
                          <div key={idx} className="bg-slate-800 border border-slate-700 p-2 rounded text-[10px] text-slate-300 font-mono">
                            {msg}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-700 pt-3 flex justify-between items-center text-[10px] text-slate-500 font-mono">
                    <span>Supervisor: Santi</span>
                    <span>Region: Vientiane Block 4</span>
                  </div>
                </div>
              )}

              {/* -------------------- APPLICATION CONTENT: LAO CUSTOMER PORTAL APP -------------------- */}
              {activeApp === 'customer' && (
                <div className="p-3.5 flex-1 flex flex-col justify-between text-sans">
                  
                  {/* Top Bar for sub-navigation */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center bg-slate-950 p-2 rounded-lg border border-slate-800">
                      <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-400" /> Lao Citizen Portal
                      </span>
                      <span className="text-[9px] text-slate-500 font-mono">v1.0.8 (Live)</span>
                    </div>

                    {/* Active Customer Selector for simulation purposes */}
                    <div className="bg-slate-950 p-2 rounded-lg border border-slate-800 flex items-center justify-between gap-1.5 text-xs">
                      <span className="text-[9px] text-emerald-400 uppercase font-bold shrink-0">Billed Account:</span>
                      <select
                        value={selectedPortalCustId}
                        onChange={e => {
                          setSelectedPortalCustId(e.target.value);
                          setCustPaymentSuccess(false); // Reset payment success view
                        }}
                        className="bg-slate-900 border border-slate-850 rounded text-[10px] text-slate-200 px-2 py-1 focus:outline-none w-full font-semibold focus:border-emerald-500"
                      >
                        {customers.map(c => (
                          <option key={c.id} value={c.id}>{c.name} ({c.id})</option>
                        ))}
                      </select>
                    </div>

                    {/* Sub Tab Navigation Grid */}
                    <div className="grid grid-cols-5 gap-1 text-[9px] bg-slate-950 p-1 rounded border border-slate-800">
                      {[
                        { id: 'register', label: 'Register' },
                        { id: 'service', label: 'On-Call' },
                        { id: 'payment', label: 'LaoQR' },
                        { id: 'tracking', label: 'Live' },
                        { id: 'whatsapp', label: 'Support' }
                      ].map(subTab => (
                        <button
                          key={subTab.id}
                          type="button"
                          onClick={() => setCustomerActiveSubTab(subTab.id as any)}
                          className={`py-1 text-center font-semibold rounded cursor-pointer transition-all truncate ${
                            customerActiveSubTab === subTab.id 
                              ? 'bg-slate-800 text-emerald-400 border-b border-emerald-500' 
                              : 'text-slate-400 hover:text-slate-300'
                          }`}
                        >
                          {subTab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* SUB-TAB CONTENTS */}
                  <div className="flex-1 my-3 overflow-y-auto max-h-[440px] pr-0.5 space-y-3">
                    
                    {/* SUB-TAB 1: SELF-REGISTER */}
                    {customerActiveSubTab === 'register' && (
                      <div className="space-y-3 text-left">
                        {custRegSuccess ? (
                          <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl text-center space-y-2 animate-fadeIn">
                            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto animate-bounce" />
                            <h4 className="font-bold text-xs text-slate-200 uppercase tracking-wider">Registration Received!</h4>
                            <p className="text-[10px] text-slate-400">Account verified via mobile OTP, geocoded & integrated into CRM. Service package and pricing locked successfully.</p>
                            <button
                              type="button"
                              onClick={() => {
                                setCustRegSuccess(false);
                                setCustRegName('');
                                setCustRegAddress('');
                                setCustRegPhone('');
                                setCustRegOtpSent(false);
                                setCustRegOtpCode('');
                                setCustRegOtpInput('');
                                setCustRegOtpVerified(false);
                              }}
                              className="text-[9px] text-emerald-400 font-semibold underline mt-2"
                            >
                              Register another account
                            </button>
                          </div>
                        ) : (
                          <form 
                            onSubmit={(e) => {
                              e.preventDefault();
                              if (!custRegName || !custRegPhone) {
                                alert("Please provide at least Name and Phone number.");
                                return;
                              }
                              if (!custRegOtpVerified) {
                                alert("Please confirm your phone number with SMS OTP before submitting.");
                                return;
                              }
                              const id = `CUST-${Math.floor(200 + Math.random() * 799)}`;
                              const computedSum = (Number(custRegRate) || 0) * (Number(custRegFrequency) || 1) * (custRegChargingType === 'Per Bags' ? (Number(custRegBagCount) || 1) : 1);
                              
                              const newClient: Customer = {
                                id,
                                name: custRegName,
                                type: custRegType,
                                address: custRegAddress || 'Lane Xang Avenue, Vientiane, Laos',
                                lat: 17.965 + (Math.random() - 0.5) * 0.05,
                                lng: 102.612 + (Math.random() - 0.5) * 0.05,
                                phone: custRegPhone,
                                email: 'Mobile Verified Only',
                                contractStart: new Date().toISOString().split('T')[0],
                                contractEnd: new Date(Date.now() + 31536000000).toISOString().split('T')[0],
                                contractDetails: `Mobile registered waste service. Unit Rate: $${custRegRate}/unit, Freq: ${custRegFrequency} times/wk, Unit: ${custRegChargingType}`,
                                servicePackage: 'Standard',
                                monthlyBilling: computedSum,
                                wasteVolume: custRegChargingType === 'Per Bags' ? 5 : 25,
                                wasteType: custRegWasteType,
                                satisfactionScore: 5.0,
                                chargingType: custRegChargingType,
                                serviceFrequency: custRegFrequency,
                                collectionDays: custRegDays,
                                bagCount: custRegBagCount,
                                serviceRate: custRegRate,
                                serviceSum: computedSum
                              };
                              setCustomers([newClient, ...customers]);
                              setCustRegSuccess(true);
                              addNotification(`Lao Customer Self-Registered: ${custRegName} (${custRegType}) added to CRM database with verified phone. Rate: $${custRegRate} x ${custRegFrequency} runs/wk = Total $${computedSum}/mo.`, 'success');
                            }}
                            className="space-y-2.5 bg-slate-950 p-3 rounded-lg border border-slate-800"
                          >
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block border-b border-slate-800 pb-1.5">Self-Register New Account</span>
                            
                            <div>
                              <label className="text-[9px] text-slate-400 block mb-0.5">Company / Citizen Name</label>
                              <input 
                                required
                                type="text"
                                placeholder="e.g. Bounmy Sisawat"
                                value={custRegName}
                                onChange={e => setCustRegName(e.target.value)}
                                className="w-full bg-slate-850 border border-slate-700 rounded px-2 py-1 text-[11px] text-slate-200 focus:outline-none focus:border-emerald-500"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="text-[9px] text-slate-400 block mb-0.5">Street Address</label>
                                <input 
                                  required
                                  type="text"
                                  placeholder="e.g. Sisattanak, Vientiane"
                                  value={custRegAddress}
                                  onChange={e => setCustRegAddress(e.target.value)}
                                  className="w-full bg-slate-850 border border-slate-700 rounded px-2 py-1 text-[11px] text-slate-200 focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="text-[9px] text-slate-400 block mb-0.5">Client Sector</label>
                                <select 
                                  value={custRegType}
                                  onChange={e => setCustRegType(e.target.value as any)}
                                  className="w-full bg-slate-850 border border-slate-700 rounded px-1.5 py-1 text-[11px] text-slate-200 focus:outline-none"
                                >
                                  <option value="Residential">Residential</option>
                                  <option value="Commercial">Commercial</option>
                                  <option value="Industrial">Industrial</option>
                                  <option value="Government">Government</option>
                                </select>
                              </div>
                            </div>

                            {/* Mobile SMS OTP Section */}
                            <div className="bg-slate-900 border border-slate-800 p-2 rounded-md space-y-2">
                              <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-wider block">Mobile Number OTP Verification</span>
                              
                              <div className="flex gap-1.5 items-end">
                                <div className="flex-1">
                                  <label className="text-[8px] text-slate-400 block">Contact Phone Number</label>
                                  <input 
                                    required
                                    type="text"
                                    disabled={custRegOtpVerified}
                                    placeholder="+856 20 5..."
                                    value={custRegPhone}
                                    onChange={e => setCustRegPhone(e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-700 rounded px-1.5 py-0.5 text-[11px] text-slate-200 focus:outline-none disabled:opacity-50"
                                  />
                                </div>
                                {!custRegOtpVerified && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (!custRegPhone) {
                                        alert("Please enter phone number first.");
                                        return;
                                      }
                                      const code = Math.floor(1000 + Math.random() * 9000).toString();
                                      setCustRegOtpCode(code);
                                      setCustRegOtpSent(true);
                                      addNotification(`Mobile Verification Code [${code}] dispatched via simulated SMS.`, 'info');
                                    }}
                                    className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-[9px] font-bold px-2 py-1 rounded transition-colors whitespace-nowrap cursor-pointer"
                                  >
                                    {custRegOtpSent ? 'Resend' : 'Send Code'}
                                  </button>
                                )}
                              </div>

                              {custRegOtpSent && !custRegOtpVerified && (
                                <div className="bg-slate-950 p-1.5 rounded border border-slate-800 flex items-center justify-between gap-2 animate-fadeIn">
                                  <div className="flex-1">
                                    <label className="block text-[8px] text-slate-400 mb-0.5">Enter Code (Code: {custRegOtpCode})</label>
                                    <input 
                                      type="text" 
                                      placeholder="OTP Code"
                                      maxLength={4}
                                      value={custRegOtpInput}
                                      onChange={e => setCustRegOtpInput(e.target.value)}
                                      className="w-full bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-[10px] text-slate-200 focus:outline-none"
                                    />
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (custRegOtpInput === custRegOtpCode) {
                                        setCustRegOtpVerified(true);
                                        addNotification(`Lao mobile registration number verified!`, 'success');
                                      } else {
                                        alert(`Incorrect SMS code. Simulated OTP is ${custRegOtpCode}`);
                                      }
                                    }}
                                    className="bg-teal-600 hover:bg-teal-500 text-slate-950 text-[9px] font-bold px-2.5 py-1 rounded cursor-pointer self-end"
                                  >
                                    Verify
                                  </button>
                                </div>
                              )}

                              {custRegOtpVerified && (
                                <div className="flex items-center gap-1.5 text-emerald-400 text-[10px] font-semibold mt-1">
                                  <Check className="w-3.5 h-3.5" /> Mobile Phone Verified Successfully
                                </div>
                              )}
                            </div>

                            {/* Service Package Config in Mobile */}
                            <div className="bg-slate-900 border border-slate-800 p-2 rounded-md space-y-2">
                              <span className="text-[9px] text-sky-400 font-bold uppercase tracking-wider block">Service Package Options</span>
                              
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="text-[8px] text-slate-400 block mb-0.5">Waste Type</label>
                                  <select 
                                    value={custRegWasteType}
                                    onChange={e => setCustRegWasteType(e.target.value as any)}
                                    className="w-full bg-slate-950 border border-slate-700 rounded px-1 py-0.5 text-[10px] text-slate-200 focus:outline-none"
                                  >
                                    <option value="Municipal">Municipal</option>
                                    <option value="Recyclable">Recyclable</option>
                                    <option value="Hazardous">Hazardous</option>
                                    <option value="Organic">Organic</option>
                                    <option value="Construction">Construction</option>
                                  </select>
                                </div>

                                <div>
                                  <label className="text-[8px] text-slate-400 block mb-0.5">Charging Unit</label>
                                  <select 
                                    value={custRegChargingType}
                                    onChange={e => setCustRegChargingType(e.target.value as any)}
                                    className="w-full bg-slate-950 border border-slate-700 rounded px-1 py-0.5 text-[10px] text-slate-200 focus:outline-none"
                                  >
                                    <option value="Bulk">Bulk Package</option>
                                    <option value="On Call">On Call</option>
                                    <option value="Per Bags">Per Bags</option>
                                    <option value="Per KG">Per KG</option>
                                  </select>
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="text-[8px] text-slate-400 block mb-0.5">Freq (runs/wk)</label>
                                  <input 
                                    type="number"
                                    min={1}
                                    max={7}
                                    value={custRegFrequency}
                                    onChange={e => setCustRegFrequency(Math.max(1, Math.min(7, Number(e.target.value))))}
                                    className="w-full bg-slate-950 border border-slate-700 rounded px-1 py-0.5 text-[10px] text-slate-200 focus:outline-none"
                                  />
                                </div>

                                <div>
                                  <label className="text-[8px] text-slate-400 block mb-0.5">
                                    {custRegChargingType === 'Per Bags' ? 'Bag Space (fill)' : 'Est. Tons'}
                                  </label>
                                  <input 
                                    type="number"
                                    min={0}
                                    placeholder={custRegChargingType === 'Per Bags' ? 'Bags' : 'Tons'}
                                    value={custRegChargingType === 'Per Bags' ? custRegBagCount : undefined}
                                    onChange={e => {
                                      if (custRegChargingType === 'Per Bags') {
                                        setCustRegBagCount(Number(e.target.value));
                                      }
                                    }}
                                    className="w-full bg-slate-950 border border-slate-700 rounded px-1 py-0.5 text-[10px] text-slate-200 focus:outline-none"
                                  />
                                </div>
                              </div>

                              {/* Collection Days Select */}
                              <div>
                                <label className="text-[8px] text-slate-400 block mb-0.5">Collection Day Option</label>
                                <div className="flex gap-1 flex-wrap">
                                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => {
                                    const isSel = custRegDays.includes(day);
                                    return (
                                      <button
                                        key={day}
                                        type="button"
                                        onClick={() => {
                                          const next = isSel ? custRegDays.filter(d => d !== day) : [...custRegDays, day];
                                          setCustRegDays(next);
                                        }}
                                        className={`px-1.5 py-0.5 rounded text-[9px] font-semibold transition-all cursor-pointer ${
                                          isSel ? 'bg-emerald-600 text-slate-950 font-bold' : 'bg-slate-950 text-slate-400 border border-slate-800'
                                        }`}
                                      >
                                        {day.substring(0,3)}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800 items-center">
                                <div>
                                  <label className="text-[8px] text-slate-400 block">Unit Rate ($)</label>
                                  <input 
                                    type="number"
                                    value={custRegRate}
                                    onChange={e => setCustRegRate(Number(e.target.value))}
                                    className="w-full bg-slate-950 border border-slate-700 rounded px-1 py-0.5 text-[10px] font-mono text-emerald-400 focus:outline-none"
                                  />
                                </div>
                                <div className="text-right">
                                  <span className="text-[8px] text-slate-500 block">Calculated Sum</span>
                                  <span className="text-xs font-mono font-bold text-emerald-400">
                                    ${((Number(custRegRate) || 0) * (Number(custRegFrequency) || 1) * (custRegChargingType === 'Per Bags' ? (Number(custRegBagCount) || 1) : 1)).toLocaleString()}/mo
                                  </span>
                                </div>
                              </div>
                            </div>

                            <button
                              type="submit"
                              className="w-full bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-[10px] py-2 rounded uppercase tracking-wider cursor-pointer"
                            >
                              ✓ Submit Registration & Map GPS
                            </button>
                          </form>
                        )}
                      </div>
                    )}

                    {/* SUB-TAB 2: SERVICE CALLS & COMPLAINTS */}
                    {customerActiveSubTab === 'service' && (
                      <div className="space-y-3">
                        {custServiceSuccess ? (
                          <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl text-center space-y-2 animate-fadeIn">
                            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto animate-bounce" />
                            <h4 className="font-bold text-xs text-slate-200 uppercase tracking-wider">Service Dispatched!</h4>
                            <p className="text-[10px] text-slate-400">Request added to fleet dispatch queue. Work order ticket created for immediate routing.</p>
                            <button
                              type="button"
                              onClick={() => {
                                setCustServiceSuccess(false);
                                setCustServiceDesc('');
                              }}
                              className="text-[9px] text-emerald-400 font-semibold underline mt-2"
                            >
                              Request another service
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            {/* Service Ticket Form */}
                            <form 
                              onSubmit={(e) => {
                                e.preventDefault();
                                const jobId = `JOB-M${Math.floor(1000 + Math.random() * 8999)}`;
                                const activeCustomer = customers[0] || { id: 'CUST-101', name: 'Direct Portal Client', address: 'Samsenthai Rd, Vientiane' };
                                const newJob: Job = {
                                  id: jobId,
                                  title: `On-Call: ${custServiceType}`,
                                  type: 'Waste Collection',
                                  status: 'Dispatched',
                                  customerId: activeCustomer.id,
                                  customerName: activeCustomer.name,
                                  address: activeCustomer.address,
                                  assignedTeam: 'Bounmy Sisoulith',
                                  priority: 'High',
                                  createdAt: new Date().toISOString().split('T')[0]
                                };
                                setJobs([newJob, ...jobs]);
                                setCustServiceSuccess(true);
                                addNotification(`Urgent Citizen Service Call: Ticket ${jobId} (${custServiceType}) generated. Dispatched to driver Bounmy!`, 'warning');
                              }}
                              className="space-y-2.5 bg-slate-950 p-3 rounded-lg border border-slate-800"
                            >
                              <span className="text-[10px] text-amber-400 font-bold uppercase tracking-widest block border-b border-slate-800 pb-1.5">Request On-Call Clean-Up</span>
                              
                              <div>
                                <label className="text-[9px] text-slate-400 block mb-1">Service Required</label>
                                <select 
                                  value={custServiceType}
                                  onChange={e => setCustServiceType(e.target.value)}
                                  className="w-full bg-slate-850 border border-slate-700 rounded px-1.5 py-1 text-[11px] text-slate-200 focus:outline-none"
                                >
                                  <option value="Extra Container Pickup">Extra Container Pickup</option>
                                  <option value="Hazardous Waste Disposal">Hazardous Waste Disposal</option>
                                  <option value="Recycling Bin Delivery">Recycling Bin Delivery</option>
                                  <option value="Bulky Waste Sweep">Bulky Waste Sweep</option>
                                  <option value="Illegal Dump Report">Illegal Dump Report</option>
                                </select>
                              </div>

                              <div>
                                <label className="text-[9px] text-slate-400 block mb-1">Notes / GPS sector details</label>
                                <textarea 
                                  required
                                  rows={2}
                                  placeholder="Provide instructions for frontline drivers..."
                                  value={custServiceDesc}
                                  onChange={e => setCustServiceDesc(e.target.value)}
                                  className="w-full bg-slate-850 border border-slate-700 rounded p-2 text-[11px] text-slate-200 focus:outline-none"
                                />
                              </div>

                              <button
                                type="submit"
                                className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[10px] py-1.5 rounded uppercase tracking-wider cursor-pointer"
                              >
                                ⚡ Dispatch Urgent Collection
                              </button>
                            </form>

                            {/* Citizen Complaint Box */}
                            {custComplaintSuccess ? (
                              <div className="p-3 bg-rose-500/15 border border-rose-500/20 rounded-lg text-rose-400 text-[10px] font-semibold text-center animate-fadeIn">
                                ✓ Complaint filed. Customer Service notified!
                              </div>
                            ) : (
                              <form 
                                onSubmit={(e) => {
                                  e.preventDefault();
                                  if (!custComplaintDesc) return;
                                  setCustComplaintSuccess(true);
                                  addNotification(`Customer complaint filed: "${custComplaintDesc.slice(0, 45)}...". Routed to CS supervisor Santi.`, 'warning');
                                  setTimeout(() => setCustComplaintSuccess(false), 4000);
                                }}
                                className="space-y-2.5 bg-slate-950 p-3 rounded-lg border border-slate-800"
                              >
                                <span className="text-[10px] text-rose-400 font-bold uppercase tracking-widest block border-b border-slate-800 pb-1.5">File Service Complaint</span>
                                
                                <div>
                                  <label className="text-[9px] text-slate-400 block mb-1">Nature of Complaint / Disruption</label>
                                  <textarea 
                                    required
                                    rows={2}
                                    placeholder="Describe missed pickup, leaking bin, or noise disruption..."
                                    value={custComplaintDesc}
                                    onChange={e => setCustComplaintDesc(e.target.value)}
                                    className="w-full bg-slate-850 border border-slate-700 rounded p-2 text-[11px] text-slate-200 focus:outline-none"
                                  />
                                </div>

                                <button
                                  type="submit"
                                  className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold text-[10px] py-1 rounded uppercase tracking-wider cursor-pointer"
                                >
                                  ⚠ File Ticket & Route to Supervisor
                                </button>
                              </form>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* SUB-TAB 3: MULTI-BANK QR PAYMENT */}
                    {customerActiveSubTab === 'payment' && (
                      <div className="space-y-3 bg-slate-950 p-3 rounded-lg border border-slate-800">
                        <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest block border-b border-slate-800 pb-1.5">Settle Bill with Multi-Bank QR</span>
                        
                        {custPaymentSuccess ? (
                          <div className="p-4 text-center space-y-2 animate-fadeIn">
                            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto animate-bounce" />
                            <h4 className="font-bold text-xs text-emerald-400">BILLING INVOICE SETTLED</h4>
                            <p className="text-[10px] text-slate-400">Payment approved via bank clearing webhook. Thank you for using Smart Waste Mobile.</p>
                            <button
                              type="button"
                              onClick={() => setCustPaymentSuccess(false)}
                              className="text-[9px] text-emerald-400 underline"
                            >
                              View Invoice History
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-3 text-left">
                            {(() => {
                              const selCust = customers.find(c => c.id === selectedPortalCustId) || customers[0];
                              const debt = selCust?.outstandingDebt ?? 0;
                              return (
                                <div className="text-[10px] text-slate-400 space-y-1 bg-slate-900 p-2 rounded border border-slate-800">
                                  <div>Invoice: <strong className="text-slate-200">{custSelectedInvoiceId}</strong></div>
                                  <div>Due Date: <span className="font-mono text-slate-300">2026-08-15</span></div>
                                  <div>Account Code: <span className="text-slate-300 font-semibold">{selCust?.id}</span></div>
                                  <div>Service Description: <span className="text-slate-300 font-semibold">Monthly Service Package</span></div>
                                  <div>Outstanding Debt: <strong className={debt > 0 ? "text-amber-400 font-bold" : "text-emerald-400 font-bold"}>${debt.toLocaleString()} USD</strong></div>
                                </div>
                              );
                            })()}

                            {/* Multi-bank select */}
                            <div className="space-y-1">
                              <label className="text-[9px] text-slate-400 block font-bold">Select Lao Bank App</label>
                              <div className="grid grid-cols-3 gap-1.5 text-[9px]">
                                {[
                                  { id: 'BCEL', name: 'BCEL One', bg: 'bg-blue-600' },
                                  { id: 'LDB', name: 'LDB Trust', bg: 'bg-amber-600' },
                                  { id: 'JDB', name: 'JDB Wallet', bg: 'bg-red-600' }
                                ].map(bank => (
                                  <button
                                    key={bank.id}
                                    type="button"
                                    onClick={() => setCustSelectedBank(bank.id as any)}
                                    className={`py-1 rounded font-bold border cursor-pointer ${
                                      custSelectedBank === bank.id 
                                        ? 'border-emerald-500 bg-slate-850 text-white' 
                                        : 'border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {bank.name}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* QR Canvas */}
                            <div className="flex flex-col items-center justify-center bg-white p-2 rounded-lg border-2 border-slate-800 mx-auto w-28 h-28 relative">
                              <svg className="w-24 h-24" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                                <path d="M 5,5 H 25 V 25 H 5 Z M 10,10 H 20 V 20 H 10 Z" fill="#0f172a" />
                                <path d="M 75,5 H 95 V 25 H 75 Z M 80,10 H 90 V 20 H 80 Z" fill="#0f172a" />
                                <path d="M 5,75 H 25 V 95 H 5 Z M 10,80 H 20 V 90 H 10 Z" fill="#0f172a" />
                                <rect x="35" y="10" width="5" height="15" fill="#334155" />
                                <rect x="45" y="5" width="10" height="5" fill="#334155" />
                                <rect x="60" y="15" width="8" height="8" fill="#1e293b" />
                                <rect x="35" y="30" width="12" height="6" fill="#334155" />
                                <rect x="5" y="35" width="15" height="5" fill="#0f172a" />
                                <circle cx="50" cy="50" r="10" fill="#f1f5f9" stroke="#1e293b" strokeWidth="1" />
                              </svg>
                              <div className={`absolute w-7 h-7 rounded-full border shadow flex items-center justify-center font-bold text-[7px] text-white ${
                                custSelectedBank === 'BCEL' ? 'bg-blue-600' : custSelectedBank === 'LDB' ? 'bg-amber-600' : 'bg-red-600'
                              }`}>
                                {custSelectedBank}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                const selCust = customers.find(c => c.id === selectedPortalCustId) || customers[0];
                                const debtPaid = selCust?.outstandingDebt ?? 0;
                                if (debtPaid <= 0) {
                                  alert("This account has an outstanding debt of $0.00 and is fully settled! No billing reconciliation is needed.");
                                  return;
                                }

                                setCustPaymentSuccess(true);
                                
                                // Post transaction to core ERP ledger!
                                const ledgerEntry: Transaction = {
                                  id: `TX-${Math.floor(4000 + Math.random() * 999)}`,
                                  date: new Date().toISOString().split('T')[0],
                                  type: 'Revenue',
                                  category: `LaoQR - ${custSelectedBank} clearing` as any,
                                  account: 'Accounts Receivable',
                                  description: `Mobile App QR payment for outstanding debt settled via ${custSelectedBank} One from ${selCust?.name}`,
                                  amount: debtPaid,
                                  department: 'Administration'
                                };
                                setTransactions([ledgerEntry, ...transactions]);

                                // Reconcile and deduct debt!
                                const updatedCustomers = customers.map(c => {
                                  if (c.id === selCust.id) {
                                    return { ...c, outstandingDebt: 0 };
                                  }
                                  return c;
                                });
                                setCustomers(updatedCustomers);

                                addNotification(`Auto-Reconciliation Verified: Settled $${debtPaid.toLocaleString()} outstanding debt for ${selCust?.name} via ${custSelectedBank} One. Accounts fully reconciled.`, 'success');
                              }}
                              className={`w-full text-slate-950 font-bold text-[10px] py-1.5 rounded uppercase tracking-wider cursor-pointer text-center flex items-center justify-center gap-1.5 ${
                                custSelectedBank === 'BCEL' ? 'bg-blue-400 hover:bg-blue-300' : custSelectedBank === 'LDB' ? 'bg-amber-400 hover:bg-amber-300' : 'bg-red-400 hover:bg-red-300'
                              }`}
                            >
                              <CreditCard className="w-3.5 h-3.5" /> Confirm QR Settlement (${custSelectedBank})
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* SUB-TAB 4: COLLECTION VEHICLE TRACKING */}
                    {customerActiveSubTab === 'tracking' && (
                      <div className="space-y-3 bg-slate-950 p-3 rounded-lg border border-slate-800 text-left">
                        <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
                          <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Collection Truck Tracker</span>
                          <span className="text-[8px] text-emerald-400 font-mono animate-pulse">● EN ROUTE</span>
                        </div>

                        <p className="text-[10px] text-slate-400">Assigned crew is sweeping your sector. Track your collection truck on the neighborhood route below:</p>

                        {/* Interactive Simulated Mini-Map */}
                        <div className="h-28 bg-slate-900 border border-slate-850 rounded relative overflow-hidden flex items-center justify-center">
                          {/* Map Streets Visual Grid */}
                          <div className="absolute inset-0 opacity-20">
                            <div className="absolute top-8 inset-x-0 h-4 bg-slate-500"></div>
                            <div className="absolute top-16 inset-x-0 h-4 bg-slate-500"></div>
                            <div className="absolute left-10 inset-y-0 w-4 bg-slate-500"></div>
                            <div className="absolute left-24 inset-y-0 w-4 bg-slate-500 text-slate-400"></div>
                            <div className="absolute left-52 inset-y-0 w-4 bg-slate-500"></div>
                          </div>

                          {/* Client Home Pin */}
                          <div className="absolute top-12 left-12 flex flex-col items-center">
                            <MapPin className="w-3.5 h-3.5 text-rose-500" />
                            <span className="text-[7px] text-rose-400 font-sans px-1 rounded bg-slate-950/80 border border-rose-500/30">My House</span>
                          </div>

                          {/* Moving Truck Pin */}
                          <div 
                            className="absolute top-12 transition-all duration-1000 flex flex-col items-center"
                            style={{ left: `${trackTruckPosition}%` }}
                          >
                            <Truck className="w-4 h-4 text-emerald-400 animate-bounce" />
                            <span className="text-[7px] text-emerald-400 font-sans px-1 rounded bg-slate-950/80 border border-emerald-500/30">Truck B-04</span>
                          </div>

                          {/* Map HUD metrics Overlay */}
                          <div className="absolute bottom-1 right-1 bg-slate-950/90 border border-slate-800 px-1.5 py-0.5 rounded text-[7px] text-slate-400 font-mono flex items-center gap-1">
                            <span>Dist: 340 meters</span> | <span>Speed: 22 km/h</span>
                          </div>
                        </div>

                        {/* Slider to trigger vehicle animation demo */}
                        <div className="space-y-1 text-center">
                          <label className="text-[9px] text-slate-400 block font-mono">Simulate Route Progress: {trackTruckPosition}%</label>
                          <input 
                            type="range" 
                            min="5" 
                            max="90" 
                            value={trackTruckPosition}
                            onChange={e => setTrackTruckPosition(Number(e.target.value))}
                            className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                          />
                        </div>

                        <div className="text-[9px] text-slate-500 leading-snug">
                          Your assigned crew (Driver: Bounmy, Assistant: Noy) is currently sweeping samsenthai road. ETA is approximately 4 minutes.
                        </div>
                      </div>
                    )}

                    {/* SUB-TAB 5: HELP & DEEP WHATSAPP LINK */}
                    {customerActiveSubTab === 'whatsapp' && (
                      <div className="space-y-3 bg-slate-950 p-3 rounded-lg border border-slate-800 text-left">
                        <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest block border-b border-slate-800 pb-1.5">Direct WhatsApp Support</span>
                        
                        <p className="text-[10px] text-slate-400">Need instant support? Open a deep link to chat with our general customer relations coordinator instantly on WhatsApp.</p>

                        <div className="bg-slate-900 border border-slate-850 p-2.5 rounded text-[10px] text-slate-300 font-mono space-y-1">
                          <div className="text-emerald-400 font-bold uppercase text-[9px] tracking-wide mb-1">Generated API Payload Link:</div>
                          <div className="break-all p-1.5 bg-slate-950 rounded text-slate-400 text-[8px] border border-slate-850">
                            https://wa.me/8562055555555?text=Hi%20Smart%20Waste%20ERP%20Support%2C%20I%20am%20registered%20as%20{encodeURIComponent(custRegName || 'Citizen Account')}%20under%20phone%20{encodeURIComponent(custRegPhone || '+85620555555')}%20and%20require%20assistance...
                          </div>
                        </div>

                        {/* Direct WhatsApp Deep Link Trigger */}
                        <a
                          href={`https://wa.me/8562055555555?text=${encodeURIComponent(
                            `Hi Smart Waste ERP Support, I am registered as ${custRegName || 'Citizen Client'} under phone ${custRegPhone || '+85620555555'} and require assistance.`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => {
                            addNotification(`Opened WhatsApp messaging client for ${custRegName || 'Citizen'}!`, 'info');
                          }}
                          className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[10px] py-1.5 rounded uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5" /> Launch WhatsApp Chat
                        </a>

                        <div className="text-[9px] text-slate-500 text-center">
                          *Vientiane Smart Waste hotline office hours: 08:00 - 18:00 (Mon-Sat)
                        </div>
                      </div>
                    )}

                  </div>

                  {/* Shift statistics footer inside customer app */}
                  <div className="border-t border-slate-800 pt-2 flex justify-between items-center text-[10px] text-slate-500 font-mono">
                    <span>Active: {custRegName || 'Guest User'}</span>
                    <span>Region: Sisattanak</span>
                  </div>
                </div>
              )}

              {/* -------------------- APPLICATION CONTENT: SALESMAN APP -------------------- */}
              {activeApp === 'salesman' && (
                <div className="p-3.5 flex-1 flex flex-col justify-between text-sans text-left">
                  
                  {/* Top Bar / Sub Tab Selector */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center bg-slate-950 p-2 rounded-lg border border-slate-800">
                      <span className="text-[10px] text-amber-500 font-bold uppercase tracking-wider flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-400" /> Salesman Portal
                      </span>
                      <span className="text-[9px] text-slate-500 font-mono">v2.4.1</span>
                    </div>

                    {/* Sub Tab Navigation Grid */}
                    <div className="grid grid-cols-5 gap-0.5 text-[8px] bg-slate-950 p-1 rounded border border-slate-800">
                      {[
                        { id: 'register', label: 'Client Reg' },
                        { id: 'collection', label: 'Collect' },
                        { id: 'gps_login', label: 'Locator' },
                        { id: 'absentee', label: 'Absent' },
                        { id: 'vehicles', label: 'Fleet Map' }
                      ].map(subTab => (
                        <button
                          key={subTab.id}
                          type="button"
                          onClick={() => {
                            setSalesActiveSubTab(subTab.id as any);
                            setSalesRegSuccess(false);
                            setSalesAbsenteeSuccess(false);
                          }}
                          className={`py-1 text-center font-bold rounded cursor-pointer transition-all truncate ${
                            salesActiveSubTab === subTab.id 
                              ? 'bg-slate-800 text-amber-400 border-b border-amber-500' 
                              : 'text-slate-400 hover:text-slate-300'
                          }`}
                        >
                          {subTab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1 my-3 overflow-y-auto space-y-3 pr-0.5">
                    
                    {/* SUB-TAB 1: CLIENT REGISTRATION */}
                    {salesActiveSubTab === 'register' && (
                      <div className="space-y-3">
                        {salesRegSuccess ? (
                          <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl text-center space-y-2 animate-fadeIn">
                            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto animate-bounce" />
                            <h4 className="font-bold text-xs text-slate-200">CLIENT ONBOARDED SUCCESS</h4>
                            <p className="text-[10px] text-slate-400">Account verified via SMS OTP & registered in core CRM. Ready for garbage route optimization.</p>
                            <button
                              type="button"
                              onClick={() => {
                                setSalesRegSuccess(false);
                                setSalesRegName('');
                                setSalesRegAddress('');
                                setSalesRegPhone('');
                                setSalesRegOtpSent(false);
                                setSalesRegOtpCode('');
                                setSalesRegOtpInput('');
                                setSalesRegOtpVerified(false);
                              }}
                              className="text-[10px] text-emerald-400 font-semibold underline mt-2"
                            >
                              Onboard Another Client
                            </button>
                          </div>
                        ) : (
                          <form 
                            onSubmit={e => {
                              e.preventDefault();
                              if (!salesRegName || !salesRegPhone) {
                                alert("Please provide at least Name and Phone number.");
                                return;
                              }
                              if (!salesRegOtpVerified) {
                                alert("Please confirm phone number verification with SMS OTP code before submitting.");
                                return;
                              }
                              const id = `CUST-${Math.floor(400 + Math.random() * 599)}`;
                              const computedSum = (Number(salesRegRate) || 0) * (Number(salesRegFrequency) || 1) * (salesRegChargingType === 'Per Bags' ? (Number(salesRegBagCount) || 1) : 1);
                              
                              const newClient: Customer = {
                                id,
                                name: salesRegName,
                                type: salesRegType,
                                address: salesRegAddress || 'Sisattanak District, Vientiane, Laos',
                                lat: 17.961 + (Math.random() - 0.5) * 0.04,
                                lng: 102.610 + (Math.random() - 0.5) * 0.04,
                                phone: salesRegPhone,
                                email: `${salesRegName.toLowerCase().replace(/\s+/g, '')}@bounmy.la`,
                                contractStart: new Date().toISOString().split('T')[0],
                                contractEnd: new Date(Date.now() + 31536000000).toISOString().split('T')[0],
                                contractDetails: `Salesman Onboarded. Unit: ${salesRegChargingType}, Rate: $${salesRegRate}`,
                                servicePackage: 'Standard',
                                monthlyBilling: computedSum,
                                outstandingDebt: computedSum, // Onboard with first billing cycle due!
                                wasteVolume: salesRegChargingType === 'Per Bags' ? 4 : 15,
                                wasteType: salesRegWasteType,
                                satisfactionScore: 5.0,
                                chargingType: salesRegChargingType,
                                serviceFrequency: salesRegFrequency,
                                collectionDays: salesRegDays,
                                bagCount: salesRegBagCount,
                                serviceRate: salesRegRate,
                                serviceSum: computedSum
                              };
                              
                              setCustomers([newClient, ...customers]);
                              setSalesRegSuccess(true);
                              addNotification(`Sales Registration Approved: Registered client ${salesRegName} with verified number. Outstanding billing initialized: $${computedSum}.`, 'success');
                            }}
                            className="space-y-2.5 bg-slate-950 p-2.5 rounded-lg border border-slate-855"
                          >
                            <span className="text-[9px] text-amber-500 font-bold uppercase tracking-wider block">Register Client Contract</span>
                            
                            <div>
                              <label className="text-[8px] text-slate-400 block mb-0.5">Citizen / Enterprise Name</label>
                              <input 
                                required
                                type="text"
                                placeholder="e.g. Lao Telecom Head Office"
                                value={salesRegName}
                                onChange={e => setSalesRegName(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-750 rounded px-2 py-1 text-[11px] text-slate-200 focus:outline-none"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="text-[8px] text-slate-400 block mb-0.5">Street Address</label>
                                <input 
                                  required
                                  type="text"
                                  placeholder="e.g. Phonsinuan, Vientiane"
                                  value={salesRegAddress}
                                  onChange={e => setSalesRegAddress(e.target.value)}
                                  className="w-full bg-slate-900 border border-slate-750 rounded px-2 py-1 text-[11px] text-slate-200 focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="text-[8px] text-slate-400 block mb-0.5">Client Sector</label>
                                <select 
                                  value={salesRegType}
                                  onChange={e => setSalesRegType(e.target.value as any)}
                                  className="w-full bg-slate-900 border border-slate-750 rounded px-1.5 py-1 text-[11px] text-slate-200 focus:outline-none"
                                >
                                  <option value="Residential">Residential</option>
                                  <option value="Commercial">Commercial</option>
                                  <option value="Industrial">Industrial</option>
                                  <option value="Government">Government</option>
                                </select>
                              </div>
                            </div>

                            {/* SMS OTP Mobile Verification */}
                            <div className="bg-slate-900 border border-slate-800 p-2 rounded space-y-1.5">
                              <span className="text-[8px] text-emerald-400 font-bold uppercase block">Phone OTP Verification</span>
                              <div className="flex gap-1.5 items-end">
                                <div className="flex-1">
                                  <label className="text-[7px] text-slate-400 block">Mobile Number</label>
                                  <input 
                                    required
                                    type="text"
                                    disabled={salesRegOtpVerified}
                                    placeholder="+856 20 7..."
                                    value={salesRegPhone}
                                    onChange={e => setSalesRegPhone(e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-750 rounded px-1.5 py-0.5 text-[10px] text-slate-200 focus:outline-none disabled:opacity-50"
                                  />
                                </div>
                                {!salesRegOtpVerified && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (!salesRegPhone) {
                                        alert("Please enter phone number first.");
                                        return;
                                      }
                                      const code = Math.floor(2000 + Math.random() * 7000).toString();
                                      setSalesRegOtpCode(code);
                                      setSalesRegOtpSent(true);
                                      addNotification(`Sales Verification Code [${code}] dispatched to ${salesRegPhone}.`, 'info');
                                    }}
                                    className="bg-amber-600 hover:bg-amber-500 text-slate-950 text-[8.5px] font-bold px-2 py-1 rounded cursor-pointer whitespace-nowrap"
                                  >
                                    {salesRegOtpSent ? 'Resend' : 'Send Code'}
                                  </button>
                                )}
                              </div>

                              {salesRegOtpSent && !salesRegOtpVerified && (
                                <div className="bg-slate-950 p-1 rounded border border-slate-800 flex items-center justify-between gap-1.5 animate-fadeIn">
                                  <div className="flex-1">
                                    <label className="block text-[7px] text-slate-400">Enter Code (OTP: {salesRegOtpCode})</label>
                                    <input 
                                      type="text" 
                                      placeholder="OTP Code"
                                      maxLength={4}
                                      value={salesRegOtpInput}
                                      onChange={e => setSalesRegOtpInput(e.target.value)}
                                      className="w-full bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-[10px] text-slate-200 focus:outline-none"
                                    />
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (salesRegOtpInput === salesRegOtpCode) {
                                        setSalesRegOtpVerified(true);
                                        addNotification(`Mobile registered via salesman verified successfully!`, 'success');
                                      } else {
                                        alert(`Incorrect Code. OTP code is ${salesRegOtpCode}`);
                                      }
                                    }}
                                    className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-[8.5px] font-bold px-2 py-1 rounded cursor-pointer self-end"
                                  >
                                    Verify
                                  </button>
                                </div>
                              )}

                              {salesRegOtpVerified && (
                                <div className="flex items-center gap-1 text-emerald-400 text-[9px] font-semibold mt-1">
                                  <Check className="w-3.5 h-3.5" /> Client Mobile Phone Verified
                                </div>
                              )}
                            </div>

                            {/* Service Details Package */}
                            <div className="bg-slate-900 border border-slate-800 p-2 rounded space-y-1.5">
                              <span className="text-[8px] text-amber-500 font-bold uppercase block">Service Package Config</span>
                              
                              <div className="grid grid-cols-2 gap-1.5">
                                <div>
                                  <label className="text-[7px] text-slate-400 block">Waste Type</label>
                                  <select 
                                    value={salesRegWasteType}
                                    onChange={e => setSalesRegWasteType(e.target.value as any)}
                                    className="w-full bg-slate-950 border border-slate-700 rounded px-1.5 py-0.5 text-[10px] text-slate-200 focus:outline-none"
                                  >
                                    <option value="Municipal">Municipal</option>
                                    <option value="Recyclable">Recyclable</option>
                                    <option value="Hazardous">Hazardous</option>
                                    <option value="Organic">Organic</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="text-[7px] text-slate-400 block">Charging Type</label>
                                  <select 
                                    value={salesRegChargingType}
                                    onChange={e => setSalesRegChargingType(e.target.value as any)}
                                    className="w-full bg-slate-950 border border-slate-700 rounded px-1.5 py-0.5 text-[10px] text-slate-200 focus:outline-none"
                                  >
                                    <option value="Bulk">Bulk Package</option>
                                    <option value="On Call">On Call</option>
                                    <option value="Per Bags">Per Bags</option>
                                    <option value="Per KG">Per KG</option>
                                  </select>
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-1.5">
                                <div>
                                  <label className="text-[7px] text-slate-400 block">Freq (runs/wk)</label>
                                  <input 
                                    type="number"
                                    min={1}
                                    max={7}
                                    value={salesRegFrequency}
                                    onChange={e => setSalesRegFrequency(Math.max(1, Math.min(7, Number(e.target.value))))}
                                    className="w-full bg-slate-950 border border-slate-700 rounded px-1.5 py-0.5 text-[10px] text-slate-200 focus:outline-none"
                                  />
                                </div>
                                <div>
                                  <label className="text-[7px] text-slate-400 block">
                                    {salesRegChargingType === 'Per Bags' ? 'Bag Volume' : 'Est. Volume (Tons)'}
                                  </label>
                                  <input 
                                    type="number"
                                    min={1}
                                    value={salesRegBagCount}
                                    onChange={e => setSalesRegBagCount(Number(e.target.value))}
                                    className="w-full bg-slate-950 border border-slate-700 rounded px-1.5 py-0.5 text-[10px] text-slate-200 focus:outline-none"
                                  />
                                </div>
                              </div>

                              {/* Day Picker */}
                              <div>
                                <label className="text-[7px] text-slate-400 block mb-0.5">Collection Day Option</label>
                                <div className="flex gap-1 flex-wrap">
                                  {['Mon', 'Wed', 'Fri', 'Sat'].map(day => {
                                    const isSel = salesRegDays.includes(day);
                                    return (
                                      <button
                                        key={day}
                                        type="button"
                                        onClick={() => {
                                          const next = isSel ? salesRegDays.filter(d => d !== day) : [...salesRegDays, day];
                                          setSalesRegDays(next);
                                        }}
                                        className={`px-1 rounded text-[8px] font-bold ${
                                          isSel ? 'bg-amber-500 text-slate-950' : 'bg-slate-950 text-slate-400 border border-slate-800'
                                        }`}
                                      >
                                        {day}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* Rates */}
                              <div className="grid grid-cols-2 gap-1.5 pt-1.5 border-t border-slate-800 items-center">
                                <div>
                                  <label className="text-[7px] text-slate-400 block">Unit Rate ($)</label>
                                  <input 
                                    type="number"
                                    value={salesRegRate}
                                    onChange={e => setSalesRegRate(Number(e.target.value))}
                                    className="w-full bg-slate-950 border border-slate-700 rounded px-1.5 py-0.5 text-[10px] font-mono text-emerald-400 focus:outline-none"
                                  />
                                </div>
                                <div className="text-right">
                                  <span className="text-[7px] text-slate-500 block">Est. Sum</span>
                                  <span className="text-[10px] font-mono font-bold text-emerald-400">
                                    ${((Number(salesRegRate) || 0) * (Number(salesRegFrequency) || 1) * (salesRegChargingType === 'Per Bags' ? (Number(salesRegBagCount) || 1) : 1)).toLocaleString()}/mo
                                  </span>
                                </div>
                              </div>
                            </div>

                            <button
                              type="submit"
                              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[10px] py-2 rounded uppercase tracking-wider cursor-pointer"
                            >
                              ✓ Submit Client & Geocode Location
                            </button>
                          </form>
                        )}
                      </div>
                    )}

                    {/* SUB-TAB 2: PAYMENT COLLECTION & PORTABLE PRINTING */}
                    {salesActiveSubTab === 'collection' && (
                      <div className="space-y-3">
                        {/* Selector */}
                        <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 space-y-2">
                          <label className="text-[8px] text-slate-400 uppercase font-extrabold block">Select Customer Accounts</label>
                          <select 
                            value={salesCollectCustId}
                            onChange={e => {
                              setSalesCollectCustId(e.target.value);
                              const sel = customers.find(c => c.id === e.target.value);
                              setSalesPaymentAmount(sel?.outstandingDebt?.toString() || '');
                              setSalesPrintedReceipt(null);
                              setSalesIsPrinting(false);
                              setSalesPrintStep(0);
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded px-1.5 py-1 text-[11px] text-slate-200 focus:outline-none font-bold"
                          >
                            {customers.map(c => {
                              const isUnpaid = (c.outstandingDebt ?? 0) > 0;
                              return (
                                <option key={c.id} value={c.id}>
                                  {isUnpaid ? '🔴' : '🟢'} {c.id} - {c.name.substring(0, 18)} (Debt: ${c.outstandingDebt?.toLocaleString()})
                                </option>
                              );
                            })}
                          </select>
                        </div>

                        {/* Customer location details: RED if unpaid, GREEN if paid */}
                        {(() => {
                          const selCust = customers.find(c => c.id === salesCollectCustId) || customers[0];
                          if (!selCust) return null;
                          const isUnpaid = (selCust.outstandingDebt ?? 0) > 0;
                          return (
                            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 space-y-1.5 text-[10px]">
                              <div className="flex justify-between items-center pb-1 border-b border-slate-900">
                                <span className="font-bold text-slate-300">Financial Locator Status</span>
                                <span className={`text-[8px] uppercase font-bold px-1.5 py-0.5 rounded ${
                                  isUnpaid ? 'bg-rose-500/15 text-rose-400' : 'bg-emerald-500/15 text-emerald-400'
                                }`}>
                                  {isUnpaid ? '🔴 Unpaid Debt' : '🟢 Paid Account'}
                                </span>
                              </div>
                              <div className="text-[9.5px] text-slate-400 space-y-0.5 font-mono text-left">
                                <div>📍 Address: <strong className="text-slate-200">{selCust.address}</strong></div>
                                <div>📐 GPS Coordinates: <strong className={isUnpaid ? 'text-rose-500 font-bold' : 'text-emerald-400 font-bold'}>
                                  [{selCust.lat?.toFixed(4)}, {selCust.lng?.toFixed(4)}]
                                </strong></div>
                                <div>💰 Outstanding Debt: <strong className={isUnpaid ? 'text-amber-400' : 'text-emerald-400'}>${selCust.outstandingDebt?.toLocaleString() ?? 0} USD</strong></div>
                              </div>
                            </div>
                          );
                        })()}

                        {/* Payment Actions */}
                        {(() => {
                          const selCust = customers.find(c => c.id === salesCollectCustId) || customers[0];
                          if (!selCust) return null;
                          const debt = selCust.outstandingDebt ?? 0;
                          return (
                            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 space-y-2">
                              <span className="text-[9px] text-amber-500 font-bold uppercase block font-sans">Receive Payment On-Site</span>
                              
                              <div className="flex gap-2">
                                <div className="flex-1">
                                  <label className="text-[7.5px] text-slate-400 block">Collect Amount ($)</label>
                                  <input 
                                    type="number"
                                    placeholder="Enter dollars..."
                                    value={salesPaymentAmount}
                                    onChange={e => setSalesPaymentAmount(e.target.value)}
                                    className="w-full bg-slate-900 border border-slate-750 rounded px-2 py-1 text-[11px] font-mono text-emerald-400 focus:outline-none"
                                  />
                                </div>
                                <button
                                  type="button"
                                  disabled={debt <= 0 || !salesPaymentAmount}
                                  onClick={() => {
                                    const amountToPay = Number(salesPaymentAmount);
                                    if (isNaN(amountToPay) || amountToPay <= 0) {
                                      alert("Please enter a valid payment amount.");
                                      return;
                                    }
                                    if (amountToPay > debt) {
                                      alert(`Cannot collect more than the outstanding debt of $${debt}`);
                                      return;
                                    }

                                    // Deduct debt
                                    const updated = customers.map(c => {
                                      if (c.id === selCust.id) {
                                        return { ...c, outstandingDebt: debt - amountToPay };
                                      }
                                      return c;
                                    });
                                    setCustomers(updated);

                                    // Add revenue ledger entry
                                    const txId = `TX-${Math.floor(6000 + Math.random() * 3999)}`;
                                    const ledgerEntry: Transaction = {
                                      id: txId,
                                      date: new Date().toISOString().split('T')[0],
                                      type: 'Revenue',
                                      category: 'Cash Collection (Salesman Mobile)',
                                      account: 'Accounts Receivable',
                                      description: `On-site field collection payment of $${amountToPay} from customer ${selCust.name}`,
                                      amount: amountToPay,
                                      department: 'Collection'
                                    };
                                    setTransactions([ledgerEntry, ...transactions]);

                                    setSalesPrintedReceipt({
                                      id: txId,
                                      customerName: selCust.name,
                                      customerId: selCust.id,
                                      amount: amountToPay,
                                      date: new Date().toISOString().split('T')[0]
                                    });

                                    setSalesPaymentAmount('');
                                    setSalesPrintStep(1); // Ready to connect/print!
                                    addNotification(`On-Site Payment Recorded: Salesman collected $${amountToPay.toLocaleString()} from ${selCust.name}. Transaction logged in ERP General Ledger.`, 'success');
                                  }}
                                  className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-slate-950 font-extrabold text-[10px] px-3.5 py-1 rounded transition-colors self-end h-8 cursor-pointer"
                                >
                                  💳 Settle Amount
                                </button>
                              </div>
                            </div>
                          );
                        })()}

                        {/* Thermal Portable Printer Simulator Panel */}
                        {salesPrintStep > 0 && salesPrintedReceipt && (
                          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 space-y-2 text-[10px] animate-fadeIn">
                            <div className="flex justify-between items-center">
                              <span className="text-[8px] text-slate-400 font-bold uppercase flex items-center gap-1">
                                <Printer className="w-3.5 h-3.5 text-sky-400" /> Bluetooth Printer Simulator
                              </span>
                              <span className="text-[8.5px] text-emerald-400 font-mono font-bold flex items-center gap-1 animate-pulse">
                                <Wifi className="w-3 h-3" /> BT-80X READY
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setSalesIsPrinting(true);
                                setSalesPrintStep(2);
                                setTimeout(() => {
                                  setSalesPrintStep(3);
                                  setSalesIsPrinting(false);
                                  addNotification(`Bluetooth Ticket Printed: Portable thermal bill issued to client.`, 'success');
                                }, 1800);
                              }}
                              className="w-full bg-sky-600 hover:bg-sky-500 text-slate-950 font-bold py-1 rounded text-[9px] uppercase tracking-wider cursor-pointer"
                            >
                              🖨️ Print Portable Bill
                            </button>

                            {/* Printing animation & receipt paper roll */}
                            {salesPrintStep >= 2 && (
                              <div className="relative mt-2 bg-slate-900 border border-slate-800 p-2 rounded overflow-hidden">
                                {salesIsPrinting ? (
                                  <div className="flex items-center justify-center gap-2 p-3 text-slate-400 text-[10px] font-mono animate-pulse">
                                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-sky-400" /> Connecting & Printing thermal ticket...
                                  </div>
                                ) : (
                                  <div className="bg-white text-slate-950 p-4 font-mono text-[8.5px] rounded border-2 border-slate-200 shadow-lg text-center space-y-1 relative animate-slideDown leading-normal mx-4">
                                    {/* Paper tear top effect */}
                                    <div className="absolute -top-1.5 inset-x-0 h-1.5 bg-repeat-x" style={{ backgroundImage: "linear-gradient(45deg, transparent 33.33%, #0f172a 33.33%, #0f172a 66.66%, transparent 66.66%), linear-gradient(-45deg, transparent 33.33%, #0f172a 33.33%, #0f172a 66.66%, transparent 66.66%)", backgroundSize: "6px 12px" }}></div>
                                    
                                    <div className="font-extrabold text-[10px] uppercase text-emerald-600">★ BOUNMY SYSTEM PORTABLE BILL ★</div>
                                    <div className="text-[7.5px] text-slate-500 border-b border-dashed border-slate-300 pb-1">Vientiane Waste Logistics, LAOS</div>
                                    
                                    <div className="text-left space-y-0.5 pt-1.5 text-slate-700">
                                      <div>DATE: {salesPrintedReceipt.date}</div>
                                      <div>TICKET ID: {salesPrintedReceipt.id}</div>
                                      <div>CLIENT ID: {salesPrintedReceipt.customerId}</div>
                                      <div className="truncate">NAME: {salesPrintedReceipt.customerName}</div>
                                      <div className="border-t border-dashed border-slate-300 my-1"></div>
                                      <div className="font-bold text-[10.5px] text-slate-950 flex justify-between">
                                        <span>TOTAL COLLECTED:</span>
                                        <span>${salesPrintedReceipt.amount.toLocaleString()} USD</span>
                                      </div>
                                    </div>
                                    
                                    <div className="pt-2 flex flex-col items-center">
                                      <QrCode className="w-12 h-12 text-slate-900" />
                                      <span className="text-[7px] text-slate-400 uppercase tracking-widest mt-1">Verified Bluetooth Signature</span>
                                    </div>

                                    <div className="text-[7px] text-slate-400 font-bold italic pt-1.5 uppercase">Thank you for keeping Laos clean!</div>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* SUB-TAB 3: JOB LOGIN LOCATOR */}
                    {salesActiveSubTab === 'gps_login' && (
                      <div className="space-y-3">
                        <form 
                          onSubmit={e => {
                            e.preventDefault();
                            const sel = customers.find(c => c.id === salesLoginCustId) || customers[0];
                            const lat = sel ? (sel.lat + (Math.random() - 0.5) * 0.002) : 17.965;
                            const lng = sel ? (sel.lng + (Math.random() - 0.5) * 0.002) : 102.612;
                            const timeStr = new Date().toLocaleTimeString();
                            
                            setSalesLoginLog([{
                              customerName: sel?.name || 'Unknown',
                              notes: salesLoginNotes || 'Customer relations follow-up',
                              lat,
                              lng,
                              time: timeStr
                            }, ...salesLoginLog]);

                            setSalesLoginNotes('');
                            addNotification(`Job GPS Check-In: Salesperson coordinates [${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E] logged at ${sel?.name}.`, 'info');
                          }}
                          className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 space-y-2"
                        >
                          <span className="text-[9px] text-amber-500 font-bold uppercase tracking-wider block">Job Site Login Locator</span>
                          
                          <div className="space-y-1">
                            <label className="text-[8px] text-slate-400 block">Select Client Site</label>
                            <select 
                              value={salesLoginCustId}
                              onChange={e => setSalesLoginCustId(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-750 rounded px-1.5 py-1 text-[11px] text-slate-200 focus:outline-none"
                            >
                              {customers.map(c => (
                                <option key={c.id} value={c.id}>{c.id} - {c.name.substring(0, 22)}...</option>
                              ))}
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label className="text-[8px] text-slate-400 block">Activity / Client Notes</label>
                            <textarea 
                              required
                              rows={2}
                              placeholder="e.g. In-person follow-up for billing settlement..."
                              value={salesLoginNotes}
                              onChange={e => setSalesLoginNotes(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-750 rounded px-2 py-1 text-[10px] text-slate-200 placeholder-slate-600 focus:outline-none"
                            />
                          </div>

                          <button
                            type="submit"
                            className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[9px] py-1.5 rounded uppercase tracking-wider cursor-pointer"
                          >
                            🗺️ Log GPS Job coordinates
                          </button>
                        </form>

                        {/* Recent coordinates login log */}
                        <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 space-y-2">
                          <span className="text-[8px] text-slate-400 font-bold uppercase block">Site Location GPS Log</span>
                          {salesLoginLog.length === 0 ? (
                            <p className="text-[9px] text-slate-500 text-center py-2 italic">No check-in logins logged in current shift.</p>
                          ) : (
                            <div className="space-y-1.5 max-h-32 overflow-y-auto">
                              {salesLoginLog.map((log, i) => (
                                <div key={i} className="bg-slate-900 p-1.5 rounded text-[8.5px] border border-slate-800 space-y-0.5">
                                  <div className="flex justify-between text-slate-300 font-bold">
                                    <span className="truncate">{log.customerName}</span>
                                    <span className="text-slate-500">{log.time}</span>
                                  </div>
                                  <div className="text-slate-400 italic">Notes: {log.notes}</div>
                                  <div className="text-amber-500 font-mono text-[7.5px]">GPS coordinates: [{log.lat.toFixed(4)}, {log.lng.toFixed(4)}]</div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* SUB-TAB 4: ABSENTEE REPORT */}
                    {salesActiveSubTab === 'absentee' && (
                      <div className="space-y-3">
                        {salesAbsenteeSuccess ? (
                          <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl text-center space-y-2 animate-fadeIn">
                            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto animate-bounce" />
                            <h4 className="font-bold text-xs text-slate-200">ABSENTEE REPORT FILED</h4>
                            <p className="text-[10px] text-slate-400">Report transmitted to HR department. Operational dispatch schedules will be adjusted accordingly.</p>
                            <button
                              type="button"
                              onClick={() => setSalesAbsenteeSuccess(false)}
                              className="text-[9.5px] text-emerald-400 underline"
                            >
                              File Another Report
                            </button>
                          </div>
                        ) : (
                          <form 
                            onSubmit={e => {
                              e.preventDefault();
                              const selectedEmployee = employees.find(emp => emp.id === salesAbsenteeEmployeeId) || employees[0];
                              
                              // Update employee status to 'On Leave' or log leave
                              setEmployees(employees.map(emp => {
                                if (emp.id === salesAbsenteeEmployeeId) {
                                  return { ...emp, status: 'On Leave', leaveDaysTaken: emp.leaveDaysTaken + 1 };
                                }
                                return emp;
                              }));

                              setSalesAbsenteeSuccess(true);
                              setSalesAbsenteeExplanation('');
                              addNotification(`HR Absentee logged: ${selectedEmployee?.name || 'Staff'} filed for ${salesAbsenteeReasonType} on ${salesAbsenteeDate}.`, 'warning');
                            }}
                            className="bg-slate-950 p-2.5 rounded-lg border border-slate-855 space-y-2"
                          >
                            <span className="text-[9px] text-amber-500 font-bold uppercase tracking-wider block font-sans">Submit Frontline Absentee Report</span>
                            
                            <div className="space-y-1">
                              <label className="text-[8px] text-slate-400 block">Select Employee</label>
                              <select 
                                value={salesAbsenteeEmployeeId}
                                onChange={e => setSalesAbsenteeEmployeeId(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-750 rounded px-1.5 py-1 text-[11px] text-slate-200 focus:outline-none"
                              >
                                {employees.map(emp => (
                                  <option key={emp.id} value={emp.id}>{emp.id} - {emp.name} ({emp.position})</option>
                                ))}
                              </select>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="text-[8px] text-slate-400 block mb-0.5">Absent Date</label>
                                <input 
                                  type="date"
                                  value={salesAbsenteeDate}
                                  onChange={e => setSalesAbsenteeDate(e.target.value)}
                                  className="w-full bg-slate-900 border border-slate-750 rounded px-1.5 py-1 text-[10px] text-slate-200 focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="text-[8px] text-slate-400 block mb-0.5">Leave Category</label>
                                <select 
                                  value={salesAbsenteeReasonType}
                                  onChange={e => setSalesAbsenteeReasonType(e.target.value as any)}
                                  className="w-full bg-slate-900 border border-slate-750 rounded px-1.5 py-1 text-[10px] text-slate-200 focus:outline-none"
                                >
                                  <option value="Sick">Sickness (Medical)</option>
                                  <option value="Personal">Personal Business</option>
                                  <option value="Annual Leave">Annual Leave</option>
                                  <option value="Urgent">Urgent / Emergency</option>
                                </select>
                              </div>
                            </div>

                            <div className="space-y-1">
                              <label className="text-[8px] text-slate-400 block">Reason Detail</label>
                              <textarea 
                                required
                                rows={2}
                                placeholder="e.g. Dental appointment or fever, medical slip uploaded..."
                                value={salesAbsenteeExplanation}
                                onChange={e => setSalesAbsenteeExplanation(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-750 rounded px-2 py-1 text-[10px] text-slate-200 placeholder-slate-600 focus:outline-none"
                              />
                            </div>

                            <button
                              type="submit"
                              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[9px] py-1.5 rounded uppercase tracking-wider cursor-pointer"
                            >
                              📝 Transmit Absence Ticket to HR
                            </button>
                          </form>
                        )}
                      </div>
                    )}

                    {/* SUB-TAB 5: VEHICLE LOCATOR MAP (MANAGER ROLE REQUIRED) */}
                    {salesActiveSubTab === 'vehicles' && (
                      <div className="space-y-3">
                        {(() => {
                          const isAuthorized = role === 'Super Admin' || role === 'CEO' || role === 'General Manager' || role === 'Sales Manager' || role === 'Fleet Manager' || role === 'HR Manager' || salesVehicleOverride;
                          
                          if (!isAuthorized) {
                            return (
                              <div className="bg-slate-950 p-4 rounded-xl border border-rose-500/30 text-center space-y-2 animate-fadeIn text-left">
                                <ShieldAlert className="w-10 h-10 text-rose-500 mx-auto animate-pulse" />
                                <h4 className="font-extrabold text-[11px] text-rose-400 uppercase text-center">🛡️ ACCESS DENIED</h4>
                                <p className="text-[9.5px] text-slate-400 leading-normal text-center">
                                  Fleet telemetry maps and real-time heavy waste truck GPS tracking are restricted to manager, CEO, and admin roles.
                                </p>
                                <div className="p-1.5 bg-slate-900 rounded border border-slate-800 text-[8px] font-mono text-slate-400">
                                  Current Role: <span className="text-amber-400">{role}</span>
                                </div>
                                <div className="pt-2 flex flex-col gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSalesVehicleOverride(true);
                                      addNotification("Bypassed role block via developer simulation mode.", "success");
                                    }}
                                    className="w-full bg-rose-600 hover:bg-rose-500 text-slate-950 font-bold text-[9px] py-1 rounded transition-colors uppercase tracking-wider"
                                  >
                                    🔓 Simulate Manager Override
                                  </button>
                                  <span className="text-[7.5px] text-slate-500 text-center">
                                    *Alternatively, select Super Admin / Manager role in the top header.
                                  </span>
                                </div>
                              </div>
                            );
                          }

                          return (
                            <div className="space-y-3 animate-fadeIn text-left">
                              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 space-y-1.5">
                                <div className="flex justify-between items-center pb-1 border-b border-slate-900">
                                  <span className="text-[9px] text-amber-500 font-bold uppercase flex items-center gap-1">
                                    <Truck className="w-3.5 h-3.5 text-amber-500" /> Authorized Vehicle Locator Map
                                  </span>
                                  <span className="text-[8px] bg-emerald-500/20 text-emerald-400 font-mono font-bold px-1 rounded">
                                    MANAGER OK
                                  </span>
                                </div>

                                {/* Vehicles Coordinates list */}
                                <div className="space-y-1 max-h-36 overflow-y-auto">
                                  {vehicles.map(v => (
                                    <div key={v.id} className="bg-slate-900 p-1.5 rounded text-[8.5px] border border-slate-800 space-y-1">
                                      <div className="flex justify-between items-center font-bold text-slate-300">
                                        <span>🚛 {v.id} ({v.plateNumber})</span>
                                        <span className={`px-1 rounded text-[7.5px] uppercase ${
                                          v.status === 'Available' ? 'bg-emerald-500/10 text-emerald-400' :
                                          v.status === 'On Route' ? 'bg-blue-500/10 text-blue-400' : 'bg-amber-500/10 text-amber-400'
                                        }`}>{v.status}</span>
                                      </div>
                                      <div className="grid grid-cols-2 text-[7.5px] text-slate-400">
                                        <div>Driver: <span className="text-slate-200">{v.driverAssignment || 'Unassigned'}</span></div>
                                        <div className="text-right">Fuel: <span className="font-mono text-slate-200">{v.fuelLevel}%</span></div>
                                      </div>
                                      <div className="text-amber-500 font-mono text-[7.5px] border-t border-slate-800/50 pt-0.5">
                                        GPS Position: [17.965 + (Math.random()-0.5)*0.01, 102.612]
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Interactive simulated radar map with vehicle indicators */}
                              <div className="relative h-28 bg-slate-950 rounded-lg border border-slate-850 overflow-hidden flex items-center justify-center">
                                <div className="absolute inset-0 opacity-15" style={{ backgroundImage: "radial-gradient(circle, #3b82f6 1px, transparent 1px)", backgroundSize: "16px 16px" }}></div>
                                <div className="absolute w-24 h-24 rounded-full border border-sky-500/20 animate-ping"></div>
                                <div className="absolute w-12 h-12 rounded-full border border-sky-500/30"></div>
                                
                                {/* Simulated vehicle pins */}
                                <div className="absolute top-6 left-12 flex flex-col items-center">
                                  <Truck className="w-3.5 h-3.5 text-emerald-400" />
                                  <span className="text-[7px] text-emerald-400 bg-slate-900 border border-emerald-500/30 px-0.5 rounded font-mono">TRUCK-01</span>
                                </div>
                                <div className="absolute top-16 right-16 flex flex-col items-center">
                                  <Truck className="w-3.5 h-3.5 text-sky-400" />
                                  <span className="text-[7px] text-sky-400 bg-slate-900 border border-sky-500/30 px-0.5 rounded font-mono">TRUCK-02</span>
                                </div>
                                
                                <div className="absolute bottom-1 right-1 text-[7px] text-slate-500 font-mono uppercase bg-slate-900/80 px-1 border border-slate-800 rounded">
                                  Laos Fleet GPS Uplink: ACTIVE
                                </div>
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    )}

                  </div>

                  {/* Operational status footer inside salesman app */}
                  <div className="border-t border-slate-800 pt-2 flex justify-between items-center text-[9.5px] text-slate-500 font-mono">
                    <span>Sales Rep: Santi Douangdara</span>
                    <span>Territory: Pref. Vientiane</span>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
