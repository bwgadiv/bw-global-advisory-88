
import React, { useState, useEffect } from 'react';
import { 
  Building2, Target, ShieldCheck, 
  Download, Sparkles, UserCircle,
  Printer, Globe, Mail, Wallet, ArrowRight,
  Info, FileText, ChevronRight, Check, CheckCircle,
  Network, Search, History, BookOpen, Briefcase,
  Zap, LayoutGrid
} from 'lucide-react';
import { ReportParameters, ReportData, GenerationPhase, CopilotInsight } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface MainCanvasProps {
  params: ReportParameters;
  setParams: (params: ReportParameters) => void;
  reportData: ReportData;
  isGenerating: boolean;
  generationPhase: GenerationPhase;
  generationProgress: number;
  onGenerate: () => void;
  reports: ReportParameters[];
  onOpenReport: (report: ReportParameters) => void;
  onDeleteReport: (id: string) => void;
  onNewAnalysis: () => void;
  onCopilotMessage?: (msg: CopilotInsight) => void;
}

// --- 6-STEP STRATEGIC WORKFLOW DEFINITION ---
const AGENDA_STEPS = [
    { 
        id: 'identity', 
        label: 'Identity & Capabilities', 
        icon: Building2, 
        rationale: "Define the entity and available assets for leverage." 
    },
    { 
        id: 'mandate', 
        label: 'Mission & Mode', 
        icon: Target, 
        rationale: "Select the specific intelligence product required." 
    },
    { 
        id: 'market', 
        label: 'Market Context', 
        icon: Globe, 
        rationale: "Jurisdiction determines regulatory & cultural physics." 
    },
    { 
        id: 'financial', 
        label: 'Capital Framework', 
        icon: Wallet, 
        rationale: "Investment scale dictates potential partner tier." 
    },
    { 
        id: 'risk', 
        label: 'Precedent & Risk', 
        icon: History, 
        rationale: "Validation against 100 years of historical patterns." 
    },
    { 
        id: 'network', 
        label: 'Network Matchmaking', 
        icon: Network, 
        rationale: "Identification of symbiotic supporting partners." 
    },
];

