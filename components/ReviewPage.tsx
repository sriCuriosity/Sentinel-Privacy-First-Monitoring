import React, { useState, useEffect } from 'react';
import { Alert, AlertStatus, Case, AuditLogEntry } from '../types';
import { CURRENT_USER, MOCK_CAMERAS } from '../constants';
import SyntheticFeed from './SyntheticFeed';
import { generateCaseReport } from '../services/geminiService';
import { Shield, FileText, AlertTriangle, CheckCircle, Eye, EyeOff, XOctagon, Loader2 } from 'lucide-react';

interface Props {
  alert: Alert;
  onBack: () => void;
  onUpdateStatus: (id: string, status: AlertStatus) => void;
  addAuditLog: (log: AuditLogEntry) => void;
}

const ReviewPage: React.FC<Props> = ({ alert, onBack, onUpdateStatus, addAuditLog }) => {
  const camera = MOCK_CAMERAS.find(c => c.id === alert.cameraId) || MOCK_CAMERAS[0];
  const [isPlaying, setIsPlaying] = useState(true);
  const [privacyMode, setPrivacyMode] = useState(true);
  const [notes, setNotes] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedReport, setGeneratedReport] = useState<string | null>(null);

  const togglePrivacy = () => {
    const newMode = !privacyMode;
    setPrivacyMode(newMode);
    addAuditLog({
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      action: newMode ? 'ENABLE_PRIVACY' : 'DISABLE_PRIVACY',
      user: CURRENT_USER.badgeNumber,
      details: `Reviewer toggled privacy mode for Alert ${alert.id}`,
      hash: 'sha256-simulated'
    });
  };

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    const report = await generateCaseReport(alert, notes, CURRENT_USER);
    setGeneratedReport(report);
    setIsGenerating(false);
    
    addAuditLog({
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      action: 'AI_REPORT_GENERATION',
      user: CURRENT_USER.badgeNumber,
      details: `Generated summary using Gemini for Alert ${alert.id}`,
      hash: 'sha256-simulated'
    });
  };

  const confirmCase = () => {
    onUpdateStatus(alert.id, AlertStatus.CONFIRMED);
    addAuditLog({
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      action: 'CONFIRM_CASE',
      user: CURRENT_USER.badgeNumber,
      details: `Confirmed Alert ${alert.id} as valid incident.`,
      hash: 'sha256-simulated'
    });
    onBack();
  };

  const dismissCase = () => {
    onUpdateStatus(alert.id, AlertStatus.DISMISSED);
    addAuditLog({
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      action: 'DISMISS_CASE',
      user: CURRENT_USER.badgeNumber,
      details: `Dismissed Alert ${alert.id} as false positive.`,
      hash: 'sha256-simulated'
    });
    onBack();
  };

  return (
    <div className="h-full flex flex-col space-y-4 p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-700 pb-4">
        <div>
          <button onClick={onBack} className="text-slate-400 hover:text-white text-sm mb-1">&larr; Back to Dashboard</button>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Shield className="text-red-500" />
            Review Incident: {alert.id}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-3 py-1 rounded text-xs font-bold ${alert.severity === 'HIGH' ? 'bg-red-900 text-red-100' : 'bg-yellow-900 text-yellow-100'}`}>
            SEVERITY: {alert.severity}
          </span>
          <span className="text-slate-400 text-sm font-mono">{alert.timestamp}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        {/* Left Col: Video Player */}
        <div className="lg:col-span-2 flex flex-col space-y-4">
          <div className="bg-slate-900 border border-slate-700 rounded-lg p-1 shadow-lg relative group">
             {/* Player Controls */}
             <div className="absolute top-4 right-4 z-10 flex gap-2">
                <button 
                  onClick={togglePrivacy}
                  className={`flex items-center gap-2 px-3 py-1 rounded shadow-sm backdrop-blur-md transition-colors ${privacyMode ? 'bg-emerald-900/80 text-emerald-200' : 'bg-red-900/80 text-red-200 border border-red-500'}`}
                >
                  {privacyMode ? <EyeOff size={16}/> : <Eye size={16}/>}
                  <span className="text-xs font-bold">{privacyMode ? 'PRIVACY ON' : 'PRIVACY OFF (LOGGED)'}</span>
                </button>
             </div>

             <div className="aspect-video w-full bg-black rounded overflow-hidden">
                <SyntheticFeed camera={camera} isPlaying={isPlaying} privacyMode={privacyMode} />
             </div>
             
             <div className="p-3 flex items-center justify-between bg-slate-800 rounded-b">
                <div className="flex gap-4">
                  <button onClick={() => setIsPlaying(!isPlaying)} className="text-white hover:text-blue-400 font-mono text-sm">
                    {isPlaying ? 'PAUSE ||' : 'PLAY >'}
                  </button>
                  <div className="w-64 h-2 bg-slate-700 rounded self-center relative">
                    <div className="absolute left-0 top-0 h-full w-1/3 bg-blue-500 rounded"></div>
                  </div>
                </div>
                <span className="text-slate-400 text-xs font-mono">CAM: {camera.name} | LATENCY: 24ms</span>
             </div>
          </div>

          {/* Incident Metadata */}
          <div className="bg-slate-800 p-4 rounded border border-slate-700">
            <h3 className="text-white font-bold mb-2">Detection Signals (Non-Identifying)</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-900 p-3 rounded">
                <span className="block text-slate-400 text-xs">Primary Trigger</span>
                <span className="text-blue-400 font-mono">{alert.type}</span>
              </div>
              <div className="bg-slate-900 p-3 rounded">
                <span className="block text-slate-400 text-xs">Objects</span>
                <span className="text-slate-200">{alert.detectedObjects.join(', ')}</span>
              </div>
              <div className="bg-slate-900 p-3 rounded col-span-2">
                 <span className="block text-slate-400 text-xs">Automated Description</span>
                 <p className="text-slate-300 italic">{alert.description}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Review Actions */}
        <div className="flex flex-col space-y-4">
          
          {/* Review Form */}
          <div className="bg-slate-800 p-4 rounded border border-slate-700 flex-1 flex flex-col">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <FileText size={18} />
              Officer Verification
            </h3>
            
            <label className="text-slate-400 text-xs uppercase font-bold mb-2">Officer Notes</label>
            <textarea 
              className="w-full bg-slate-900 border border-slate-700 text-slate-200 p-3 rounded mb-4 focus:ring-1 focus:ring-blue-500 outline-none text-sm min-h-[120px]"
              placeholder="Enter observations before confirming case..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            {/* Gemini Integration */}
            <div className="mb-6 p-3 bg-slate-900 rounded border border-slate-700 border-dashed">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-purple-400 font-bold">AI ASSISTANT</span>
                <button 
                  onClick={handleGenerateReport}
                  disabled={isGenerating}
                  className="text-xs bg-purple-900 hover:bg-purple-800 text-purple-200 px-2 py-1 rounded transition-colors flex items-center gap-1"
                >
                  {isGenerating ? <Loader2 className="animate-spin" size={12}/> : null}
                  Draft Report
                </button>
              </div>
              {generatedReport ? (
                <div className="text-xs text-slate-300 font-mono whitespace-pre-wrap max-h-40 overflow-y-auto">
                  {generatedReport}
                </div>
              ) : (
                <p className="text-xs text-slate-500 italic">Generate a formal draft based on your notes and incident data.</p>
              )}
            </div>

            <div className="mt-auto space-y-2">
               <button 
                onClick={confirmCase}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded flex items-center justify-center gap-2 transition-all"
               >
                 <CheckCircle size={18} />
                 CONFIRM INCIDENT
               </button>
               <button 
                onClick={dismissCase}
                className="w-full bg-transparent border border-slate-600 hover:bg-slate-700 text-slate-300 font-bold py-2 rounded flex items-center justify-center gap-2 transition-all"
               >
                 <XOctagon size={18} />
                 DISMISS AS FALSE POSITIVE
               </button>
            </div>
          </div>

          <div className="bg-slate-800 p-4 rounded border border-slate-700">
             <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Review Protocol</h4>
             <ul className="text-xs text-slate-400 space-y-1 list-disc pl-4">
                <li>Verify object nature visually.</li>
                <li>Do NOT unmask privacy filter unless threat is imminent.</li>
                <li>Log all actions.</li>
                <li>Escalation requires Senior Officer approval.</li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewPage;