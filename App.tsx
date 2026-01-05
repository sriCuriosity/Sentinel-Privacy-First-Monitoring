import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, AlertCircle, FileStack, Settings, Lock } from 'lucide-react';
import Dashboard from './components/Dashboard';
import ReviewPage from './components/ReviewPage';
import { Alert, AlertStatus, AuditLogEntry } from './types';
import { MOCK_CAMERAS, INITIAL_ALERTS, LEGAL_DISCLAIMER } from './constants';

const AppShell: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [alerts, setAlerts] = useState<Alert[]>(INITIAL_ALERTS);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);

  const activeAlert = alerts.find(a => a.id === selectedAlertId);

  const handleSelectAlert = (alert: Alert) => {
    setSelectedAlertId(alert.id);
    navigate('/review');
  };

  const handleUpdateStatus = (id: string, status: AlertStatus) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  const addAuditLog = (log: AuditLogEntry) => {
    setAuditLogs(prev => [log, ...prev]);
  };

  return (
    <div className="flex h-screen bg-gov-900 text-slate-200 font-sans">
      {/* Sidebar */}
      <aside className="w-16 lg:w-64 bg-slate-900 border-r border-slate-700 flex flex-col">
        <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-700">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center shrink-0">
            <Lock size={16} className="text-white" />
          </div>
          <span className="ml-3 font-bold text-lg hidden lg:block tracking-tight text-white">SENTINEL</span>
        </div>

        <nav className="flex-1 py-6 space-y-1 px-2">
          <NavItem to="/" icon={<LayoutDashboard size={20} />} label="Live Dashboard" active={location.pathname === '/'} />
          <NavItem to="/cases" icon={<FileStack size={20} />} label="Case Files" active={location.pathname === '/cases'} />
          <NavItem to="/admin" icon={<Settings size={20} />} label="Admin & Audit" active={location.pathname === '/admin'} />
        </nav>

        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">
               JD
             </div>
             <div className="hidden lg:block overflow-hidden">
               <p className="text-sm font-bold text-white truncate">Ofc. J. Doe</p>
               <p className="text-xs text-slate-400 truncate">ID: 8821-X</p>
             </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Legal Banner */}
        <div className="bg-yellow-900/30 border-b border-yellow-900/50 text-yellow-500 text-xs px-4 py-1 text-center font-mono uppercase tracking-wider">
          {LEGAL_DISCLAIMER}
        </div>

        <Routes>
          <Route path="/" element={
            <Dashboard 
              alerts={alerts} 
              cameras={MOCK_CAMERAS} 
              onSelectAlert={handleSelectAlert} 
            />
          } />
          <Route path="/review" element={
            activeAlert ? (
              <ReviewPage 
                alert={activeAlert} 
                onBack={() => navigate('/')} 
                onUpdateStatus={handleUpdateStatus}
                addAuditLog={addAuditLog}
              />
            ) : <Navigate to="/" />
          } />
          <Route path="/cases" element={
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4 text-white">Case Files</h2>
              <div className="bg-slate-800 rounded border border-slate-700 overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-900 text-slate-400 font-mono uppercase text-xs">
                    <tr>
                      <th className="p-4">Case ID</th>
                      <th className="p-4">Date</th>
                      <th className="p-4">Type</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    {alerts.filter(a => a.status === AlertStatus.CONFIRMED).map(alert => (
                      <tr key={alert.id} className="hover:bg-slate-700/50">
                         <td className="p-4 font-mono text-blue-400">{alert.id}</td>
                         <td className="p-4 text-slate-300">{alert.timestamp.split('T')[0]}</td>
                         <td className="p-4 text-slate-300">{alert.type}</td>
                         <td className="p-4"><span className="bg-green-900 text-green-200 px-2 py-1 rounded text-xs font-bold">CONFIRMED</span></td>
                      </tr>
                    ))}
                    {alerts.filter(a => a.status === AlertStatus.CONFIRMED).length === 0 && (
                      <tr><td colSpan={4} className="p-8 text-center text-slate-500">No confirmed cases yet.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          } />
          <Route path="/admin" element={
             <div className="p-6">
                <h2 className="text-2xl font-bold mb-4 text-white">System Audit Log</h2>
                <div className="bg-slate-800 rounded border border-slate-700 overflow-hidden font-mono text-xs">
                  <table className="w-full text-left">
                    <thead className="bg-slate-900 text-slate-400 uppercase">
                       <tr>
                         <th className="p-3">Time</th>
                         <th className="p-3">User</th>
                         <th className="p-3">Action</th>
                         <th className="p-3">Details</th>
                         <th className="p-3">Hash</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                       {auditLogs.map(log => (
                         <tr key={log.id} className="hover:bg-slate-700/50">
                           <td className="p-3 text-slate-400">{log.timestamp.split('T')[1].split('.')[0]}</td>
                           <td className="p-3 text-blue-400">{log.user}</td>
                           <td className="p-3 font-bold text-slate-200">{log.action}</td>
                           <td className="p-3 text-slate-300">{log.details}</td>
                           <td className="p-3 text-slate-600 truncate max-w-[100px]">{log.hash}</td>
                         </tr>
                       ))}
                       {auditLogs.length === 0 && (
                         <tr><td colSpan={5} className="p-8 text-center text-slate-500">No recent actions logged.</td></tr>
                       )}
                    </tbody>
                  </table>
                </div>
             </div>
          } />
        </Routes>
      </main>
    </div>
  );
};

const NavItem: React.FC<{ to: string, icon: React.ReactNode, label: string, active: boolean }> = ({ to, icon, label, active }) => {
  const navigate = useNavigate();
  return (
    <div 
      onClick={() => navigate(to)}
      className={`flex items-center gap-3 px-3 py-3 rounded-lg cursor-pointer transition-colors mb-1 ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
    >
      {icon}
      <span className="hidden lg:block font-medium text-sm">{label}</span>
    </div>
  );
}

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppShell />
    </HashRouter>
  );
};

export default App;