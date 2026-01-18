
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, Cell, YAxis as RechartsYAxis, PieChart as RePieChart, Pie
} from 'recharts';
import { 
  ShieldCheck, 
  Cpu, 
  Landmark, 
  Wallet, 
  CreditCard, 
  Network, 
  BarChart3, 
  Activity,
  FileText,
  Clock,
  ArrowRightLeft,
  Scale,
  Zap,
  CheckCircle2,
  Database,
  MessageSquare,
  Users,
  UserPlus,
  RefreshCw,
  Search,
  BookOpen,
  Scan,
  ShieldAlert,
  HardDrive,
  Globe,
  PieChart,
  Lock,
  Server,
  Terminal,
  Layers,
  Briefcase,
  TrendingUp,
  Target,
  Eye,
  Activity as AnomalyIcon,
  Shield as SecurityIcon,
  ArrowRight,
  Fingerprint,
  ChevronRight,
  Route,
  History,
  Coins,
  BrainCircuit,
  AlertTriangle,
  FileSearch,
  Check,
  ZapIcon,
  SearchCode,
  ShieldQuestion,
  ShieldX,
  Radio,
  Gavel,
  ScanEye,
  Bot,
  UserCheck,
  ClipboardCheck,
  Info,
  BadgeAlert,
  Repeat,
  Sparkles,
  BarChart4
} from 'lucide-react';
import { TRANSFORMATION_SCOPE, REGULATORY_ALIGNMENT, ROADMAP, PROPOSED_SOLUTIONS_DETAILED, GANTT_DATA } from './constants';
import { Navigation } from './components/Navigation';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';

const financialImpactData = [
  { year: 'Year 1', capex: 400, revUplift: 100 },
  { year: 'Year 2', capex: 250, revUplift: 350 },
  { year: 'Year 3', capex: 150, revUplift: 700 },
  { year: 'Year 4', capex: 100, revUplift: 950 },
  { year: 'Year 5', capex: 80, revUplift: 1200 },
];

