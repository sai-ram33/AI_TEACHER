import { motion } from 'motion/react';
import { Upload, FileText, Brain, TrendingUp, Target, Flame } from 'lucide-react';
import CourseCard from './CourseCard';
import HeroSection from './HeroSection';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DashboardMainProps {
  onStartChat?: () => void;
}

const progressData = [
  { name: 'Mon', hours: 2.5 },
  { name: 'Tue', hours: 3.2 },
  { name: 'Wed', hours: 2.8 },
  { name: 'Thu', hours: 4.1 },
  { name: 'Fri', hours: 3.5 },
  { name: 'Sat', hours: 5.2 },
  { name: 'Sun', hours: 4.8 },
];

const courses = [
  { title: 'Machine Learning Fundamentals', progress: 68, duration: '8 weeks', lessons: 42, color: 'from-blue-500 to-cyan-500' },
  { title: 'Data Structures & Algorithms', progress: 45, duration: '12 weeks', lessons: 56, color: 'from-purple-500 to-pink-500' },
  { title: 'Web Development Bootcamp', progress: 82, duration: '10 weeks', lessons: 38, color: 'from-green-500 to-emerald-500' },
];

const stats = [
  { icon: Brain, label: 'AI Sessions', value: '124', change: '+12%', color: 'from-indigo-500 to-purple-500' },
  { icon: FileText, label: 'Notes Analyzed', value: '48', change: '+8%', color: 'from-purple-500 to-pink-500' },
  { icon: TrendingUp, label: 'Quiz Score', value: '92%', change: '+5%', color: 'from-green-500 to-emerald-500' },
  { icon: Target, label: 'Goals Achieved', value: '15', change: '+18%', color: 'from-blue-500 to-cyan-500' },
];

export default function DashboardMain({ onStartChat }: DashboardMainProps) {
  const isDark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
  return (
    <div className={`h-full overflow-y-auto ${isDark ? 'bg-[#071026] text-zinc-100' : ''}`}>
      <HeroSection onStartChat={onStartChat} />

      <div className="px-8 py-8 space-y-8">
        <div className="grid grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-5 rounded-2xl ${isDark ? 'bg-[#071026] border border-zinc-700 hover:border-zinc-600' : 'bg-white border border-slate-200 hover:border-indigo-200 hover:shadow-md'} transition-all cursor-pointer`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg shadow-indigo-500/20`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span className={`${isDark ? 'text-xs font-medium text-emerald-300 bg-emerald-900/30 px-2 py-1 rounded-full' : 'text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full'}`}>{stat.change}</span>
                </div>
                <p className={`text-2xl font-bold ${isDark ? 'text-zinc-200' : 'text-slate-900'} mb-1`}>{stat.value}</p>
                <p className={`text-sm ${isDark ? 'text-zinc-300' : 'text-slate-500'}`}>{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-6"
        >
          <div className={`flex-1 p-6 rounded-2xl ${isDark ? 'bg-[#071026] border border-zinc-700' : 'bg-white border border-slate-200'} shadow-sm`}>
            <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>Weekly Learning Hours</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={progressData}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#0f1724' : '#e2e8f0'} />
                <XAxis dataKey="name" stroke={isDark ? '#94a3b8' : '#64748b'} style={{ fontSize: '12px' }} />
                <YAxis stroke={isDark ? '#94a3b8' : '#64748b'} style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#0b1220' : '#ffffff',
                    border: isDark ? '1px solid #263244' : '1px solid #e2e8f0',
                    borderRadius: '12px',
                    boxShadow: isDark ? '0 6px 18px -6px rgba(0,0,0,0.6)' : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Area type="monotone" dataKey="hours" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorHours)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className={`w-64 p-6 rounded-2xl ${isDark ? 'bg-[#071026] border border-zinc-700' : 'bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200'}`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 shadow-lg">
                <Flame className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className={`${isDark ? 'text-zinc-300' : 'text-sm text-slate-600'}`}>Daily Streak</h4>
                <p className={`text-3xl font-bold ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>7</p>
              </div>
            </div>
            <p className={`${isDark ? 'text-zinc-300' : 'text-sm text-slate-600'}`}>Keep it up! You're doing amazing!</p>
            <div className="mt-4 grid grid-cols-7 gap-1">
              {[...Array(7)].map((_, i) => (
                <div key={i} className={`w-full aspect-square rounded ${isDark ? 'bg-gradient-to-br from-orange-700 to-red-700/80' : 'bg-gradient-to-br from-orange-400 to-red-500'}`} />
              ))}
            </div>
          </motion.div>
        </motion.div>

        <div>
          <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>Continue Learning</h2>
          <div className="grid grid-cols-3 gap-6">
            {courses.map((course, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <CourseCard {...course} />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className={`p-8 rounded-2xl ${isDark ? 'bg-[#071026] border border-zinc-700' : 'bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 border border-indigo-200'}`}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className={`text-2xl font-bold mb-2 ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>Upload Your Notes for AI Analysis</h3>
              <p className={`${isDark ? 'text-zinc-300' : 'text-slate-600'}`}>Get instant explanations, summaries, and visual diagrams</p>
            </div>
            <button className={`px-8 py-4 rounded-xl ${isDark ? 'bg-gradient-to-r from-indigo-700 to-purple-700 text-white shadow-lg shadow-indigo-900/40' : 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40'} transition-all flex items-center gap-3`}>
              <Upload className="w-5 h-5" />
              Upload PDF
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