const MainCanvas: React.FC<MainCanvasProps> = ({ 
    params, setParams, onGenerate 
}) => {
  const [activeStep, setActiveStep] = useState<string>('identity');
  const [reportType, setReportType] = useState<'roadmap' | 'matchmaking' | 'diligence' | 'investment'>('roadmap');
  
  // Reactive AI State
  const [aiSuggestion, setAiSuggestion] = useState<string>('');
  
  // Simulated Historical Match State
  const [historicalMatch, setHistoricalMatch] = useState<{year: string, case: string, similarity: number} | null>(null);

  const updateParam = (key: keyof ReportParameters, value: any) => {
      setParams({ ...params, [key]: value });
      triggerActiveAssistant(key, value);
  };

  const nextStep = () => {
      const idx = AGENDA_STEPS.findIndex(s => s.id === activeStep);
      if (idx < AGENDA_STEPS.length - 1) {
          setActiveStep(AGENDA_STEPS[idx + 1].id);
      }
  };

  // --- ACTIVE AI ASSISTANT LOGIC ---
  const triggerActiveAssistant = (key: string, value: any) => {
      // Clear previous suggestion
      setAiSuggestion('');
      
      // Simulate "Reactive" Intelligence (In reality, this would query the Gemini API)
      setTimeout(() => {
          if (key === 'country' && value === 'Vietnam') {
              setAiSuggestion("Insight: Vietnam's 'Plus One' strategy offers 15% labor arbitrage vs Southern China. Recommended for manufacturing.");
          } else if (key === 'organizationType' && value === 'Government Agency') {
              setAiSuggestion("Protocol: Government entities require 'Sovereign Risk Assessment' module. Activating G2G protocols.");
          } else if (key === 'riskTolerance' && value === 'High') {
              setAiSuggestion("Warning: High risk tolerance in emerging markets significantly increases 'Regulatory Friction' scores. Proceed with caution.");
          } else if (key === 'strategicIntent' && value.includes('M&A')) {
              setAiSuggestion("Strategy: M&A in this region requires extensive 'Ultimate Beneficial Owner' (UBO) due diligence.");
          }
      }, 800);
  };

  // Simulate finding a historical precedent when risk/market is set
  const checkPrecedents = () => {
      if (params.country && params.industry.length > 0) {
          // Mock logic for demonstration
          setHistoricalMatch({
              year: '1985',
              case: `${params.industry[0]} Expansion in ${params.region || 'Asia'}`,
              similarity: 94
          });
      }
  };

  return (
    <div className="flex-1 w-full flex h-full bg-stone-100 font-sans text-stone-900 overflow-hidden">
        
        {/* --- LEFT PANEL: THE STRATEGIC CONSOLE (INPUT) --- */}
        <div className="w-[500px] flex flex-col bg-white border-r border-stone-200 shadow-xl z-20">
            
            {/* Header */}
            <div className="h-20 border-b border-stone-100 flex items-center justify-between px-8 bg-white">
                <div>
                    <h2 className="text-lg font-serif font-bold text-bw-navy">Nexus Control Matrix</h2>
                    <p className="text-[10px] text-stone-400 uppercase tracking-widest font-bold">System v4.2 | Orchestration Layer</p>
                </div>
                <div className="w-8 h-8 bg-stone-50 rounded-full flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-bw-gold" />
                </div>
            </div>

            <div className="flex flex-1 overflow-hidden">
                {/* Navigation Strip */}
                <div className="w-16 bg-white border-r border-stone-100 flex flex-col items-center py-6 gap-6 shrink-0">
                    {AGENDA_STEPS.map((step) => {
                        const isActive = activeStep === step.id;
                        return (
                            <button 
                                key={step.id} 
                                onClick={() => setActiveStep(step.id)}
                                className={`p-3 rounded-xl transition-all ${isActive ? 'bg-bw-navy text-white shadow-lg' : 'text-stone-400 hover:bg-stone-50 hover:text-stone-600'}`}
                                title={step.label}
                            >
                                <step.icon size={20} />
                            </button>
                        );
                    })}
                </div>

                {/* Active Form Area */}
                <div className="flex-1 overflow-y-auto custom-scrollbar p-8 bg-white flex flex-col">
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={activeStep}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-8 flex-1"
                        >
                            {/* Step Title & Rationale */}
                            <div>
                                <h3 className="text-2xl font-serif font-bold text-bw-navy mb-2">
                                    {AGENDA_STEPS.find(s => s.id === activeStep)?.label}
                                </h3>
                                <div className="flex gap-3 bg-stone-50 p-4 rounded-lg border border-stone-100">
                                    <Info className="w-5 h-5 text-bw-gold shrink-0 mt-0.5" />
                                    <p className="text-xs text-stone-600 leading-relaxed font-medium">
                                        <span className="block text-bw-navy font-bold uppercase text-[10px] tracking-widest mb-1">System Logic</span>
                                        {AGENDA_STEPS.find(s => s.id === activeStep)?.rationale}
                                    </p>
                                </div>
                            </div>

                            {/* --- STEP 1: IDENTITY --- */}
                            {activeStep === 'identity' && (
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-xs font-bold text-stone-900 uppercase mb-2">Legal Entity Name</label>
                                        <input 
                                            value={params.organizationName}
                                            onChange={e => updateParam('organizationName', e.target.value)}
                                            className="w-full p-4 bg-stone-50 border border-stone-200 rounded-sm text-sm focus:border-bw-navy focus:ring-0 outline-none transition-all placeholder:text-stone-400 font-medium"
                                            placeholder="e.g. Acme Industries Global"
                                            autoFocus
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-stone-900 uppercase mb-2">Organization Type</label>
                                        <div className="grid grid-cols-1 gap-3">
                                            {['Private Enterprise', 'Government Agency', 'Sovereign Wealth Fund', 'NGO / Foundation'].map(type => (
                                                <button
                                                    key={type}
                                                    onClick={() => updateParam('organizationType', type)}
                                                    className={`p-3 text-left border rounded-sm text-sm transition-all flex items-center justify-between ${params.organizationType === type ? 'border-bw-navy bg-stone-900 text-white' : 'border-stone-200 text-stone-600 hover:border-stone-400'}`}
                                                >
                                                    {type}
                                                    {params.organizationType === type && <Check size={14} />}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* --- STEP 2: MANDATE & MODE --- */}
                            {activeStep === 'mandate' && (
                                <div className="space-y-6">
                                    <div className="p-4 bg-blue-50 border border-blue-100 rounded-sm">
                                        <h4 className="text-blue-900 font-bold text-xs uppercase mb-3 flex items-center gap-2">
                                            <Briefcase size={14}/> Select Output Artifact
                                        </h4>
                                        <div className="grid grid-cols-2 gap-3">
                                            <button 
                                                onClick={() => setReportType('roadmap')}
                                                className={`p-3 text-center border rounded-sm text-xs font-bold transition-all ${reportType === 'roadmap' ? 'bg-white border-blue-600 text-blue-900 shadow-sm' : 'border-blue-200 text-blue-400 hover:bg-white'}`}
                                            >
                                                Strategic Roadmap
                                            </button>
                                            <button 
                                                onClick={() => setReportType('matchmaking')}
                                                className={`p-3 text-center border rounded-sm text-xs font-bold transition-all ${reportType === 'matchmaking' ? 'bg-white border-blue-600 text-blue-900 shadow-sm' : 'border-blue-200 text-blue-400 hover:bg-white'}`}
                                            >
                                                Partner Matchmaking
                                            </button>
                                            <button 
                                                onClick={() => setReportType('diligence')}
                                                className={`p-3 text-center border rounded-sm text-xs font-bold transition-all ${reportType === 'diligence' ? 'bg-white border-blue-600 text-blue-900 shadow-sm' : 'border-blue-200 text-blue-400 hover:bg-white'}`}
                                            >
                                                Due Diligence / Risk
                                            </button>
                                            <button 
                                                onClick={() => setReportType('investment')}
                                                className={`p-3 text-center border rounded-sm text-xs font-bold transition-all ${reportType === 'investment' ? 'bg-white border-blue-600 text-blue-900 shadow-sm' : 'border-blue-200 text-blue-400 hover:bg-white'}`}
                                            >
                                                Investment Memo
                                            </button>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-stone-900 uppercase mb-2">Core Objective</label>
                                        <select 
                                            value={params.strategicIntent[0] || ''}
                                            onChange={e => updateParam('strategicIntent', [e.target.value])}
                                            className="w-full p-4 bg-stone-50 border border-stone-200 rounded-sm text-sm focus:border-bw-navy outline-none cursor-pointer"
                                        >
                                            <option value="">Select Objective...</option>
                                            <option value="Market Entry">Market Entry (Greenfield)</option>
                                            <option value="M&A">Mergers & Acquisitions (M&A)</option>
                                            <option value="Supply Chain">Supply Chain Diversification</option>
                                            <option value="Government Partnership">Government Partnership (G2G)</option>
                                            <option value="Capital Deployment">Capital Deployment / Investment</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-stone-900 uppercase mb-2">Contextual Directive</label>
                                        <textarea 
                                            value={params.problemStatement}
                                            onChange={e => updateParam('problemStatement', e.target.value)}
                                            rows={4}
                                            className="w-full p-4 bg-stone-50 border border-stone-200 rounded-sm text-sm focus:border-bw-navy outline-none resize-none placeholder:text-stone-400 leading-relaxed"
                                            placeholder="Describe specific goals, such as 'Find a local manufacturing partner in Vietnam with EU export certification'..."
                                        />
                                    </div>
                                </div>
                            )}

                            {/* --- STEP 3: MARKET --- */}
                            {activeStep === 'market' && (
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-xs font-bold text-stone-900 uppercase mb-2">Target Jurisdiction</label>
                                        <select 
                                            value={params.country}
                                            onChange={e => { updateParam('country', e.target.value); checkPrecedents(); }}
                                            className="w-full p-4 bg-stone-50 border border-stone-200 rounded-sm text-sm focus:border-bw-navy outline-none cursor-pointer"
                                        >
                                            <option value="">Select Country...</option>
                                            <option value="Vietnam">Vietnam</option>
                                            <option value="Singapore">Singapore</option>
                                            <option value="United States">United States</option>
                                            <option value="Germany">Germany</option>
                                            <option value="Saudi Arabia">Saudi Arabia</option>
                                            <option value="Japan">Japan</option>
                                            <option value="India">India</option>
                                            <option value="Brazil">Brazil</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-stone-900 uppercase mb-2">Industry Sector</label>
                                        <input 
                                            value={params.industry[0] || ''}
                                            onChange={e => updateParam('industry', [e.target.value])}
                                            className="w-full p-4 bg-stone-50 border border-stone-200 rounded-sm text-sm focus:border-bw-navy outline-none"
                                            placeholder="e.g. Fintech, Manufacturing, Energy"
                                        />
                                    </div>
                                </div>
                            )}

                            {/* --- STEP 4: FINANCIAL --- */}
                            {activeStep === 'financial' && (
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-xs font-bold text-stone-900 uppercase mb-2">Operational / Revenue Scale</label>
                                        <div className="space-y-2">
                                            {['Under $1M', '$10M - $50M', '$50M - $250M', 'Over $100M'].map(band => (
                                                <button
                                                    key={band}
                                                    onClick={() => updateParam('revenueBand', band)}
                                                    className={`w-full p-3 text-left border rounded-sm text-sm transition-all flex justify-between ${params.revenueBand === band ? 'border-bw-navy bg-stone-900 text-white' : 'border-stone-200 text-stone-600 hover:bg-stone-50'}`}
                                                >
                                                    {band}
                                                    {params.revenueBand === band && <Check size={14} />}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-stone-900 uppercase mb-2">Investment Capacity / Funding</label>
                                        <select 
                                            className="w-full p-4 bg-stone-50 border border-stone-200 rounded-sm text-sm focus:border-bw-navy outline-none"
                                            value={params.fundingSource || ''}
                                            onChange={e => updateParam('fundingSource', e.target.value)}
                                        >
                                            <option value="">Select Source...</option>
                                            <option value="Internal Cashflow">Internal Cashflow</option>
                                            <option value="Venture Capital">Venture Capital</option>
                                            <option value="Private Equity">Private Equity</option>
                                            <option value="Sovereign Grant">Sovereign Grant</option>
                                            <option value="Debt Financing">Debt Financing</option>
                                        </select>
                                    </div>
                                </div>
                            )}

                            {/* --- STEP 5: PRECEDENT & RISK --- */}
                            {activeStep === 'risk' && (
                                <div className="space-y-6">
                                    <div className="p-4 bg-stone-900 border border-stone-700 rounded-sm text-white relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-4 opacity-10"><History size={64}/></div>
                                        <h4 className="text-bw-gold font-bold text-xs uppercase mb-2 flex items-center gap-2">
                                            <History size={14} /> The Century Engine (1925-2025)
                                        </h4>
                                        <p className="text-xs text-stone-300 leading-relaxed mb-3 relative z-10">
                                            The system is comparing your profile against the 100-Year Economic Archive to identify structural similarities with past ventures.
                                        </p>
                                        {historicalMatch ? (
                                            <div className="bg-white/10 p-3 rounded text-xs font-mono text-green-400 border border-green-500/30 animate-in fade-in">
                                                <div className="flex justify-between mb-1">
                                                    <span>Match Found:</span>
                                                    <span className="font-bold">{historicalMatch.similarity}% Similarity</span>
                                                </div>
                                                <div className="text-white font-bold">{historicalMatch.case} ({historicalMatch.year})</div>
                                            </div>
                                        ) : (
                                            <div className="text-xs text-stone-500 italic">Configure "Market Context" to run historical match...</div>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-stone-900 uppercase mb-2">Risk Appetite</label>
                                        <div className="flex gap-2">
                                            {['Low', 'Medium', 'High'].map(level => (
                                                <button
                                                    key={level}
                                                    onClick={() => updateParam('riskTolerance', level)}
                                                    className={`flex-1 p-3 text-center border rounded-sm text-sm font-bold transition-all ${params.riskTolerance === level ? 'bg-bw-navy text-white border-bw-navy' : 'bg-white border-stone-200 text-stone-500 hover:border-stone-400'}`}
                                                >
                                                    {level}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* --- STEP 6: NETWORK & MATCHMAKING --- */}
                            {activeStep === 'network' && (
                                <div className="space-y-6">
                                    <div className="p-6 border border-stone-200 bg-stone-50 rounded-sm">
                                        <h4 className="text-stone-900 font-bold text-sm uppercase mb-4 flex items-center gap-2">
                                            <Network size={16} className="text-bw-gold" /> 
                                            Ecosystem Search
                                        </h4>
                                        <p className="text-xs text-stone-600 mb-6">
                                            Based on your {reportType === 'matchmaking' ? 'Matchmaking' : 'Strategic'} mandate, we have identified these network nodes:
                                        </p>
                                        
                                        <label className="block text-xs font-bold text-stone-500 uppercase mb-2">Target Counterparts (Multi-Select)</label>
                                        <div className="grid grid-cols-2 gap-3">
                                            {['Government Bodies', 'Private Distributors', 'Local Investors', 'Legal Counsel', 'Logistics Providers', 'Academic Inst.'].map(target => (
                                                <button 
                                                    key={target}
                                                    className="p-3 bg-white border border-stone-200 rounded text-left text-xs font-bold text-stone-600 hover:border-bw-navy hover:text-bw-navy transition-all flex justify-between group"
                                                >
                                                    {target}
                                                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-bw-navy">+</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Navigation Footer */}
                            <div className="pt-8 border-t border-stone-100 flex justify-end">
                                <button 
                                    onClick={nextStep}
                                    className="px-6 py-3 bg-bw-navy text-white text-sm font-bold rounded-sm hover:bg-stone-800 transition-all flex items-center gap-2 shadow-lg"
                                >
                                    Confirm & Continue <ArrowRight size={16} />
                                </button>
                            </div>

                        </motion.div>
                    </AnimatePresence>

                    {/* ACTIVE AI ASSISTANT (THE GHOST IN THE MACHINE) */}
                    <AnimatePresence>
                        {aiSuggestion && (
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                className="mt-auto pt-6"
                            >
                                <div className="bg-stone-900 text-stone-200 p-4 rounded-sm border-l-4 border-bw-gold shadow-xl flex gap-3 items-start relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-r from-bw-gold/10 to-transparent pointer-events-none"></div>
                                    <div className="p-1 bg-stone-800 rounded shrink-0 relative z-10">
                                        <Zap size={14} className="text-bw-gold animate-pulse" />
                                    </div>
                                    <div className="relative z-10">
                                        <span className="block text-[9px] font-bold text-bw-gold uppercase tracking-widest mb-1">Active Intelligence</span>
                                        <p className="text-xs font-medium leading-relaxed">{aiSuggestion}</p>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>

        {/* --- RIGHT PANEL: THE ARTIFACT (OUTPUT) --- */}
        <div className="flex-1 bg-stone-200 relative flex items-center justify-center p-12 overflow-hidden">
            
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                 style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
            </div>

            {/* Toolbar */}
            <div className="absolute top-6 right-8 flex gap-3 z-10">
                <div className="bg-white/90 backdrop-blur border border-stone-200 rounded-lg p-1 flex gap-1 shadow-sm">
                    <button className="p-2 hover:bg-stone-100 rounded text-stone-500" title="Print"><Printer size={16}/></button>
                    <button className="p-2 hover:bg-stone-100 rounded text-stone-500" title="Download"><Download size={16}/></button>
                </div>
                <button 
                    className="px-6 py-2 bg-bw-navy text-white text-sm font-bold rounded-lg shadow-xl hover:bg-stone-800 transition-all flex items-center gap-2"
                    onClick={onGenerate}
                >
                    <CheckCircle size={16} /> Finalize Intelligence
                </button>
            </div>

            {/* THE DYNAMIC ARTIFACT */}
            <motion.div 
                layout
                className="bg-white w-full max-w-[800px] aspect-[1/1.414] shadow-2xl shadow-stone-900/10 rounded-sm overflow-hidden flex flex-col relative"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                {/* Document Header */}
                <div className="h-28 bg-white border-b border-stone-200 flex items-center justify-between px-12 shrink-0">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-bw-navy text-white flex items-center justify-center font-serif font-bold text-2xl rounded-sm">N</div>
                        <div>
                            <div className="text-xs font-bold tracking-[0.2em] text-stone-400 uppercase">Nexus Intelligence</div>
                            <div className="text-xl font-serif font-bold text-stone-900 tracking-tight">
                                {reportType === 'roadmap' && "Strategic Roadmap"}
                                {reportType === 'matchmaking' && "Partner Matchmaking Dossier"}
                                {reportType === 'diligence' && "Deep Due Diligence Report"}
                                {reportType === 'investment' && "Investment Memorandum"}
                            </div>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-[10px] text-red-600 uppercase font-bold tracking-wider mb-1">Confidential Draft</div>
                        <div className="text-xs font-mono text-stone-400">{new Date().toLocaleDateString()}</div>
                    </div>
                </div>

                {/* Document Body */}
                <div className="p-12 flex-1 font-serif text-stone-900 overflow-y-auto custom-scrollbar bg-white">
                    
                    {/* 1. Identity Block */}
                    <div className="mb-10 border-l-4 border-bw-navy pl-6 py-2">
                        <h2 className="text-xs font-sans font-bold text-stone-400 uppercase tracking-widest mb-4">01. Principal Entity</h2>
                        <div className="text-3xl font-bold text-stone-900 mb-2">
                            {params.organizationName || '[Entity Name Undefined]'}
                        </div>
                        <div className="text-lg text-stone-600 italic">
                            {params.organizationType || '[Structure]'} • {params.industry[0] || '[Sector]'}
                        </div>
                    </div>

                    {/* 2. Strategic Mandate */}
                    <div className="mb-10">
                        <h2 className="text-xs font-sans font-bold text-stone-400 uppercase tracking-widest mb-4 pb-2 border-b border-stone-100">02. Strategic Mandate</h2>
                        <div className="grid grid-cols-3 gap-8 mb-6 font-sans">
                            <div>
                                <span className="block text-[10px] font-bold text-stone-400 uppercase">Intent</span>
                                <span className="block text-sm font-bold text-stone-900 mt-1">{params.strategicIntent[0] || '-'}</span>
                            </div>
                            <div>
                                <span className="block text-[10px] font-bold text-stone-400 uppercase">Target Market</span>
                                <span className="block text-sm font-bold text-stone-900 mt-1">{params.country || '-'}</span>
                            </div>
                            <div>
                                <span className="block text-[10px] font-bold text-stone-400 uppercase">Investment Scale</span>
                                <span className="block text-sm font-bold text-stone-900 mt-1">{params.calibration?.constraints?.budgetCap || 'Pending'}</span>
                            </div>
                        </div>
                    </div>

                    {/* 3. DYNAMIC CONTENT BASED ON MODE */}
                    
                    {/* MODE A: MATCHMAKING */}
                    {reportType === 'matchmaking' && (
                        <div className="mb-10 animate-in fade-in slide-in-from-bottom-2">
                            <h2 className="text-xs font-sans font-bold text-stone-400 uppercase tracking-widest mb-4 pb-2 border-b border-stone-100">03. Identified Network Nodes</h2>
                            <div className="space-y-3 font-sans">
                                {['Strategic Partner Alpha', 'Government Agency Beta', 'Logistics Hub Gamma'].map((partner, i) => (
                                    <div key={i} className="p-4 border border-stone-200 rounded-sm flex justify-between items-center bg-stone-50">
                                        <div>
                                            <span className="block font-bold text-stone-900">{partner}</span>
                                            <span className="text-xs text-stone-500">Relevance: High • Capability Match: 94%</span>
                                        </div>
                                        <button className="text-[10px] font-bold text-bw-navy uppercase border border-bw-navy px-3 py-1 rounded-sm hover:bg-bw-navy hover:text-white transition-colors">
                                            View Profile
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* MODE B: ROADMAP */}
                    {reportType === 'roadmap' && (
                        <div className="mb-10 animate-in fade-in slide-in-from-bottom-2">
                            <h2 className="text-xs font-sans font-bold text-stone-400 uppercase tracking-widest mb-4 pb-2 border-b border-stone-100">03. Execution Roadmap</h2>
                            <div className="space-y-4 font-sans border-l-2 border-stone-200 ml-2 pl-6 relative">
                                {['Phase 1: Regulatory Alignment', 'Phase 2: Local Partner Acquisition', 'Phase 3: Capital Deployment', 'Phase 4: Operational Scale'].map((phase, i) => (
                                    <div key={i} className="relative">
                                        <div className="absolute -left-[31px] top-1 w-3 h-3 bg-bw-navy rounded-full border-2 border-white ring-1 ring-stone-200"></div>
                                        <h4 className="font-bold text-stone-900 text-sm">{phase}</h4>
                                        <p className="text-xs text-stone-500 mt-1">Estimated duration: 3-6 months. Key dependencies: Legal Structure validation.</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* MODE C: RISK / DILIGENCE */}
                    {(reportType === 'diligence' || reportType === 'investment') && (
                        <div className="mb-10 animate-in fade-in slide-in-from-bottom-2">
                            <h2 className="text-xs font-sans font-bold text-stone-400 uppercase tracking-widest mb-4 pb-2 border-b border-stone-100">03. Historical Precedent Analysis</h2>
                            <div className="bg-stone-900 text-white p-6 rounded-sm">
                                <div className="flex items-center gap-3 mb-4">
                                    <History className="w-5 h-5 text-bw-gold" />
                                    <h4 className="font-bold text-sm">100-Year Pattern Match</h4>
                                </div>
                                <p className="text-xs text-stone-300 leading-relaxed mb-4">
                                    This strategy has been cross-referenced against 12 similar cases in the archive (1985-2023).
                                </p>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white/10 p-3 rounded-sm">
                                        <span className="block text-[10px] text-stone-400 uppercase">Success Probability</span>
                                        <span className="block text-xl font-bold text-green-400">88%</span>
                                    </div>
                                    <div className="bg-white/10 p-3 rounded-sm">
                                        <span className="block text-[10px] text-stone-400 uppercase">Primary Risk</span>
                                        <span className="block text-sm font-bold text-white mt-1">Regulatory Friction</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                </div>

                {/* Footer */}
                <div className="absolute bottom-0 w-full h-16 bg-white border-t border-stone-200 flex items-center justify-between px-12 text-[10px] text-stone-400 font-sans uppercase tracking-widest">
                    <span>Generated by Nexus Core</span>
                    <span>Confidential</span>
                </div>
            </motion.div>

        </div>

    </div>
  );
};

export default MainCanvas;
