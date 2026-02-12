import React from 'react';
import { QuestionSet } from '../types';

const recentSets: QuestionSet[] = [
  { id: '#PHY-2023', title: 'Physics Mid-Term Exam', questions: 45, duration: '60m', updated: '2h ago', status: 'Active', icon: 'science', bgClass: 'bg-blue-50 dark:bg-blue-900/20', textClass: 'text-blue-600 dark:text-blue-400' },
  { id: '#CAL-101', title: 'Calculus 101 - Finals', questions: 12, duration: '90m', updated: 'yesterday', status: 'Draft', icon: 'calculate', bgClass: 'bg-purple-50 dark:bg-purple-900/20', textClass: 'text-purple-600 dark:text-purple-400' },
  { id: '#ENG-LIT', title: 'English Literature - Quiz 3', questions: 20, duration: '30m', updated: 'Oct 24', status: 'Active', icon: 'menu_book', bgClass: 'bg-orange-50 dark:bg-orange-900/20', textClass: 'text-orange-600 dark:text-orange-400' },
  { id: '#BIO-101', title: 'Intro to Biology', questions: 50, duration: '60m', updated: 'Sep 12', status: 'Archived', icon: 'biotech', bgClass: 'bg-teal-50 dark:bg-teal-900/20', textClass: 'text-teal-600 dark:text-teal-400' },
];

