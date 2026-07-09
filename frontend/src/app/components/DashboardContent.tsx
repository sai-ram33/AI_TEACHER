import { motion } from 'motion/react';
import { Upload, FileText, Brain, TrendingUp } from 'lucide-react';
import CourseCard from './CourseCard';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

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
  { icon: Upload, label: 'Files Uploaded', value: '32', change: '+18%', color: 'from-blue-500 to-cyan-500' },
];

export default function DashboardContent() {
  return (
    <div className="h-full overflow-y-auto p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Welcome back, Student!</h1>
        <p className="text-slate-400">Continue your learning journey with AI-powered assistance</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-purple-500/20 hover:border-purple-500/40 transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs text-green-400 font-medium">{stat.change}</span>
              </div>
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-sm text-slate-400">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-purple-500/20"
      >
        <h2 className="text-xl font-semibold text-white mb-4">Weekly Learning Progress</h2>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={progressData}>
            <defs>
              <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(139, 92, 246, 0.1)" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                border: '1px solid rgba(139, 92, 246, 0.3)',
                borderRadius: '12px',
                color: '#fff'
              }}
            />
            <Area type="monotone" dataKey="hours" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorHours)" />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      <div>
        <h2 className="text-2xl font-semibold text-white mb-6">Continue Learning</h2>
        <div className="grid grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="p-8 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-purple-500/30"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Upload Your Notes for AI Analysis</h3>
            <p className="text-slate-300">Get instant explanations, summaries, and visual diagrams</p>
          </div>
          <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-500/60 transition-all flex items-center gap-3">
            <Upload className="w-5 h-5" />
            Upload PDF
          </button>
        </div>
      </motion.div>
    </div>
  );
}
