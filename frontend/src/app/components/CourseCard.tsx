import { motion } from 'motion/react';
import { Clock, BookOpen, Play } from 'lucide-react';

interface CourseCardProps {
  title: string;
  progress: number;
  duration: string;
  lessons: number;
  color: string;
}

export default function CourseCard({ title, progress, duration, lessons, color }: CourseCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="relative overflow-hidden rounded-2xl bg-white border border-slate-200 p-6 cursor-pointer group shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all"
    >
      <div className="relative z-10">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-md`}>
          <BookOpen className="w-6 h-6 text-white" />
        </div>

        <h3 className="text-lg font-semibold text-slate-900 mb-3">{title}</h3>

        <div className="flex items-center gap-4 mb-4 text-sm text-slate-500">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {duration}
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="w-4 h-4" />
            {lessons} lessons
          </div>
        </div>

        <div className="mb-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-slate-500">Progress</span>
            <span className="text-xs font-medium text-indigo-600">{progress}%</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={`h-full bg-gradient-to-r ${color}`}
            />
          </div>
        </div>

        <button className="mt-4 w-full py-3 rounded-xl bg-slate-50 hover:bg-gradient-to-r from-indigo-500 to-purple-600 text-slate-700 hover:text-white text-sm font-medium transition-all flex items-center justify-center gap-2 group-hover:shadow-md">
          <Play className="w-4 h-4" />
          Continue Learning
        </button>
      </div>
    </motion.div>
  );
}
