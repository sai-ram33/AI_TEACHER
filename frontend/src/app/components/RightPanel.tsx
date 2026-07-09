import { motion } from 'motion/react';
import { FileText, Download, Calendar, Zap, Star } from 'lucide-react';

const recommendations = [
  { title: 'Complete Python Module 3', type: 'Recommended', priority: 'high' },
  { title: 'Review Linear Algebra Notes', type: 'Due Soon', priority: 'medium' },
  { title: 'Practice Data Structures Quiz', type: 'Suggested', priority: 'low' },
];

const recentNotes = [
  { title: 'Machine Learning Basics', date: '2 hours ago', pages: 12 },
  { title: 'Calculus Chapter 5', date: '1 day ago', pages: 8 },
  { title: 'Physics - Thermodynamics', date: '3 days ago', pages: 15 },
];

export default function RightPanel() {
  return (
    <div className="w-80 h-full bg-white border-l border-slate-200 p-6 overflow-y-auto">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-amber-500" />
          <h3 className="text-lg font-semibold text-slate-900">Recommendations</h3>
        </div>

        <div className="space-y-3">
          {recommendations.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-2">
                <p className="text-sm text-slate-900 font-medium">{item.title}</p>
                <div className={`w-2 h-2 rounded-full ${
                  item.priority === 'high' ? 'bg-red-500' :
                  item.priority === 'medium' ? 'bg-amber-500' :
                  'bg-green-500'
                }`} />
              </div>
              <p className="text-xs text-slate-500">{item.type}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-indigo-600" />
          <h3 className="text-lg font-semibold text-slate-900">Recent Notes</h3>
        </div>

        <div className="space-y-3">
          {recentNotes.map((note, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <p className="text-sm text-slate-900 font-medium group-hover:text-indigo-600 transition-colors">
                    {note.title}
                  </p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {note.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      {note.pages} pages
                    </div>
                  </div>
                </div>
                <button className="p-2 rounded-lg bg-white hover:bg-slate-100 text-indigo-600 opacity-0 group-hover:opacity-100 transition-all border border-slate-200">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200"
      >
        <div className="flex items-center gap-2 mb-3">
          <Star className="w-5 h-5 text-amber-500" />
          <h4 className="font-semibold text-slate-900">Achievement</h4>
        </div>
        <p className="text-3xl font-bold text-slate-900 mb-2">7 Days Streak</p>
        <p className="text-sm text-slate-600">Keep it up! You are doing great!</p>
      </motion.div>
    </div>
  );
}
