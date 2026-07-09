import { motion } from 'motion/react';
import { Brain, Mail, Lock, Sparkles } from 'lucide-react';
import React from 'react';
import api from '../../api/api';

export default function LoginPage({
  onLogin,
  themeMode = 'light',
}: {
  onLogin: () => void;
  themeMode?: 'light' | 'dark';
}) {
  const isDark = themeMode === 'dark';
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  async function handleSignIn() {
    setError('');

    if (!email || !email.includes('@')) {
      setError('Please enter a valid email to sign in.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await api.post('/auth/login', {
        email,
        password,
      });

      const tokens = response.data?.data?.tokens;
      if (tokens?.accessToken) {
        window.localStorage.setItem('accessToken', tokens.accessToken);
      }
      if (tokens?.refreshToken) {
        window.localStorage.setItem('refreshToken', tokens.refreshToken);
      }
      onLogin();
    } catch (err: any) {
      setError(err?.message || 'Unable to sign in right now.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full h-full flex">
      <div
        className={`flex-1 relative overflow-hidden flex items-center justify-center p-12 ${
          isDark
            ? 'bg-gradient-to-br from-[#090f1d] via-[#111827] to-[#0f172a]'
            : "bg-[radial-gradient(ellipse_at_top,_rgba(79,70,229,0.14),_transparent_60%)] bg-white"
        }`}
      >
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute w-1 h-1 rounded-full ${isDark ? 'bg-purple-500/30' : 'bg-indigo-500/20'}`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center"
        >
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative mx-auto mb-8"
          >
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-600 via-blue-500 to-cyan-500 p-1 shadow-2xl shadow-indigo-500/20 mx-auto">
              <div className={`w-full h-full rounded-full flex items-center justify-center ${isDark ? 'bg-zinc-900' : 'bg-white'}`}>
                <Brain className="w-16 h-16 text-primary" />
              </div>
            </div>

            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
              className={`absolute inset-0 rounded-full blur-3xl ${
                isDark ? 'bg-gradient-to-br from-purple-500/30 to-blue-500/30' : 'bg-gradient-to-br from-indigo-200/40 to-cyan-200/40'
              }`}
            />

            <motion.div animate={{ rotate: 360 }} transition={{ duration: 5, repeat: Infinity, ease: 'linear' }} className="absolute -top-4 -right-4">
              <Sparkles className="w-8 h-8 text-cyan-400" />
            </motion.div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-cyan-400 bg-clip-text text-transparent mb-4"
          >
            EduMentor AI
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className={`text-2xl mb-2 ${isDark ? 'text-slate-200' : 'text-slate-600'}`}
          >
            Learn Anything with AI
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className={`max-w-md mx-auto ${isDark ? 'text-slate-300' : 'text-slate-500'}`}
          >
            Your personal AI-powered tutor for mastering any subject. Available 24/7 in multiple languages.
          </motion.p>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-8 flex gap-4 justify-center">
            <div className={`px-4 py-2 rounded-full text-sm ${isDark ? 'bg-primary/10 border border-primary/25 text-primary-foreground' : 'bg-indigo-50 border border-indigo-100 text-indigo-700'}`}>
              AI-Powered
            </div>
            <div className={`px-4 py-2 rounded-full text-sm ${isDark ? 'bg-secondary/10 border border-secondary/25 text-cyan-200' : 'bg-sky-50 border border-sky-100 text-sky-700'}`}>
              24/7 Available
            </div>
            <div className={`px-4 py-2 rounded-full text-sm ${isDark ? 'bg-accent border border-primary/20 text-accent-foreground' : 'bg-cyan-50 border border-cyan-100 text-cyan-700'}`}>
              Multilingual
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className={`w-[500px] backdrop-blur-2xl border-l flex items-center justify-center p-12 ${isDark ? 'bg-black/35 border-white/10' : 'bg-white/90 border-slate-200'}`}>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="w-full max-w-md">
          <h2 className={`text-3xl font-bold mb-2 ${isDark ? 'text-foreground' : 'text-slate-900'}`}>Welcome Back</h2>
          <p className={`mb-8 ${isDark ? 'text-muted-foreground' : 'text-slate-500'}`}>Sign in to continue learning</p>

          <div className="space-y-4">
            <div>
              <label className={`text-sm mb-2 block ${isDark ? 'text-foreground' : 'text-slate-600'}`}>Email Address</label>
              <div className="relative">
                <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? 'text-muted-foreground' : 'text-slate-400'}`} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className={`w-full pl-12 pr-4 py-3.5 rounded-xl focus:outline-none transition-all ${isDark ? 'bg-card border border-border text-foreground placeholder-muted-foreground focus:border-primary/60 focus:ring-2 focus:ring-primary/15' : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10'}`}
                />
              </div>
            </div>

            <div>
              <label className={`text-sm mb-2 block ${isDark ? 'text-foreground' : 'text-slate-600'}`}>Password</label>
              <div className="relative">
                <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? 'text-muted-foreground' : 'text-slate-400'}`} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full pl-12 pr-4 py-3.5 rounded-xl focus:outline-none transition-all ${isDark ? 'bg-card border border-border text-foreground placeholder-muted-foreground focus:border-primary/60 focus:ring-2 focus:ring-primary/15' : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10'}`}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className={`flex items-center gap-2 cursor-pointer ${isDark ? 'text-muted-foreground' : 'text-slate-600'}`}>
                <input type="checkbox" className={`rounded ${isDark ? 'bg-card border-border text-primary focus:ring-primary/20' : 'border-slate-300 text-indigo-600 focus:ring-indigo-500'}`} />
                Remember me
              </label>
              <a href="#" className={`transition-colors ${isDark ? 'text-secondary hover:text-cyan-300' : 'text-indigo-600 hover:text-indigo-500'}`}>
                Forgot password?
              </a>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSignIn}
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/25 transition-all"
            >
              {isSubmitting ? 'Signing In...' : 'Sign In'}
            </motion.button>

            {error && (
              <p className={`text-sm mt-3 ${isDark ? 'text-red-300' : 'text-red-600'}`}>
                {error}
              </p>
            )}

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className={`w-full border-t ${isDark ? 'border-border' : 'border-slate-200'}`} />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className={`px-4 ${isDark ? 'bg-black/40 text-muted-foreground' : 'bg-white text-slate-500'}`}>Or continue with</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-3.5 rounded-xl font-medium transition-all flex items-center justify-center gap-3 ${isDark ? 'bg-card hover:bg-white/5 border border-border hover:border-primary/20 text-foreground shadow-sm' : 'bg-white hover:bg-slate-50 border border-slate-200 hover:border-indigo-200 text-slate-700 shadow-sm'}`}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Sign in with Google
            </motion.button>

            <p className={`text-center text-sm mt-6 ${isDark ? 'text-zinc-500' : 'text-slate-500'}`}>
              Don't have an account?{' '}
              <a href="#" className={`font-medium transition-colors ${isDark ? 'text-secondary hover:text-cyan-300' : 'text-indigo-600 hover:text-indigo-500'}`}>
                Sign up
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
