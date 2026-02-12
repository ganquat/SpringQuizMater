import React from 'react';

const StudentDashboard: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-secondary dark:text-gray-100 min-h-screen flex overflow-hidden transition-colors duration-200">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-64 flex-col bg-surface-light dark:bg-surface-dark border-r border-border-light dark:border-border-dark h-screen sticky top-0 z-50">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-forest">
            <span className="material-symbols-outlined font-bold">eco</span>
          </div>
          <span className="text-xl font-black tracking-tight text-secondary dark:text-white">Springreen</span>
        </div>
        <nav className="flex-1 px-0 py-4 flex flex-col gap-1">
          <a href="#" className="sidebar-item-active flex items-center gap-3 px-6 py-3 text-sm font-semibold transition-colors">
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-forest dark:hover:text-primary transition-colors">
            <span className="material-symbols-outlined">school</span>
            My Courses
          </a>
          <a href="#" className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-forest dark:hover:text-primary transition-colors">
            <span className="material-symbols-outlined">quiz</span>
            Quizzes
          </a>
          <a href="#" className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-forest dark:hover:text-primary transition-colors">
            <span className="material-symbols-outlined">emoji_events</span>
            Achievements
          </a>
          <a href="#" className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-forest dark:hover:text-primary transition-colors">
            <span className="material-symbols-outlined">analytics</span>
            Performance
          </a>
        </nav>
        <div className="p-4 border-t border-border-light dark:border-border-dark">
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-forest dark:hover:text-primary transition-colors">
            <span className="material-symbols-outlined">settings</span>
            Settings
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors">
            <span className="material-symbols-outlined">logout</span>
            Logout
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:ml-0 h-screen overflow-y-auto">
        <header className="bg-surface-light dark:bg-surface-dark sticky top-0 z-40 border-b border-border-light dark:border-border-dark px-6 py-3 flex items-center justify-between">
          <button className="md:hidden p-2 text-gray-500">
            <span className="material-symbols-outlined">menu</span>
          </button>
          <div className="hidden md:flex flex-col">
            <h2 className="text-lg font-bold text-secondary dark:text-white">Student Dashboard</h2>
            <span className="text-xs text-gray-500 dark:text-gray-400">Welcome back, Alex</span>
          </div>
          <div className="md:hidden flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-forest text-xs">
              <span className="material-symbols-outlined text-[16px]">eco</span>
            </div>
            <span className="font-bold text-secondary dark:text-white">Springreen</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <span className="material-symbols-outlined text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 text-[18px]">search</span>
              <input type="text" placeholder="Search quizzes..." className="pl-10 pr-4 py-2 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary w-64 transition-all" />
            </div>
            <button className="relative p-2 text-gray-400 hover:text-forest dark:hover:text-primary transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-surface-light dark:border-surface-dark"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-border-light dark:border-border-dark">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-secondary dark:text-white">Alex Morgan</p>
                <p className="text-xs text-gray-500">Student ID: 8832</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-forest text-primary flex items-center justify-center font-bold text-lg border-2 border-primary/20">
                A
              </div>
            </div>
          </div>
        </header>

        <main className="p-6 max-w-7xl mx-auto w-full flex flex-col gap-8">
          {/* Banner */}
          <section className="w-full bg-forest dark:bg-surface-dark rounded-2xl overflow-hidden relative shadow-lg">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2bee7c" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>
            <div className="relative z-10 p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-primary text-xs font-bold mb-4 backdrop-blur-sm border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                  New Features Available
                </div>
                <h1 className="text-2xl md:text-3xl font-black text-white mb-2 leading-tight">Ready to upgrade your skills?</h1>
                <p className="text-gray-300 mb-6 text-sm md:text-base">Take a new assessment today and track your progress towards mastery. New physics and calculus modules have been added.</p>
                <button className="bg-primary hover:bg-primary-dark text-secondary font-bold py-2.5 px-6 rounded-lg transition-transform active:scale-95 shadow-md shadow-primary/20 flex items-center gap-2">
                  <span>Explore New Quizzes</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
              <div className="hidden md:flex w-32 h-32 md:w-48 md:h-48 bg-gradient-to-br from-primary/20 to-transparent rounded-full items-center justify-center relative">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl"></div>
                <span className="material-symbols-outlined text-primary text-[64px] md:text-[80px] drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)]">rocket_launch</span>
              </div>
            </div>
          </section>

          {/* Stats Grid */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard icon="check_circle" label="Completed" value="24" color="blue" />
            <StatCard icon="hourglass_top" label="In Progress" value="3" color="yellow" />
            <StatCard icon="trending_up" label="Avg Score" value="88%" color="green" />
            <StatCard icon="schedule" label="Time Spent" value="12h" color="purple" />
          </section>

          {/* Quizzes Grid */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-secondary dark:text-white">Available Quizzes</h3>
              <div className="flex gap-2">
                <select className="text-xs bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-lg px-3 py-2 focus:ring-primary focus:border-primary text-secondary dark:text-gray-200">
                  <option>All Topics</option>
                  <option>Science</option>
                  <option>Math</option>
                  <option>Literature</option>
                </select>
                <select className="text-xs bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-lg px-3 py-2 focus:ring-primary focus:border-primary text-secondary dark:text-gray-200">
                  <option>Difficulty</option>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-12">
              <QuizCard
                topic="Physics"
                title="Introduction to Thermodynamics"
                description="Learn the basic principles of heat, energy, and work in this comprehensive module."
                duration="45m"
                difficulty="Medium"
                color="blue"
                icon="science"
              />
              <QuizCard
                topic="Math"
                title="Advanced Calculus II"
                description="Master integration techniques and infinite series."
                duration="90m"
                difficulty="Hard"
                color="purple"
                icon="calculate"
              />
              <QuizCard
                topic="Literature"
                title="Shakespearean Plays"
                description="Test your knowledge on Hamlet, Macbeth, and Othello."
                duration="30m"
                difficulty="Easy"
                color="orange"
                icon="menu_book"
              />
              <QuizCard
                topic="Biology"
                title="Cellular Respiration"
                description="Dive deep into the metabolic pathways of cells."
                duration="60m"
                difficulty="Medium"
                color="teal"
                icon="biotech"
              />
               <QuizCard
                topic="Art History"
                title="Renaissance Masters"
                description="Explore the works of Da Vinci, Michelangelo, and Raphael."
                duration="40m"
                difficulty="Easy"
                color="pink"
                icon="palette"
              />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ icon: string; label: string; value: string; color: string }> = ({ icon, label, value, color }) => {
  const colorClasses: Record<string, string> = {
    blue: "bg-blue-50 dark:bg-blue-900/20 text-blue-600",
    yellow: "bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600",
    green: "bg-green-50 dark:bg-green-900/20 text-green-600",
    purple: "bg-purple-50 dark:bg-purple-900/20 text-purple-600",
  };

  return (
    <div className="bg-white dark:bg-surface-dark p-4 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
      <div className="flex items-center gap-3 mb-2">
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          <span className="material-symbols-outlined text-[20px]">{icon}</span>
        </div>
        <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{label}</span>
      </div>
      <p className="text-2xl font-bold text-secondary dark:text-white">{value}</p>
    </div>
  );
};

const QuizCard: React.FC<{ topic: string; title: string; description: string; duration: string; difficulty: string; color: string; icon: string }> = ({
  topic, title, description, duration, difficulty, color, icon
}) => {
  // Mapping simplistic color names to tailwind classes
  const gradients: Record<string, string> = {
    blue: "from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 text-blue-500 dark:text-blue-400",
    purple: "from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 text-purple-500 dark:text-purple-400",
    orange: "from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 text-orange-500 dark:text-orange-400",
    teal: "from-teal-50 to-teal-100 dark:from-teal-900/20 dark:to-teal-800/20 text-teal-500 dark:text-teal-400",
    pink: "from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 text-pink-500 dark:text-pink-400",
  };

  const difficultyColors: Record<string, string> = {
    Easy: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400",
    Medium: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400",
    Hard: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400",
  };

  return (
    <div className="group bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark overflow-hidden hover:shadow-lg hover:border-primary/50 transition-all duration-300 flex flex-col h-full">
      <div className={`h-32 bg-gradient-to-br ${gradients[color].split(' ').slice(0, 4).join(' ')} flex items-center justify-center relative p-4`}>
        <span className={`material-symbols-outlined ${gradients[color].split(' ').slice(4).join(' ')} text-5xl group-hover:scale-110 transition-transform duration-300`}>{icon}</span>
        <div className="absolute top-3 right-3 bg-white/80 dark:bg-black/40 backdrop-blur px-2 py-1 rounded text-[10px] font-bold text-secondary dark:text-gray-200 border border-black/5 dark:border-white/10">
          {topic}
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h4 className="font-bold text-secondary dark:text-white text-lg mb-2 leading-snug">{title}</h4>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">{description}</p>
        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-[10px] font-medium">
            <span className="material-symbols-outlined text-[12px]">schedule</span> {duration}
          </span>
          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-medium ${difficultyColors[difficulty]}`}>
            <span className="material-symbols-outlined text-[12px]">signal_cellular_alt</span> {difficulty}
          </span>
        </div>
        <button className="w-full bg-forest dark:bg-primary/90 text-white dark:text-secondary font-bold py-2.5 rounded-lg text-sm hover:bg-forest/90 dark:hover:bg-primary transition-colors flex items-center justify-center gap-2 group-hover:shadow-md">
          <span>Start Quiz</span>
          <span className="material-symbols-outlined text-[16px]">play_arrow</span>
        </button>
      </div>
    </div>
  );
};

export default StudentDashboard;