const riskDistribution = [
  { name: 'Low Risk', value: 70, color: '#10b981' },
  { name: 'Medium Risk', value: 20, color: '#f59e0b' },
  { name: 'High Risk', value: 10, color: '#ef4444' },
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-slate-900 text-white py-16 px-6 lg:px-12 border-b-4 border-blue-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#1d4ed8,transparent)]"></div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-6 relative z-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-blue-400 mb-2">
              <ShieldCheck className="w-10 h-10" />
              <span className="text-sm font-bold uppercase tracking-[0.4em]">Strategic Transformation 2024-2027</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight">
              LankaBangla & Prime Bank <br/>
              <span className="text-blue-500">Dual-Bank Digital Blueprint</span>
            </h1>
            <p className="text-slate-400 text-xl max-w-3xl font-light italic">
              Empowering national financial resilience through AI-driven sovereign banking infrastructure.
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-16 flex flex-col lg:flex-row gap-16">
        {/* Sticky Sidebar */}
        <Navigation />

        {/* Content Sections */}
        <div className="flex-1 space-y-32">
          
          {/* Executive Overview */}
          <section id="overview" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-8 text-blue-800">
              <Landmark className="w-6 h-6" />
              <h2 className="text-3xl font-bold uppercase tracking-tight">Executive Overview</h2>
            </div>
            
            <div className="prose prose-slate max-w-none space-y-12">
              <div id="why-matters" className="bg-white border-2 border-blue-100 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                  <PieChart className="w-64 h-64" />
                </div>
                <h3 className="text-3xl font-black mb-8 text-slate-900 flex items-center gap-3">
                  <ZapIcon className="w-10 h-10 text-blue-600" />
                  Why Digital Transformation Matters
                </h3>
                <div className="space-y-6 mb-12">
                  <p className="text-xl text-slate-600 leading-relaxed font-medium">
                    Digital transformation in Bangladesh is a <strong>survival imperative</strong>. For Banks and NBFIs, the transition represents a fundamental shift from human-intensive processes to data-sovereign intelligence.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-600 text-sm leading-relaxed">
                    <div className="space-y-4">
                      <p>
                        <strong>National Strategic Imperative:</strong> The emergence of the 2041 "Smart Bangladesh" vision places immense pressure on traditional financial institutions. With Bangladesh Bank’s push for cashless transactions and the licensing of new Digital Banks, established players must bridge the gap between legacy trust and digital agility. Failure to modernise is no longer just a risk; it's a path to obsolescence.
                      </p>
                      <p>
                        <strong>Financial Inclusion & Social Resilience:</strong> Digitisation allows for <strong>Hyper-Local Risk Assessment</strong>. By serving the unbanked and CMSME sectors with high-precision risk pricing, LBFL and PBL foster national economic inclusion, ensuring that the wheels of commerce turn even in the most remote regional clusters.
                      </p>
                    </div>
                    <div className="space-y-4">
                      <p>
                        <strong>Data Sovereignty & Cybersecurity:</strong> In an era of sophisticated state-sponsored APT threats, 100% onshore data residency is not just a regulatory requirement—it is a national security essential. Our blueprint prioritises sovereign infrastructure to protect PII and ensure that every byte of transaction data remains within national borders.
                      </p>
                      <p>
                        <strong>Capital Efficiency & CTI Management:</strong> As inflation impacts operational costs, institutions must lower their <strong>Cost-to-Income (CTI)</strong> ratios. Transitioning to AI-first operations enables high-velocity scaling without a linear increase in headcount, protecting shareholder value in volatile markets.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm transition-transform hover:-translate-y-1">
                    <div className="bg-blue-600 w-10 h-10 rounded-lg flex items-center justify-center mb-4 text-white"><Globe className="w-5 h-5"/></div>
                    <h4 className="text-slate-900 font-bold mb-2">Market Dynamics</h4>
                    <p className="text-xs leading-relaxed text-slate-500 font-medium italic">
                      Rapid rise of Digital Banks (BB guidelines) and MFS dominance means traditional banks must modernize core tech to remain competitive hubs.
                    </p>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm transition-transform hover:-translate-y-1">
                    <div className="bg-emerald-600 w-10 h-10 rounded-lg flex items-center justify-center mb-4 text-white"><Users className="w-5 h-5"/></div>
                    <h4 className="text-slate-900 font-bold mb-2">Customer Expectations</h4>
                    <p className="text-xs leading-relaxed text-slate-500 font-medium italic">
                      A mobile-first demographic expects "One-Tap" loans. We replace lengthy physical verification with AI-driven service inference.
                    </p>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm transition-transform hover:-translate-y-1">
                    <div className="bg-slate-900 w-10 h-10 rounded-lg flex items-center justify-center mb-4 text-white"><CheckCircle2 className="w-5 h-5"/></div>
                    <h4 className="text-slate-900 font-bold mb-2">National Vision 2041</h4>
                    <p className="text-xs leading-relaxed text-slate-500 font-medium italic">
                      Supporting 'Smart Bangladesh' by digitizing credit for SMEs, the backbone of the economy.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* New Section: AI Financial Legislation Support */}
          <section id="legislation" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-8 text-blue-800">
              <Scale className="w-6 h-6" />
              <h2 className="text-3xl font-bold uppercase tracking-tight">AI Financial Legislation Support</h2>
            </div>
            
            <div className="space-y-12">
              <div className="bg-slate-900 text-white rounded-[3rem] p-12 shadow-2xl border-b-8 border-emerald-600 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                   <Gavel className="w-64 h-64" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                     <div className="bg-emerald-600 p-4 rounded-2xl shadow-lg">
                        <Cpu className="w-8 h-8 text-white" />
                     </div>
                     <h3 className="text-3xl font-black">Regulatory Intelligent Assistant (RIA)</h3>
                  </div>
                  <p className="text-slate-400 text-lg font-light leading-relaxed max-w-4xl mb-12">
                    RIA is our proprietary, <strong>onshore-hosted Private LLM</strong> dedicated to financial compliance. It acts as a real-time bridge between Bangladesh Bank mandates and institutional operation.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 group hover:border-emerald-500 transition-colors">
                      <SearchCode className="text-emerald-400 w-8 h-8 mb-4" />
                      <h4 className="font-bold text-white mb-2">Real-time Circular Monitoring</h4>
                      <p className="text-xs text-slate-400 leading-relaxed italic">Continuous scraping and semantic analysis of BB and BFIU portals. Alerts are generated for any relevant new guidelines within minutes of publication.</p>
                    </div>
                    <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 group hover:border-emerald-500 transition-colors">
                      <Layers className="text-emerald-400 w-8 h-8 mb-4" />
                      <h4 className="font-bold text-white mb-2">Automated Gap Analysis</h4>
                      <p className="text-xs text-slate-400 leading-relaxed italic">Semantic mapping of new regulations against existing bank SOPs. RIA identifies exactly which business rules require immediate delta-updates.</p>
                    </div>
                  </div>

                  {/* Private LLM Governance Subsection */}
                  <div className="bg-white/5 rounded-[2.5rem] p-10 border border-white/10 shadow-inner">
                    <div className="flex items-center gap-4 mb-10">
                       <ShieldCheck className="w-8 h-8 text-emerald-400" />
                       <h4 className="text-xl font-black uppercase tracking-tight">RIA: Private LLM Governance</h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                      <div className="space-y-4">
                        <div className="p-3 bg-emerald-500/10 rounded-xl w-fit text-emerald-400"><HardDrive className="w-5 h-5"/></div>
                        <h5 className="text-xs font-black uppercase text-white">Onshore Residency</h5>
                        <p className="text-[10px] text-slate-400 leading-relaxed italic">100% data residency within institutionally-owned, air-gapped data centers. Zero exposure to external public-cloud APIs (e.g., GPT-4/Claude).</p>
                      </div>
                      <div className="space-y-4">
                        <div className="p-3 bg-emerald-500/10 rounded-xl w-fit text-emerald-400"><Lock className="w-5 h-5"/></div>
                        <h5 className="text-xs font-black uppercase text-white">Strict Access Control</h5>
                        <p className="text-[10px] text-slate-400 leading-relaxed italic">Multi-factor RBAC integrated with AD. Every interaction is cryptographically logged and attributable for BFIU/Internal audit transparency.</p>
                      </div>
                      <div className="space-y-4">
                        <div className="p-3 bg-emerald-500/10 rounded-xl w-fit text-emerald-400"><ShieldX className="w-5 h-5"/></div>
                        <h5 className="text-xs font-black uppercase text-white">Injection Mitigation</h5>
                        <p className="text-[10px] text-slate-400 leading-relaxed italic">Semantic firewalling and 'system-prompt' freezing to prevent adversarial manipulation of regulatory logic or data extraction attempts.</p>
                      </div>
                      <div className="space-y-4">
                        <div className="p-3 bg-emerald-500/10 rounded-xl w-fit text-emerald-400"><RefreshCw className="w-5 h-5"/></div>
                        <h5 className="text-xs font-black uppercase text-white">Fine-Tuning Process</h5>
                        <p className="text-[10px] text-slate-400 leading-relaxed italic">Scheduled batch updates of model weights using verified BB/BFIU datasets, ensuring the LLM's 'world-knowledge' stays accurate and current.</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 p-6 bg-emerald-900/30 rounded-3xl border border-emerald-500/20 flex items-center gap-4">
                     <Lock className="w-10 h-10 text-emerald-400 shrink-0" />
                     <p className="text-xs text-emerald-200 font-bold leading-relaxed">
                       Governance Standard: RIA processes all data strictly <strong>on-premise</strong>. No data leaves the secure institutional network, ensuring 100% adherence to national data privacy laws.
                     </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Proposed Solutions & Services */}
          <section id="solutions-services" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-8 text-blue-800">
              <Briefcase className="w-6 h-6" />
              <h2 className="text-3xl font-bold uppercase tracking-tight">Proposed Solutions & Services</h2>
            </div>
            
            <div className="grid grid-cols-1 gap-12">
              {PROPOSED_SOLUTIONS_DETAILED.map((sol, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-[2.5rem] shadow-xl overflow-hidden hover:shadow-2xl transition-all border-l-[16px] border-l-blue-600">
                  <div className="p-10 lg:p-14">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
                      <div>
                        <h3 className="text-3xl font-black text-slate-900 mb-2">{sol.title}</h3>
                        <p className="text-blue-600 font-bold text-sm tracking-widest uppercase">{sol.whyHow}</p>
                      </div>
                      <div className="bg-slate-900 text-white px-6 py-4 rounded-3xl shadow-lg border border-slate-700 text-center">
                         <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Cruciality Score</p>
                         <p className="text-sm font-bold italic">"{sol.cruciality}"</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                      <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Institutional Alignment</p>
                        <div className="space-y-4">
                          <div className="p-3 bg-white rounded-xl border border-blue-50">
                            <p className="text-[9px] font-black text-blue-600 uppercase mb-1">LBFL Strategy</p>
                            <p className="text-xs text-slate-700 font-semibold leading-relaxed">{sol.lbflAlignment}</p>
                          </div>
                          <div className="p-3 bg-white rounded-xl border border-emerald-50">
                            <p className="text-[9px] font-black text-emerald-600 uppercase mb-1">PBL Strategy</p>
                            <p className="text-xs text-slate-700 font-semibold leading-relaxed">{sol.pblAlignment}</p>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                        <p className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                          <Activity className="w-4 h-4" /> Strategic Business Impact
                        </p>
                        <p className="text-sm text-emerald-900 font-bold leading-relaxed">{sol.businessImpact}</p>
                      </div>

                      {sol.xaiDetails && (
                        <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100 relative overflow-hidden ring-4 ring-blue-100/50">
                          <div className="absolute top-2 right-2 opacity-10"><BrainCircuit className="w-16 h-16 text-blue-900" /></div>
                          <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                            <Info className="w-4 h-4" /> XAI: Reasoning Framework
                          </p>
                          <p className="text-[11px] text-blue-900 font-medium leading-relaxed italic relative z-10">
                            <strong>Explainable AI (XAI)</strong> ensures Board-level transparency. {sol.xaiDetails}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2 relative z-10">
                             <span className="bg-blue-600 text-white px-2 py-1 rounded text-[8px] font-black uppercase shadow-sm">Feature Importance</span>
                             <span className="bg-white border border-blue-200 px-2 py-1 rounded text-[8px] font-black uppercase text-blue-700 shadow-sm">Counterfactuals</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Operational AI Solutions: FLOW, CHATBOT, KYC VERIFIER */}
          <section id="operational-ai" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-8 text-blue-800">
              <Zap className="w-6 h-6" />
              <h2 className="text-3xl font-bold uppercase tracking-tight">Operational AI Solutions</h2>
            </div>

            <div className="space-y-12">
              {/* Customer Onboarding Flow with AI Chatbot Subsection */}
              <div className="bg-white border-2 border-blue-100 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden">
                <div className="flex flex-col lg:flex-row gap-12">
                  <div className="lg:w-1/2 space-y-8">
                    <div className="flex items-center gap-4">
                      <div className="bg-blue-600 p-4 rounded-2xl shadow-lg text-white">
                        <Bot className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-black text-slate-900">AI Relationship Chatbot</h3>
                        <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">Customer Onboarding & Lifecycle Hub</p>
                      </div>
                    </div>
                    
                    <p className="text-slate-600 font-medium leading-relaxed">
                      Our Conversational AI serves as the primary gateway for all digital customer interactions. It is designed to emulate a human relationship manager while providing instant, 24/7 service.
                    </p>

                    <div className="grid grid-cols-1 gap-4">
                      <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                        <Search className="w-6 h-6 text-blue-500 shrink-0 mt-1" />
                        <div>
                           <p className="text-sm font-black text-slate-900">Lead Handling & Inquiry</p>
                           <p className="text-xs text-slate-500 italic leading-relaxed">Handles initial product inquiries, explaining SME loan terms or credit card benefits with natural language understanding.</p>
                        </div>
                      </div>
                      <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                        <ClipboardCheck className="w-6 h-6 text-emerald-500 shrink-0 mt-1" />
                        <div>
                           <p className="text-sm font-black text-slate-900">Intelligent Pre-Screening</p>
                           <p className="text-xs text-slate-500 italic leading-relaxed">Executes a dynamic qualifying questionnaire (revenue, employment, NID status) to guide users towards the correct service path.</p>
                        </div>
                      </div>
                      <div className="p-5 bg-blue-50 rounded-2xl border border-blue-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                        <RefreshCw className="w-6 h-6 text-blue-600 shrink-0 mt-1" />
                        <div>
                           <p className="text-sm font-black text-blue-900">Existing Customer: Status Check & Update</p>
                           <p className="text-xs text-blue-600 font-bold italic leading-relaxed">Authenticated customers can check loan application status, repayment schedules, or trigger address/PII updates instantly via chat.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:w-1/2 bg-slate-900 rounded-[3rem] p-10 border border-slate-700 shadow-2xl relative">
                     <div className="flex items-center gap-2 mb-8">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Omni-Channel Experience Engine</span>
                     </div>
                     <div className="space-y-8">
                        <div className="flex justify-start">
                           <div className="bg-slate-800 p-5 rounded-3xl rounded-bl-none text-slate-300 text-[11px] leading-relaxed max-w-[85%] border border-slate-700/50 shadow-xl">
                             "Hello! I am your institutional assistant. Are you looking to apply for an SME Loan today, or do you want to check the status of an existing request?"
                           </div>
                        </div>
                        <div className="flex justify-end">
                           <div className="bg-blue-600 p-5 rounded-3xl rounded-br-none text-white text-[11px] font-bold max-w-[85%] shadow-xl">
                             "I want to check my SME loan status. Application ID: LB-2024-889."
                           </div>
                        </div>
                        <div className="flex justify-start">
                           <div className="bg-slate-800 p-5 rounded-3xl rounded-bl-none text-slate-300 text-[11px] leading-relaxed max-w-[85%] border border-slate-700/50 shadow-xl">
                             "Confirmed. Your application is currently at the <strong>'Final Risk Review'</strong> stage. Expected decision: Tuesday afternoon. Would you like me to notify your RM?"
                           </div>
                        </div>
                     </div>
                  </div>
                </div>
              </div>

              {/* AI-Powered KYC Verifier Subsection */}
              <div id="kyc-verifier" className="bg-slate-900 text-white rounded-[3rem] p-12 shadow-2xl relative overflow-hidden border-b-8 border-blue-500">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                   <UserCheck className="w-64 h-64" />
                </div>
                <div className="relative z-10">
                   <div className="flex items-center gap-4 mb-10">
                      <div className="bg-blue-600 p-4 rounded-2xl shadow-xl">
                         <ScanEye className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-black">AI-Powered KYC Verifier</h3>
                        <p className="text-xs font-bold text-blue-400 uppercase tracking-[0.2em]">Automated Trust Infrastructure</p>
                      </div>
                   </div>

                   <p className="text-slate-400 leading-relaxed font-light text-lg max-w-4xl mb-12">
                     Automating the trust layer between the customer and the bank. Our verifier integrates multi-modal AI to perform identity verification in <strong>under 3 minutes</strong>, adhering to BB e-KYC guidelines.
                   </p>

                   <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      <div className="p-8 bg-white/5 rounded-3xl border border-white/10 hover:border-blue-500 transition-colors group">
                         <Scan className="w-10 h-10 text-blue-400 mb-6 group-hover:scale-110 transition-transform" />
                         <h4 className="text-lg font-bold mb-3">Multi-Doc OCR & Extraction</h4>
                         <p className="text-xs text-slate-400 leading-relaxed italic">Advanced computer vision extracts data from NID, Trade Licenses, and Utility Bills. The AI cross-references naming conventions and addresses to identify 'Data Inconsistency' flags.</p>
                      </div>
                      <div className="p-8 bg-white/5 rounded-3xl border border-white/10 hover:border-emerald-500 transition-colors group">
                         <Fingerprint className="w-10 h-10 text-emerald-400 mb-6 group-hover:scale-110 transition-transform" />
                         <h4 className="text-lg font-bold mb-3">Facial Recognition & Liveness</h4>
                         <p className="text-xs text-slate-400 leading-relaxed italic">Real-time selfie matching against NID photos using deep neural networks. MIL-spec 3D liveness detection prevents spoofing via photos, videos, or deepfake injections.</p>
                      </div>
                      <div className="p-8 bg-white/5 rounded-3xl border border-white/10 hover:border-amber-500 transition-colors group">
                         <Database className="w-10 h-10 text-amber-400 mb-6 group-hover:scale-110 transition-transform" />
                         <h4 className="text-lg font-bold mb-3">External DB Validation</h4>
                         <p className="text-xs text-slate-400 leading-relaxed italic">Instant server-to-server validation against Bangladesh Election Commission (NID) and RJSC databases for trade license verification, ensuring onshore data integrity.</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </section>

          {/* Payments & Trade Finance Architecture */}
          <section id="payments" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-8 text-blue-800">
              <Route className="w-6 h-6" />
              <h2 className="text-3xl font-bold uppercase tracking-tight">Payments & Trade Architecture</h2>
            </div>
            
            <div className="bg-white border-2 border-slate-200 rounded-[3.5rem] p-12 shadow-2xl space-y-16 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                 <Coins className="w-64 h-64" />
               </div>
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
                  <div className="space-y-8">
                    <h3 className="text-3xl font-black text-slate-900 leading-tight">Payment Orchestration Layer (POL)</h3>
                    <p className="text-slate-600 leading-relaxed font-medium">
                      The POL is an intelligent sovereign dynamic switch. It routes institutional funds flow by matching logical intent (e.g., "Pay Vendor") to physical infrastructure protocols based on cost, speed, and reliability.
                    </p>
                    <div className="grid grid-cols-1 gap-6">
                       <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 group hover:border-blue-400 transition-all shadow-sm">
                          <div className="flex items-center gap-4 mb-4">
                             <div className="p-3 bg-blue-600 rounded-2xl text-white shadow-lg"><Landmark className="w-6 h-6"/></div>
                             <h4 className="font-black text-slate-900 uppercase text-sm tracking-widest">Prime Bank Dynamic Pathing</h4>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed italic mb-4">
                            Direct protocol-level handshake with national payment rails. POL dynamically selects the optimal rail based on transaction characteristics:
                          </p>
                          <ul className="grid grid-cols-2 gap-2">
                             <li className="bg-white p-3 rounded-xl text-[10px] font-bold text-blue-700 border border-blue-100 flex items-center gap-2 shadow-sm"><Check className="w-3 h-3"/> NPSB (Real-time P2P)</li>
                             <li className="bg-white p-3 rounded-xl text-[10px] font-bold text-blue-700 border border-blue-100 flex items-center gap-2 shadow-sm"><Check className="w-3 h-3"/> BEFTN (Batch Clearing)</li>
                             <li className="bg-white p-3 rounded-xl text-[10px] font-bold text-blue-700 border border-blue-100 flex items-center gap-2 shadow-sm"><Check className="w-3 h-3"/> RTGS (High-Value Settl.)</li>
                             <li className="bg-white p-3 rounded-xl text-[10px] font-bold text-blue-700 border border-blue-100 flex items-center gap-2 shadow-sm"><Check className="w-3 h-3"/> Binimoy (MFS Interop)</li>
                          </ul>
                       </div>
                       <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 group hover:border-emerald-400 transition-all shadow-sm">
                          <div className="flex items-center gap-4 mb-4">
                             <div className="p-3 bg-emerald-600 rounded-2xl text-white shadow-lg"><ArrowRightLeft className="w-6 h-6"/></div>
                             <h4 className="font-black text-slate-900 uppercase text-sm tracking-widest">LankaBangla Sponsor Railing</h4>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed italic">
                            For LBFL, POL orchestrates fund flows through secure, authenticated <strong>Sponsor Bank APIs</strong>. It manages virtual sub-ledgering and automated pooling of SME repayments directly into designated corporate settlement accounts.
                          </p>
                       </div>
                    </div>
                  </div>

                  <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative shadow-2xl border-t-8 border-blue-600">
                     <div className="flex items-center gap-2 mb-10">
                        <BadgeAlert className="w-5 h-5 text-blue-400" />
                        <span className="text-[10px] font-black uppercase text-blue-400 tracking-[0.4em]">Integrated Flow Controls</span>
                     </div>
                     <div className="space-y-10">
                        <div className="flex items-center gap-6 group">
                           <div className="bg-white/5 p-4 rounded-2xl border border-white/10 group-hover:border-blue-500 transition-colors text-blue-400"><ShieldCheck className="w-8 h-8"/></div>
                           <div>
                              <p className="text-sm font-black mb-1 uppercase tracking-widest text-white">Pre-Routing Fraud Screening</p>
                              <p className="text-[10px] text-slate-400 leading-relaxed">Integrated velocity checks and BFIU sanction list matching (PEP/Sanction) performed in-flight before message dispatch.</p>
                           </div>
                        </div>
                        <div className="flex items-center gap-6 group">
                           <div className="bg-white/5 p-4 rounded-2xl border border-white/10 group-hover:border-amber-500 transition-colors text-amber-400"><Repeat className="w-8 h-8"/></div>
                           <div>
                              <p className="text-sm font-black mb-1 uppercase tracking-widest text-white">Dynamic FX Engine</p>
                              <p className="text-[10px] text-slate-400 leading-relaxed">Real-time mid-market rate application for trade finance LCs and inward remittances, ensuring institutional profit margin preservation.</p>
                           </div>
                        </div>
                        <div className="flex items-center gap-6 group">
                           <div className="bg-white/5 p-4 rounded-2xl border border-white/10 group-hover:border-emerald-500 transition-colors text-emerald-400"><RefreshCw className="w-8 h-8"/></div>
                           <div>
                              <p className="text-sm font-black mb-1 uppercase tracking-widest text-white">T+0 Auto-Reconciliation</p>
                              <p className="text-[10px] text-slate-400 leading-relaxed">Automated matching of core institutional ledgers against rail settlement reports. Exceptions are flagged for immediate treasury/ops intervention.</p>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </section>

          {/* Enterprise Deep Tech: AI-Driven Security Solutions */}
          <section id="cyber-security" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-8 text-blue-800">
              <ShieldAlert className="w-6 h-6" />
              <h2 className="text-3xl font-bold uppercase tracking-tight">Enterprise Deep Tech Proposals</h2>
            </div>
            
            <div id="ai-security-solutions" className="bg-slate-900 text-white rounded-[3.5rem] p-12 shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                  <ShieldCheck className="w-80 h-80" />
               </div>
               <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-12">
                     <div className="bg-blue-600 p-4 rounded-2xl shadow-xl">
                        <ShieldAlert className="w-10 h-10 text-white" />
                     </div>
                     <h3 className="text-3xl font-black">AI-Driven Security Solutions</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                     <div className="space-y-6">
                        <div className="flex items-center gap-3 text-blue-400 font-black text-[10px] uppercase tracking-widest">
                           <Activity className="w-4 h-4" /> Fraud Detection & AML AI
                        </div>
                        <div className="p-8 bg-slate-800/50 rounded-3xl border border-slate-700 flex items-start gap-4 hover:border-blue-500 transition-colors shadow-lg">
                           <div className="mt-1 bg-blue-500/10 p-2 rounded-xl"><SearchCode className="w-8 h-8 text-blue-400 shrink-0" /></div>
                           <div className="space-y-4">
                             <p className="text-[9px] font-black text-blue-300 uppercase tracking-widest">Core Function</p>
                             <p className="text-xs font-semibold text-white leading-relaxed italic">Detects 'Mule Account' chains and high-velocity money laundering clusters in digital disbursements via graph neural networks.</p>
                           </div>
                        </div>
                     </div>

                     <div className="space-y-6 border-x border-slate-800 px-0 md:px-8">
                        <div className="flex items-center gap-3 text-emerald-400 font-black text-[10px] uppercase tracking-widest">
                           <Lock className="w-4 h-4" /> Cyber-Attack Prevention AI
                        </div>
                        <div className="p-8 bg-slate-800/50 rounded-3xl border border-slate-700 flex items-start gap-4 hover:border-emerald-500 transition-colors shadow-lg">
                           <div className="mt-1 bg-emerald-500/10 p-2 rounded-xl"><ShieldAlert className="w-8 h-8 text-emerald-400 shrink-0" /></div>
                           <div className="space-y-4">
                             <p className="text-[9px] font-black text-emerald-300 uppercase tracking-widest">Core Function</p>
                             <p className="text-xs font-semibold text-white leading-relaxed italic">Neutralizes bot-driven credential stuffing and isolates APT Ransomware lateral movement at the data center gateway.</p>
                           </div>
                        </div>
                     </div>

                     <div className="space-y-6">
                        <div className="flex items-center gap-3 text-amber-400 font-black text-[10px] uppercase tracking-widest">
                           <Network className="w-4 h-4" /> Network Traffic Analytics AI
                        </div>
                        <div className="p-8 bg-slate-800/50 rounded-3xl border border-slate-700 flex items-start gap-4 hover:border-amber-500 transition-colors shadow-lg">
                           <div className="mt-1 bg-amber-500/10 p-2 rounded-xl"><Radio className="w-8 h-8 text-amber-400 shrink-0" /></div>
                           <div className="space-y-4">
                             <p className="text-[9px] font-black text-amber-300 uppercase tracking-widest">Core Function</p>
                             <p className="text-xs font-semibold text-white leading-relaxed italic">Deep Packet Inspection (DPI) coupled with behavioral modeling to detect internal threats and unauthorized data exfiltration attempts.</p>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </section>

          {/* Roadmap & Gantt Chart */}
          <section id="roadmap" className="scroll-mt-24 pb-32">
             <div className="flex items-center gap-3 mb-8 text-blue-800">
              <Clock className="w-6 h-6" />
              <h2 className="text-3xl font-bold uppercase tracking-tight">3-Year Strategic Roadmap</h2>
            </div>
            
            <div className="space-y-16">
              {/* Gantt Chart Visualization */}
              <div className="bg-white border border-slate-200 p-8 rounded-[3rem] shadow-xl">
                 <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.3em] mb-12 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" /> Milestone Progression Gantt
                 </h3>
                 <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                       <BarChart data={GANTT_DATA} layout="vertical" margin={{ left: 100, right: 30 }}>
                          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                          <XAxis type="number" hide domain={[0, 36]} />
                          <RechartsYAxis dataKey="task" type="category" width={160} tick={{fill: '#64748b', fontSize: 10, fontWeight: 'bold'}} axisLine={false} tickLine={false} />
                          <Tooltip cursor={{fill: '#f8fafc'}} content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                   const data = payload[0].payload as any;
                                   return (
                                      <div className="bg-white p-4 shadow-2xl rounded-2xl border border-slate-100">
                                         <p className="text-xs font-black text-slate-900 mb-1">{data.task}</p>
                                         <p className="text-[10px] font-bold text-blue-600 uppercase">{data.phase}</p>
                                         <p className="text-[10px] text-slate-500 font-medium mt-1">Months: {data.start} - {data.start + data.duration}</p>
                                      </div>
                                   );
                                }
                                return null;
                             }}
                          />
                          <Bar dataKey="duration" radius={[0, 10, 10, 0]} barSize={20} background={{ fill: '#f1f5f9', radius: 10 }}>
                             {GANTT_DATA.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.phase === "Phase 1" ? "#1d4ed8" : entry.phase === "Phase 2" ? "#10b981" : "#0f172a"} />
                             ))}
                          </Bar>
                       </BarChart>
                    </ResponsiveContainer>
                 </div>
              </div>

              <div className="relative border-l-4 border-slate-200 ml-6 space-y-16">
                {ROADMAP.map((phase, idx) => (
                  <div key={idx} className="relative pl-12 group">
                    <div className={`absolute -left-[14px] top-0 w-6 h-6 rounded-full border-4 border-white shadow-lg transition-colors ${idx < 2 ? 'bg-blue-700' : 'bg-slate-300'}`}></div>
                    <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-xl inline-block w-full group-hover:border-blue-400 transition-all">
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
                        <h3 className="text-2xl font-extrabold text-slate-900">{phase.title}</h3>
                        <span className="text-[11px] font-black bg-blue-100 px-4 py-1.5 rounded-full uppercase text-blue-700 tracking-[0.2em] shadow-sm">
                          {phase.timeline}
                        </span>
                      </div>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {phase.objectives.map((obj, i) => (
                          <li key={i} className="text-sm text-slate-600 flex items-center gap-3 font-semibold">
                            <CheckCircle2 className={`w-5 h-5 shrink-0 ${idx < 2 ? 'text-blue-600' : 'text-slate-300'}`} />
                            {obj}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-blue-400">
              <ShieldCheck className="w-8 h-8" />
              <span className="text-sm font-black uppercase tracking-[0.4em]">Enterprise Strategy v2.1</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
