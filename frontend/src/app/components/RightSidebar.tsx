import { FileText, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  {
    id: 1,
    title: 'Class Notes',
    color: 'from-indigo-600 to-cyan-500',
    icon: FileText,
  },
  {
    id: 2,
    title: 'Quiz',
    color: 'from-amber-500 to-yellow-400',
    icon: Trophy,
  },
];

export default function RightSidebar({ themeMode = 'light' }: { themeMode?: 'light' | 'dark' }) {
  const isDark = themeMode === 'dark';

  return (
    <div className={`w-80 h-full border-l flex flex-col ${isDark ? 'border-border backdrop-blur-xl bg-black/35' : 'border-slate-200 bg-white'}`}>
      <div className={`p-4 border-b ${isDark ? 'border-border' : 'border-slate-200'}`}>
        <h3 className={`text-sm font-semibold ${isDark ? 'text-foreground' : 'text-slate-900'}`}>Features</h3>
        <p className={`text-xs mt-2 ${isDark ? 'text-muted-foreground' : 'text-slate-500'}`}>Helpful tools to assist teaching and learning.</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-2 gap-3">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <motion.button
                key={f.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
                whileHover={{ scale: 1.02 }}
                className={`aspect-square w-full rounded-2xl flex flex-col items-center justify-center gap-2 p-3 ${isDark ? 'bg-white/3 hover:bg-white/5 border border-border' : 'bg-slate-50 hover:bg-white border border-slate-200 shadow-sm'}`}
              >
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${f.color} flex items-center justify-center shadow-md`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <p className={`text-sm font-medium ${isDark ? 'text-foreground' : 'text-slate-700'}`}>{f.title}</p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
