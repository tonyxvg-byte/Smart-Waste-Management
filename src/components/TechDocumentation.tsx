/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileText, Database, ShieldAlert, Award, Clock, Server, Layers, Copy, Check, Search, CloudLightning, DollarSign
} from 'lucide-react';
import { documentationContent } from '../mockData';

export const TechDocumentation: React.FC = () => {
  const [activeDocTab, setActiveDocTab] = useState<'architecture' | 'erd' | 'ddl' | 'api' | 'cyber' | 'dr' | 'roadmap' | 'cost'>('architecture');
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // SQL DDL Tables definition
  const ddlCode = `
-- SMART WASTE ERP SYSTEM - POSTGRESQL DDL SCHEMAS
-- REQUIRED EXTENSIONS: PostGIS for spatial GPS coordinates

CREATE EXTENSION IF NOT EXISTS postgis;

-- 1. CUSTOMERS TABLE
CREATE TABLE IF NOT EXISTS customers (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(100) NOT NULL CHECK (type IN ('Residential', 'Commercial', 'Industrial', 'Government')),
    address TEXT NOT NULL,
    gps_coords GEOMETRY(Point, 4326), -- Geospatial GPS point
    phone VARCHAR(50),
    email VARCHAR(150),
    contract_details TEXT,
    contract_start DATE,
    contract_end DATE,
    service_package VARCHAR(50) DEFAULT 'Standard',
    monthly_billing NUMERIC(12,2) DEFAULT 0.00,
    waste_volume NUMERIC(10,2) DEFAULT 0.00,
    waste_type VARCHAR(100) NOT NULL
);

-- 2. EMPLOYEES TABLE
CREATE TABLE IF NOT EXISTS employees (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    position VARCHAR(150) NOT NULL,
    department VARCHAR(100) NOT NULL,
    salary NUMERIC(12,2) DEFAULT 0.00,
    attendance_rate NUMERIC(5,2) DEFAULT 100.00,
    safety_training BOOLEAN DEFAULT FALSE,
    certifications TEXT[],
    license_expiry DATE,
    status VARCHAR(50) DEFAULT 'Active'
);

-- 3. VEHICLES TABLE
CREATE TABLE IF NOT EXISTS vehicles (
    id VARCHAR(50) PRIMARY KEY,
    plate_number VARCHAR(50) UNIQUE NOT NULL,
    type VARCHAR(100) NOT NULL,
    fuel_type VARCHAR(50) NOT NULL,
    capacity NUMERIC(8,2) NOT NULL, -- Metric tons
    driver_id VARCHAR(50) REFERENCES employees(id),
    fuel_level INTEGER DEFAULT 100,
    status VARCHAR(50) DEFAULT 'Available',
    total_km NUMERIC(12,1) DEFAULT 0.0,
    next_maintenance DATE
);

-- 4. DISPATCH JOBS TABLE
CREATE TABLE IF NOT EXISTS jobs (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    type VARCHAR(100) NOT NULL,
    status VARCHAR(50) DEFAULT 'Created',
    customer_id VARCHAR(50) REFERENCES customers(id),
    assigned_team VARCHAR(255),
    priority VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP,
    checkin_gps GEOMETRY(Point, 4326),
    signature_name VARCHAR(150),
    notes TEXT
);

-- 5. WEIGHBRIDGE RECORDS TABLE
CREATE TABLE IF NOT EXISTS landfill_logs (
    id VARCHAR(50) PRIMARY KEY,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    truck_id VARCHAR(50) REFERENCES vehicles(id),
    driver_name VARCHAR(255),
    waste_type VARCHAR(100) NOT NULL,
    weight_in NUMERIC(10,2) NOT NULL,
    weight_out NUMERIC(10,2) NOT NULL,
    net_weight NUMERIC(10,2) GENERATED ALWAYS AS (weight_in - weight_out) STORED,
    cell_location VARCHAR(100) NOT NULL,
    leachate_ph NUMERIC(4,2),
    methane_ppm INTEGER
);

-- 6. GENERAL LEDGER TRANSACTIONS
CREATE TABLE IF NOT EXISTS finance_transactions (
    id VARCHAR(50) PRIMARY KEY,
    date DATE DEFAULT CURRENT_DATE,
    type VARCHAR(50) NOT NULL CHECK (type IN ('Revenue', 'Expense')),
    category VARCHAR(150) NOT NULL,
    account VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    amount NUMERIC(15,2) NOT NULL,
    department VARCHAR(100) NOT NULL
);
  `;

  return (
    <div className="bg-slate-800 border border-slate-700 rounded p-6">
      
      {/* Tab select bar */}
      <div className="flex flex-wrap gap-2 border-b border-slate-700 pb-4 mb-6">
        {[
          { id: 'architecture', label: 'System Integration map', icon: <Server className="w-4 h-4" /> },
          { id: 'erd', label: 'Database ERD', icon: <Database className="w-4 h-4" /> },
          { id: 'ddl', label: 'PostgreSQL & PostGIS Schemas', icon: <Database className="w-4 h-4" /> },
          { id: 'api', label: 'REST API Structures', icon: <FileText className="w-4 h-4" /> },
          { id: 'cyber', label: 'Cybersecurity controls', icon: <ShieldAlert className="w-4 h-4" /> },
          { id: 'dr', label: 'Disaster Recovery Plan', icon: <CloudLightning className="w-4 h-4" /> },
          { id: 'roadmap', label: 'Implementation roadmap', icon: <Clock className="w-4 h-4" /> },
          { id: 'cost', label: 'Pricing estimates', icon: <DollarSign className="w-4 h-4" /> }
        ].map(doc => (
          <button
            key={doc.id}
            onClick={() => setActiveDocTab(doc.id as any)}
            className={`px-3.5 py-2 rounded text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer border ${
              activeDocTab === doc.id
                ? 'bg-emerald-500/10 border-emerald-500 text-slate-100 font-bold shadow-sm'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600'
            }`}
          >
            {doc.icon}
            {doc.label}
          </button>
        ))}
      </div>

      {/* Content pane */}
      <div className="bg-slate-900 rounded p-5 border border-slate-700">
        
        {/* Architecture */}
        {activeDocTab === 'architecture' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-slate-700 pb-2">
              <span className="text-sm font-semibold text-slate-200 uppercase tracking-wide">System Integration Model (NestJS / React / AWS Architecture)</span>
              <button 
                onClick={() => handleCopy(documentationContent.architecture)}
                className="text-xs bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-300 font-semibold px-2.5 py-1 rounded flex items-center gap-1 transition-colors cursor-pointer uppercase tracking-wider"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                Copy System Map
              </button>
            </div>
            <pre className="font-mono text-xs text-slate-300 overflow-x-auto whitespace-pre leading-relaxed bg-slate-950 p-4 rounded border border-slate-700">
              {documentationContent.architecture}
            </pre>
          </div>
        )}

        {/* ERD */}
        {activeDocTab === 'erd' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-slate-700 pb-2">
              <span className="text-sm font-semibold text-slate-200 uppercase tracking-wide">Enterprise Database Entity Relationship Diagram (ERD)</span>
              <button 
                onClick={() => handleCopy(documentationContent.erd)}
                className="text-xs bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-300 font-semibold px-2.5 py-1 rounded flex items-center gap-1 transition-colors cursor-pointer uppercase tracking-wider"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                Copy ERD Mapping
              </button>
            </div>
            <pre className="font-mono text-xs text-slate-300 overflow-x-auto whitespace-pre leading-relaxed bg-slate-950 p-4 rounded border border-slate-700">
              {documentationContent.erd}
            </pre>
          </div>
        )}

        {/* DDL PostgreSQL Schemas */}
        {activeDocTab === 'ddl' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-slate-700 pb-2">
              <span className="text-sm font-semibold text-slate-200 uppercase tracking-wide">PostgreSQL / PostGIS DDL Table Declarations</span>
              <button 
                onClick={() => handleCopy(ddlCode)}
                className="text-xs bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-300 font-semibold px-2.5 py-1 rounded flex items-center gap-1 transition-colors cursor-pointer uppercase tracking-wider"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                Copy SQL DDL Code
              </button>
            </div>
            <pre className="font-mono text-[11px] text-emerald-400 overflow-x-auto whitespace-pre leading-relaxed bg-slate-950 p-4 rounded border border-slate-700 max-h-[380px] overflow-y-auto">
              {ddlCode}
            </pre>
          </div>
        )}

        {/* API structure */}
        {activeDocTab === 'api' && (
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-200 border-b border-slate-700 pb-2 uppercase tracking-wide">Core API Endpoint Schema</h3>
            <div className="space-y-3">
              {documentationContent.api.map((api, idx) => (
                <div key={idx} className="bg-slate-900 p-3 rounded border border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-2 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                      api.method === 'GET' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' :
                      api.method === 'POST' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                      'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`}>
                      {api.method}
                    </span>
                    <span className="font-bold text-slate-200">{api.path}</span>
                  </div>
                  <span className="text-slate-400 font-sans text-[11px] md:max-w-md">{api.desc}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cybersecurity framework */}
        {activeDocTab === 'cyber' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-slate-700 pb-2">
              <span className="text-sm font-semibold text-slate-200 uppercase tracking-wide">ISO 27001 Cybersecurity Framework Implementation Manual</span>
            </div>
            <pre className="font-mono text-xs text-slate-300 overflow-x-auto whitespace-pre-wrap leading-relaxed bg-slate-950 p-4 rounded border border-slate-700">
              {documentationContent.cybersecurity}
            </pre>
          </div>
        )}

        {/* Disaster Recovery plan */}
        {activeDocTab === 'dr' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-slate-700 pb-2">
              <span className="text-sm font-semibold text-slate-200 uppercase tracking-wide">ERP Business Continuity & Disaster Recovery Strategy</span>
            </div>
            <pre className="font-mono text-xs text-slate-300 overflow-x-auto whitespace-pre-wrap leading-relaxed bg-slate-950 p-4 rounded border border-slate-700">
              {documentationContent.disasterRecovery}
            </pre>
          </div>
        )}

        {/* Implementation roadmap */}
        {activeDocTab === 'roadmap' && (
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-200 border-b border-slate-700 pb-2 uppercase tracking-wide">3-Year Development Roadmap & Milestones</h3>
            <div className="space-y-4">
              {documentationContent.roadmap.map((phase, idx) => (
                <div key={idx} className="bg-slate-955 border border-slate-700 rounded p-4 space-y-2">
                  <h4 className="font-bold text-slate-200 text-xs flex items-center gap-1.5 text-emerald-400 uppercase tracking-wider">
                    <Clock className="w-3.5 h-3.5" /> {phase.phase}
                  </h4>
                  <ul className="list-disc pl-5 text-xs text-slate-400 space-y-1">
                    {phase.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cost estimate */}
        {activeDocTab === 'cost' && (
          <div className="space-y-6">
            
            {/* AWS Compute and Licensing Costs */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Annual Cloud Licensing & Operations Subscriptions</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300 font-mono border-collapse border border-slate-700">
                  <thead className="bg-slate-900 text-slate-400 font-sans uppercase text-[10px] tracking-wider border-b border-slate-700">
                    <tr>
                      <th className="p-3">Compute Stack Component</th>
                      <th className="p-3">Monthly Cost</th>
                      <th className="p-3 text-right">Annual Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    {documentationContent.costEstimate.licensing.map((lic, i) => (
                      <tr key={i} className="hover:bg-slate-900/30">
                        <td className="p-3 text-slate-200 font-sans font-medium">{lic.item}</td>
                        <td className="p-3 text-emerald-400">${lic.monthlyCost}/mo</td>
                        <td className="p-3 text-right text-emerald-400 font-bold">${lic.annualCost.toLocaleString()}</td>
                      </tr>
                    ))}
                    <tr className="bg-slate-900/60 font-sans font-bold text-slate-100 text-xs border-t border-slate-700">
                      <td className="p-3 font-semibold uppercase tracking-wider">Licensed Infrastructure Total</td>
                      <td className="p-3"></td>
                      <td className="p-3 text-right text-emerald-400 font-bold">
                        ${documentationContent.costEstimate.licensing.reduce((sum, item) => sum + item.annualCost, 0).toLocaleString()} / year
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Implementation Professional Fees */}
            <div className="space-y-3 pt-4 border-t border-slate-700">
              <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Software Architect & Integration Consultant Professional Fees</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300 font-mono border-collapse border border-slate-700">
                  <thead className="bg-slate-900 text-slate-400 font-sans uppercase text-[10px] tracking-wider border-b border-slate-700">
                    <tr>
                      <th className="p-3">Scope / Segment</th>
                      <th className="p-3">Hourly Rate</th>
                      <th className="p-3">Dedicated Hours</th>
                      <th className="p-3 text-right">Scope Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    {documentationContent.costEstimate.implementation.map((imp, i) => (
                      <tr key={i} className="hover:bg-slate-900/30">
                        <td className="p-3 text-slate-200 font-sans font-medium">{imp.service}</td>
                        <td className="p-3 text-slate-400">{imp.rate}</td>
                        <td className="p-3 text-slate-400">{imp.hours} Hours</td>
                        <td className="p-3 text-right text-emerald-400 font-bold">${imp.total.toLocaleString()}</td>
                      </tr>
                    ))}
                    <tr className="bg-slate-900/60 font-sans font-bold text-slate-100 text-xs border-t border-slate-700">
                      <td className="p-3 font-semibold uppercase tracking-wider">Implementation Cap Total (CAPEX)</td>
                      <td className="p-3"></td>
                      <td className="p-3"></td>
                      <td className="p-3 text-right text-emerald-400 font-bold">
                        ${documentationContent.costEstimate.implementation.reduce((sum, item) => sum + item.total, 0).toLocaleString()} CAPEX
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
