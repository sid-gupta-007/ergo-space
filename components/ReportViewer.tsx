import React from 'react';
import ReactMarkdown from 'react-markdown';
import { FileText, Award, CheckCircle2, Sparkles } from 'lucide-react';

interface ReportViewerProps {
  report: string;
}

export const ReportViewer: React.FC<ReportViewerProps> = ({ report }) => {
  const scoreMatch = report.match(/(?:rate|score|rating).*?(\d+(?:\.\d+)?)\s*\/\s*10/i);
  const score = scoreMatch ? parseFloat(scoreMatch[1]) : null;

  return (
    <>
      <style>
        {`
          @keyframes slideUpFade {
            0% { opacity: 0; transform: translateY(40px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-slide-up-fade {
            animation: slideUpFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
        `}
      </style>
      <div className="h-full bg-violet-950/40 backdrop-blur-xl rounded-[2rem] border border-violet-800/30 overflow-hidden shadow-2xl animate-slide-up-fade">
        <div className="border-b border-white/5 px-8 py-6 flex flex-wrap items-center justify-between gap-4 bg-violet-900/40">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-violet-700/50 rounded-2xl shadow-inner border border-violet-500/30">
               <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-white text-xl tracking-tight">Analysis Report</h2>
              <p className="text-sm text-violet-300">AI-Generated Assessment</p>
            </div>
          </div>
          
          {score !== null && (
            <div className={`flex items-center gap-3 px-5 py-3 rounded-2xl border backdrop-blur-sm ${
              score >= 7 
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' 
                : score >= 4 
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-300' 
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}>
              <Award className="w-6 h-6" />
              <div className="flex flex-col items-end leading-none">
                <span className="text-[10px] uppercase font-bold opacity-80 tracking-wider">Productivity Score</span>
                <span className="text-xl font-bold">
                  {score}<span className="text-sm opacity-60 font-medium">/10</span>
                </span>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-8 sm:p-12">
          <div className="prose prose-invert prose-xl max-w-none">
            <ReactMarkdown
              components={{
                // H1: Main Section Headers
                h1: ({node, ...props}) => (
                  <h3 
                    className="text-3xl sm:text-4xl font-bold text-white mb-10 pb-6 border-b border-white/10 tracking-tight" 
                    {...props} 
                  />
                ),
                // H2: Subsections
                h2: ({node, ...props}) => (
                  <h4 
                    className="text-2xl font-bold text-cyan-200 mt-12 mb-6 flex items-center gap-3" 
                    {...props} 
                  />
                ),
                // H3: Minor Sections
                h3: ({node, ...props}) => (
                  <h5 
                    className="text-xl font-bold text-violet-200 mt-8 mb-4" 
                    {...props} 
                  />
                ),
                // Lists with hover effects
                ul: ({node, ...props}) => <ul className="space-y-4 my-8 pl-2" {...props} />,
                li: ({node, ...props}) => (
                  <li className="flex gap-4 items-start pl-4 p-3 -ml-4 rounded-xl hover:bg-white/5 hover:scale-[1.01] transition-all duration-200 group cursor-default" {...props}>
                    <div className="mt-1.5 shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-violet-500/20 border border-violet-400/30 group-hover:bg-cyan-500/20 group-hover:border-cyan-400/50 transition-colors">
                      <Sparkles className="w-3.5 h-3.5 text-violet-300 group-hover:text-cyan-300 transition-colors" />
                    </div>
                    <span className="text-slate-200 leading-relaxed text-lg group-hover:text-white transition-colors">{props.children}</span>
                  </li>
                ),
                // Strong/Bold: Glow effect for important words
                strong: ({node, ...props}) => (
                  <strong 
                    className="font-bold text-fuchsia-300 drop-shadow-[0_0_8px_rgba(232,121,249,0.4)]" 
                    {...props} 
                  />
                ),
                // Paragraphs: Larger text, subtle hover highlight
                p: ({node, ...props}) => (
                  <p 
                    className="text-slate-300 leading-9 mb-8 font-normal tracking-wide text-lg hover:text-white transition-colors duration-300" 
                    {...props} 
                  />
                ),
                // Links
                a: ({node, ...props}) => (
                  <a 
                    className="text-cyan-300 hover:text-cyan-100 underline decoration-cyan-500/50 underline-offset-4 transition-colors" 
                    {...props} 
                  />
                ),
              }}
            >
              {report}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </>
  );
};