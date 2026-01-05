import React from 'react';
import { Alert, AlertStatus, Camera } from '../types';
import { Bell, Map, Activity, ShieldCheck } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface Props {
  alerts: Alert[];
  cameras: Camera[];
  onSelectAlert: (alert: Alert) => void;
}

const Dashboard: React.FC<Props> = ({ alerts, cameras, onSelectAlert }) => {
  const activeAlerts = alerts.filter(a => a.status === AlertStatus.NEW || a.status === AlertStatus.UNDER_REVIEW);
  
  // Mock chart data
  const data = [
    { name: '00:00', events: 2 },
    { name: '04:00', events: 1 },
    { name: '08:00', events: 5 },
    { name: '12:00', events: 8 },
    { name: '16:00', events: 12 },
    { name: '20:00', events: 4 },
  ];

  return (
    <div className="p-6 space-y-6 h-full overflow-y-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat Cards */}
        <div className="bg-slate-800 p-4 rounded border border-slate-700">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm">Active Alerts</p>
              <h3 className="text-2xl font-bold text-white">{activeAlerts.length}</h3>
            </div>
            <Bell className="text-red-500" />
          </div>
        </div>
        <div className="bg-slate-800 p-4 rounded border border-slate-700">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm">Active Cameras</p>
              <h3 className="text-2xl font-bold text-white">{cameras.length}</h3>
            </div>
            <Map className="text-blue-500" />
          </div>
        </div>
        <div className="bg-slate-800 p-4 rounded border border-slate-700">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm">Cases Today</p>
              <h3 className="text-2xl font-bold text-white">12</h3>
            </div>
            <Activity className="text-emerald-500" />
          </div>
        </div>
        <div className="bg-slate-800 p-4 rounded border border-slate-700">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-sm">System Status</p>
              <h3 className="text-xl font-bold text-emerald-400">SECURE</h3>
            </div>
            <ShieldCheck className="text-emerald-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[500px]">
        {/* Map Placeholder */}
        <div className="lg:col-span-2 bg-slate-800 rounded border border-slate-700 p-4 flex flex-col">
          <h3 className="text-white font-bold mb-4">Sector Surveillance Map</h3>
          <div className="flex-1 bg-slate-900 rounded relative overflow-hidden group">
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
              {/* Grid Lines */}
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#334155" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              
              {/* Cameras */}
              {cameras.map(cam => (
                <g key={cam.id} className="cursor-pointer hover:opacity-80 transition-opacity">
                  <circle 
                    cx={cam.coordinates.x} 
                    cy={cam.coordinates.y} 
                    r="2" 
                    fill={cam.status === 'ONLINE' ? '#3b82f6' : '#94a3b8'} 
                    stroke="#1e293b"
                    strokeWidth="0.5"
                  />
                  {/* Pulse for alerts */}
                  {alerts.some(a => a.cameraId === cam.id && a.status === 'NEW') && (
                    <circle cx={cam.coordinates.x} cy={cam.coordinates.y} r="3" fill="none" stroke="#ef4444" strokeWidth="0.5">
                      <animate attributeName="r" from="2" to="5" dur="1.5s" repeatCount="indefinite" />
                      <animate attributeName="opacity" from="1" to="0" dur="1.5s" repeatCount="indefinite" />
                    </circle>
                  )}
                </g>
              ))}
            </svg>
            <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 rounded text-xs text-slate-300">
              Live Map Visualization
            </div>
          </div>
        </div>

        {/* Recent Alerts List */}
        <div className="bg-slate-800 rounded border border-slate-700 p-4 flex flex-col">
          <h3 className="text-white font-bold mb-4 flex items-center justify-between">
            <span>Incoming Flags</span>
            <span className="text-xs bg-red-900 text-red-100 px-2 py-0.5 rounded animate-pulse">LIVE</span>
          </h3>
          <div className="flex-1 overflow-y-auto space-y-3 pr-2">
            {activeAlerts.length === 0 ? (
               <div className="text-center text-slate-500 py-10">No active flags</div>
            ) : (
              activeAlerts.map(alert => (
                <div 
                  key={alert.id} 
                  onClick={() => onSelectAlert(alert)}
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-blue-500 cursor-pointer p-3 rounded transition-all group"
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${alert.severity === 'HIGH' ? 'bg-red-900/50 text-red-200' : 'bg-yellow-900/50 text-yellow-200'}`}>
                      {alert.severity}
                    </span>
                    <span className="text-slate-500 text-[10px]">{alert.timestamp.split('T')[1].substring(0,5)}</span>
                  </div>
                  <h4 className="text-slate-200 text-sm font-semibold group-hover:text-blue-400">{alert.type}</h4>
                  <p className="text-slate-400 text-xs truncate mt-1">{alert.description}</p>
                  <div className="mt-2 text-[10px] text-slate-500 font-mono">
                    CAM: {alert.cameraId}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      
      {/* Analytics */}
      <div className="bg-slate-800 p-4 rounded border border-slate-700 h-64">
        <h3 className="text-white font-bold mb-4">Event Frequency (24h)</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }} 
              itemStyle={{ color: '#3b82f6' }}
            />
            <Bar dataKey="events" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;