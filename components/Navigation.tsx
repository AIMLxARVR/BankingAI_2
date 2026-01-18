
import React from 'react';

const sections = [
  { id: 'overview', label: 'Executive Overview' },
  { id: 'legislation', label: 'AI Legislation Support' },
  { id: 'solutions-services', label: 'Solutions & Services' },
  { id: 'insights-dashboard', label: 'Analytics & Reasoning' },
  { id: 'ocr-parser', label: 'OCR & Verification Engine' },
  { id: 'operational-ai', label: 'Operational AI Flow' },
  { id: 'payments', label: 'Payments & Trade' },
  { id: 'cyber-security', label: 'Deep Tech & Security' },
  { id: 'architecture', label: 'Core Architecture' },
  { id: 'roadmap', label: '3-Year Roadmap' }
];

export const Navigation: React.FC = () => {
  return (
    <nav className="hidden lg:block sticky top-8 w-64 pr-8 border-r border-slate-200 h-fit max-h-[calc(100vh-4rem)] overflow-y-auto">
      <div className="space-y-1">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Board Navigation</p>
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="block py-2 text-sm text-slate-600 hover:text-blue-700 hover:translate-x-1 transition-all"
          >
            {section.label}
          </a>
        ))}
      </div>
    </nav>
  );
};
