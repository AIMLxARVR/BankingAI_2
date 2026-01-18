
import React from 'react';

export const ArchitectureDiagram: React.FC = () => {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-8 my-8 shadow-sm">
      <div className="w-full h-[400px] relative overflow-hidden flex flex-col items-center">
        {/* Layer 4: Channels */}
        <div className="w-full flex justify-around mb-8">
          <div className="bg-blue-50 border border-blue-200 px-4 py-2 rounded text-xs font-semibold text-blue-800">Mobile App</div>
          <div className="bg-blue-50 border border-blue-200 px-4 py-2 rounded text-xs font-semibold text-blue-800">Internet Banking</div>
          <div className="bg-blue-50 border border-blue-200 px-4 py-2 rounded text-xs font-semibold text-blue-800">API Gateway</div>
          <div className="bg-blue-50 border border-blue-200 px-4 py-2 rounded text-xs font-semibold text-blue-800">Agent Banking</div>
        </div>

        <div className="w-px h-6 bg-slate-300"></div>

        {/* Layer 3: Services */}
        <div className="w-4/5 border-2 border-dashed border-slate-300 rounded-xl p-6 mb-8 text-center bg-slate-50">
          <p className="text-xs text-slate-400 mb-4 font-bold uppercase tracking-wider">Business Logic & Orchestration Layer</p>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 p-3 rounded text-xs shadow-sm">Payment Orchestration</div>
            <div className="bg-white border border-slate-200 p-3 rounded text-xs shadow-sm">Loan Origination System</div>
            <div className="bg-white border border-slate-200 p-3 rounded text-xs shadow-sm">KYC & Screening Engine</div>
          </div>
        </div>

        <div className="w-px h-6 bg-slate-300"></div>

        {/* Layer 2: Intelligence */}
        <div className="w-full bg-slate-800 p-4 rounded-lg flex justify-around items-center text-white mb-8">
           <div className="text-xs font-bold uppercase flex items-center gap-2">
             <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
             AI/ML Governance Hub (XAI)
           </div>
           <div className="bg-slate-700 px-3 py-1 rounded text-[10px]">Onshore Data Lakehouse</div>
           <div className="bg-slate-700 px-3 py-1 rounded text-[10px]">Audit Logs (BFIU-Ready)</div>
        </div>

        <div className="w-px h-6 bg-slate-300"></div>

        {/* Layer 1: Core */}
        <div className="w-full flex justify-center gap-12">
          <div className="flex flex-col items-center">
            <div className="bg-slate-100 border-2 border-slate-400 p-4 rounded text-xs font-bold w-40 text-center">PBL: Core Banking System</div>
            <div className="text-[10px] text-slate-500 mt-1">RTGS/BEFTN Enabled</div>
          </div>
          <div className="flex flex-col items-center">
             <div className="bg-slate-100 border-2 border-slate-400 p-4 rounded text-xs font-bold w-40 text-center">LBFL: Loan Management System</div>
             <div className="text-[10px] text-slate-500 mt-1">Sponsor Bank Rails</div>
          </div>
        </div>
      </div>
    </div>
  );
};