const QuestionBank: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-secondary dark:text-gray-100 min-h-screen flex overflow-hidden transition-colors duration-200">
      {/* Sidebar - Desktop */}
      <aside className="w-64 bg-surface-light dark:bg-surface-dark border-r border-border-light dark:border-border-dark flex-col hidden md:flex sticky top-0 h-screen z-40">
        <div className="h-16 flex items-center px-6 border-b border-border-light dark:border-border-dark">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-forest font-bold text-lg">S</div>
            <span className="font-bold text-lg tracking-tight text-forest dark:text-primary">Springreen</span>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-500 hover:bg-gray-50 dark:hover:bg-surface-dark/50 hover:text-forest dark:text-gray-400 dark:hover:text-primary transition-colors group">
            <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">dashboard</span>
            <span className="font-medium">Dashboard</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-forest dark:text-primary font-bold">
            <span className="material-symbols-outlined text-[22px] fill-1">quiz</span>
            <span>Question Bank</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-500 hover:bg-gray-50 dark:hover:bg-surface-dark/50 hover:text-forest dark:text-gray-400 dark:hover:text-primary transition-colors group">
            <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">groups</span>
            <span className="font-medium">Students</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-500 hover:bg-gray-50 dark:hover:bg-surface-dark/50 hover:text-forest dark:text-gray-400 dark:hover:text-primary transition-colors group">
            <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">analytics</span>
            <span className="font-medium">Reports</span>
          </a>
          <div className="pt-4 mt-4 border-t border-border-light dark:border-border-dark">
            <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">System</p>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-500 hover:bg-gray-50 dark:hover:bg-surface-dark/50 hover:text-forest dark:text-gray-400 dark:hover:text-primary transition-colors group">
              <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">settings</span>
              <span className="font-medium">Settings</span>
            </a>
          </div>
        </nav>
        <div className="p-4 border-t border-border-light dark:border-border-dark">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-forest text-white flex items-center justify-center font-bold">JD</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-secondary dark:text-white truncate">John Doe</p>
              <p className="text-xs text-gray-500 truncate">Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark flex items-center justify-between px-8 z-30 shrink-0">
          <h1 className="text-2xl font-bold text-secondary dark:text-white">Question Bank</h1>
          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-[20px]">search</span>
              <input type="text" placeholder="Search questions..." className="pl-10 pr-4 py-2 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-64 transition-all" />
            </div>
            <button className="relative p-2 text-gray-500 hover:text-forest dark:text-gray-400 dark:hover:text-primary transition-colors rounded-full hover:bg-gray-100 dark:hover:bg-surface-dark/80">
              <span className="material-symbols-outlined text-[22px]">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-surface-light dark:border-surface-dark"></span>
            </button>
            <button className="flex items-center justify-center bg-primary hover:bg-primary-dark text-secondary text-sm font-bold h-10 px-5 rounded-lg shadow-sm hover:shadow-md active:scale-95 transition-all">
              <span className="material-symbols-outlined text-[20px] mr-2">add</span>
              <span>New Quiz</span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 bg-background-light dark:bg-background-dark">
          <div className="max-w-7xl mx-auto space-y-8">
            <section>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-secondary dark:text-white">Import Questions</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Easily upload bulk questions using CSV or Excel templates.</p>
                </div>
                <button className="text-sm font-medium text-forest dark:text-primary hover:underline flex items-center gap-1">
                  <span className="material-symbols-outlined text-[18px]">download</span>
                  Download Template
                </button>
              </div>
              <div className="group relative flex flex-col items-center justify-center w-full h-64 rounded-2xl border-2 border-dashed border-forest/40 dark:border-primary/40 bg-white dark:bg-surface-dark hover:bg-primary/5 dark:hover:bg-primary/5 hover:border-primary transition-all cursor-pointer overflow-hidden shadow-sm hover:shadow-md">
                <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                <div className="bg-primary/20 dark:bg-primary/10 p-5 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-primary/30">
                  <span className="material-symbols-outlined text-forest dark:text-primary text-[40px]">cloud_upload</span>
                </div>
                <h3 className="text-lg font-bold text-forest dark:text-primary mb-2">
                  Drag & Drop files here
                </h3>
                <p className="text-sm text-gray-400 dark:text-gray-500 text-center mb-1">
                  Supports CSV, XLS, XLSX formats
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500/80">Maximum file size: 10MB</p>
                {/* Decorative corners */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary rounded-tl-xl m-4 opacity-30 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary rounded-tr-xl m-4 opacity-30 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary rounded-bl-xl m-4 opacity-30 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary rounded-br-xl m-4 opacity-30 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-secondary dark:text-white">Recent Question Sets</h3>
                <div className="flex items-center gap-3">
                  <div className="flex bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-lg p-1">
                    <button className="p-1.5 rounded bg-gray-100 dark:bg-surface-light/10 text-secondary dark:text-white shadow-sm">
                      <span className="material-symbols-outlined text-[20px]">grid_view</span>
                    </button>
                    <button className="p-1.5 rounded text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                      <span className="material-symbols-outlined text-[20px]">list</span>
                    </button>
                  </div>
                  <button className="text-sm font-semibold text-forest dark:text-primary hover:underline ml-2">View All</button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {recentSets.map((set) => (
                  <QuestionSetCard key={set.id} set={set} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

const QuestionSetCard: React.FC<{ set: QuestionSet }> = ({ set }) => {
  const statusColors = {
    Active: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    Draft: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    Archived: "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300",
  };
  const statusDot = {
    Active: "bg-green-500",
    Draft: "bg-yellow-500",
    Archived: "bg-gray-500",
  };

  return (
    <div className="bg-white dark:bg-surface-dark p-5 rounded-xl shadow-sm border border-border-light dark:border-border-dark flex flex-col hover:shadow-md transition-shadow group relative">
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400">
          <span className="material-symbols-outlined text-[20px]">more_vert</span>
        </button>
      </div>
      <div className="flex items-center gap-4 mb-4">
        <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 ${set.bgClass} ${set.textClass}`}>
          <span className="material-symbols-outlined text-[24px]">{set.icon}</span>
        </div>
        <div>
          <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold mb-1 ${statusColors[set.status]}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${statusDot[set.status]}`}></span> {set.status}
          </span>
          <p className="text-xs text-gray-400">ID: {set.id}</p>
        </div>
      </div>
      <h4 className="text-base font-bold text-secondary dark:text-gray-100 mb-2 truncate" title={set.title}>{set.title}</h4>
      <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mb-4 gap-4">
        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">format_list_numbered</span> {set.questions} Qs</span>
        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">schedule</span> {set.duration}</span>
      </div>
      <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center">
        <span className="text-[11px] text-gray-400">Updated {set.updated}</span>
        <button className="text-xs font-bold text-forest dark:text-primary hover:text-primary-dark">{set.status === 'Archived' ? 'Restore' : 'Edit Set'}</button>
      </div>
    </div>
  );
};

export default QuestionBank;