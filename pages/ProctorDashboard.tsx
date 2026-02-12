import React from 'react';
import { Student } from '../types';

const students: Student[] = [
  { id: '4421', name: 'Alex M.', exam: 'Physics 101', status: 'Online', statusColor: 'green' },
  { id: '9928', name: 'Sarah J.', exam: 'Calculus II', status: 'Focus Lost', statusColor: 'red' },
  { id: '1102', name: 'Michael B.', exam: 'History Final', status: 'Online', statusColor: 'green' },
  { id: '3381', name: 'Jessica T.', exam: 'Chem Lab', status: 'Offline', statusColor: 'gray' },
  { id: '5592', name: 'David L.', exam: 'Physics 101', status: 'Audio', statusColor: 'amber' },
  { id: '2210', name: 'Emily R.', exam: 'Eng Lit.', status: 'Online', statusColor: 'green' },
];

const ProctorDashboard: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-secondary dark:text-gray-100 min-h-screen flex flex-col overflow-x-hidden">
      {/* Mobile Status Bar Simulation */}
      <div className="h-12 w-full bg-surface-light dark:bg-surface-dark sticky top-0 z-50 flex items-center justify-between px-6 border-b border-border-light dark:border-border-dark shadow-sm">
        <div className="text-xs font-bold w-1/3">9:41</div>
        <div className="w-1/3 flex justify-center">
          <div className="h-1.5 w-20 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
        </div>
        <div className="w-1/3 flex justify-end gap-1.5 text-xs text-secondary dark:text-gray-300">
          <span className="material-symbols-outlined text-[16px]">signal_cellular_alt</span>
          <span className="material-symbols-outlined text-[16px]">wifi</span>
          <span className="material-symbols-outlined text-[16px]">battery_full</span>
        </div>
      </div>

      <header className="bg-surface-light dark:bg-surface-dark px-4 py-4 pb-0 z-40">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <button className="lg:hidden p-1 -ml-1 text-gray-500">
              <span className="material-symbols-outlined">menu</span>
            </button>
            <h1 className="text-xl font-black tracking-tight text-secondary dark:text-white">Live Monitoring</h1>
          </div>
          <button className="flex items-center justify-center bg-primary hover:bg-primary-dark text-secondary text-xs font-bold h-8 px-3 rounded-lg shadow-sm active:scale-95 transition-all">
            <span className="material-symbols-outlined text-[16px] mr-1">add</span>
            <span>New Quiz</span>
          </button>
        </div>
        <nav className="flex border-b border-border-light dark:border-border-dark gap-6 overflow-x-auto hide-scrollbar">
          <a href="#" className="pb-3 text-sm font-bold text-forest dark:text-primary border-b-2 border-forest dark:border-primary relative top-[1px] whitespace-nowrap">
            Live Sessions
          </a>
          <a href="#" className="pb-3 text-sm font-medium text-gray-500 hover:text-forest dark:text-gray-400 dark:hover:text-primary transition-colors whitespace-nowrap">
            Review Pending
          </a>
          <a href="#" className="pb-3 text-sm font-medium text-gray-500 hover:text-forest dark:text-gray-400 dark:hover:text-primary transition-colors whitespace-nowrap">
            Completed
          </a>
        </nav>
      </header>

      <main className="flex-1 flex flex-col p-4 gap-5 max-w-xl mx-auto w-full pb-24">
        {/* Stats Section */}
        <section className="grid grid-cols-3 gap-3">
          <div className="bg-white dark:bg-surface-dark p-3 rounded-xl border border-border-light dark:border-border-dark shadow-sm flex flex-col items-center justify-center text-center">
            <span className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider mb-1">Active</span>
            <div className="text-xl md:text-2xl font-black text-secondary dark:text-white">124</div>
            <div className="flex items-center text-[10px] text-green-600 font-bold mt-1">
              <span className="material-symbols-outlined text-[12px] mr-0.5">trending_up</span> +12%
            </div>
          </div>
          <div className="bg-white dark:bg-surface-dark p-3 rounded-xl border border-red-100 dark:border-red-900/30 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-8 h-8 bg-red-500/10 rounded-bl-full"></div>
            <span className="text-[10px] md:text-xs text-red-500 dark:text-red-400 font-bold uppercase tracking-wider mb-1">Issues</span>
            <div className="text-xl md:text-2xl font-black text-red-600 dark:text-red-400">8</div>
            <div className="flex items-center text-[10px] text-red-500 font-bold mt-1">
              <span className="material-symbols-outlined text-[12px] mr-0.5">priority_high</span> Attention
            </div>
          </div>
          <div className="bg-white dark:bg-surface-dark p-3 rounded-xl border border-border-light dark:border-border-dark shadow-sm flex flex-col items-center justify-center text-center">
            <span className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider mb-1">Resolved</span>
            <div className="text-xl md:text-2xl font-black text-secondary dark:text-white">42</div>
            <div className="flex items-center text-[10px] text-gray-400 font-medium mt-1">
              Today
            </div>
          </div>
        </section>

        {/* Sessions Table */}
        <section className="flex flex-col bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark shadow-sm overflow-hidden">
          <div className="p-3 border-b border-border-light dark:border-border-dark flex justify-between items-center bg-gray-50/50 dark:bg-surface-dark/50">
            <h2 className="text-sm font-bold text-secondary dark:text-white">Current Sessions</h2>
            <div className="flex gap-2">
              <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-surface-light/10 rounded-md text-gray-500">
                <span className="material-symbols-outlined text-[18px]">search</span>
              </button>
              <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-surface-light/10 rounded-md text-gray-500">
                <span className="material-symbols-outlined text-[18px]">filter_list</span>
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-[11px] uppercase tracking-wide text-gray-400 border-b border-border-light dark:border-border-dark bg-gray-50 dark:bg-surface-dark">
                  <th className="p-3 font-semibold">Student</th>
                  <th className="p-3 font-semibold">Exam</th>
                  <th className="p-3 font-semibold">Status</th>
                  <th className="p-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-border-light dark:divide-border-dark">
                {students.map((student) => (
                  <tr key={student.id} className={`group hover:bg-gray-50 dark:hover:bg-white/5 transition-colors ${student.status === 'Focus Lost' ? 'bg-red-50/30 dark:bg-red-900/5' : ''}`}>
                    <td className="p-3">
                      <div className="font-bold text-secondary dark:text-gray-100">{student.name}</div>
                      <div className="text-[10px] text-gray-400">ID: {student.id}</div>
                    </td>
                    <td className="p-3 text-gray-600 dark:text-gray-300 whitespace-nowrap">{student.exam}</td>
                    <td className="p-3">
                      {getStatusBadge(student.status)}
                    </td>
                    <td className="p-3 text-right">
                      <button className={`p-1.5 transition-colors rounded-md ${student.status === 'Focus Lost' ? 'text-red-500 hover:text-red-600 bg-red-100 dark:bg-red-900/20' : 'text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'}`}>
                        <span className={`material-symbols-outlined text-[18px] ${student.status === 'Focus Lost' ? 'fill-current' : ''}`}>flag</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-3 border-t border-border-light dark:border-border-dark bg-gray-50 dark:bg-surface-dark flex justify-between items-center text-xs text-gray-500">
            <span>Showing 6 of 124 students</span>
            <div className="flex gap-1">
              <button className="w-6 h-6 flex items-center justify-center rounded border border-gray-300 bg-white hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:hover:bg-gray-700 disabled:opacity-50">
                <span className="material-symbols-outlined text-[14px]">chevron_left</span>
              </button>
              <button className="w-6 h-6 flex items-center justify-center rounded border border-gray-300 bg-white hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:hover:bg-gray-700">
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 w-full bg-white dark:bg-surface-dark border-t border-border-light dark:border-border-dark py-2 px-6 pb-6 z-50 flex justify-between items-center text-xs font-medium text-gray-400">
        <button className="flex flex-col items-center gap-1 group w-16 text-forest dark:text-primary">
          <span className="material-symbols-outlined fill-current text-[24px]">dashboard</span>
          <span>Monitor</span>
        </button>
        <button className="flex flex-col items-center gap-1 group w-16 hover:text-forest dark:hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-[24px]">quiz</span>
          <span>Bank</span>
        </button>
        <button className="flex flex-col items-center gap-1 group w-16 hover:text-forest dark:hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-[24px]">groups</span>
          <span>Students</span>
        </button>
        <button className="flex flex-col items-center gap-1 group w-16 hover:text-forest dark:hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-[24px]">settings</span>
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
};

// Helper for status badges
const getStatusBadge = (status: string) => {
  switch (status) {
    case 'Online':
      return (
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> Online
        </span>
      );
    case 'Focus Lost':
      return (
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border border-red-200 dark:border-red-800">
          <span className="material-symbols-outlined text-[10px]">warning</span> Focus Lost
        </span>
      );
    case 'Offline':
      return (
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span> Offline
        </span>
      );
    case 'Audio':
      return (
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
          <span className="material-symbols-outlined text-[10px]">mic</span> Audio
        </span>
      );
    default:
      return null;
  }
};

export default ProctorDashboard;