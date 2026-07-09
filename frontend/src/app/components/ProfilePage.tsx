import {
  UserRound,
  LayoutGrid,
  Settings,
  LogOut,
  Mail,
  GraduationCap,
  BookOpen,
  Trophy,
  ArrowLeft,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import LoginPage from './LoginPage';

interface ProfilePageProps {
  onBack: () => void;
  themeMode: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
}

function SidebarItem({
  icon,
  label,
  active = false,
  danger = false,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  danger?: boolean;
  onClick?: () => void;
}) {
  const base =
    'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-lg font-medium transition-all';

  if (danger) {
    return (
      <button onClick={onClick} className={`${base} text-red-500 hover:bg-red-50`}>
        {icon}
        <span>{label}</span>
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`${base} ${
        active ? 'bg-indigo-100 text-indigo-700' : 'text-slate-800 hover:bg-slate-100'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function DetailCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-6 flex items-center gap-4 min-h-[92px] border border-slate-200 shadow-sm">
      <div className="text-indigo-600">{icon}</div>
      <div>
        <p className="text-slate-600 text-lg leading-tight">{label}</p>
        <p className="text-slate-900 text-3xl leading-tight font-semibold mt-1">{value}</p>
      </div>
    </div>
  );
}

export default function ProfilePage({ onBack, themeMode, onThemeChange }: ProfilePageProps) {
  const isDark = themeMode === 'dark';
  const dashboardRef = useRef<HTMLDivElement | null>(null);
  const profileRef = useRef<HTMLDivElement | null>(null);
  const settingsRef = useRef<HTMLDivElement | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);
  const [activeSection, setActiveSection] = useState<'profile' | 'dashboard' | 'settings'>('profile');
  const [languagePreference, setLanguagePreference] = useState<'English' | 'Telugu'>('English');
  const [voicePreference, setVoicePreference] = useState<'Male' | 'Female'>('Female');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [draftProfile, setDraftProfile] = useState({
    name: 'John Smith',
    title: 'Student • Computer Science • Example University',
    email: 'john.smith@edu.com',
    mentor: 'Dr. A. Kumar',
    gpa: '3.8',
    about:
      'Passionate Computer Science student focused on AI and education technology. Experienced in building interactive web applications, conversational agents, and learning platforms. Seeking internships and collaborative research opportunities.',
    education: 'B.Sc. Computer Science — Example University (2022–Present)',
    skills: ['React', 'Python', 'Machine Learning', 'UX'],
  });

  const scrollToDashboard = () => {
    setActiveSection('dashboard');
    dashboardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToSettings = () => {
    setActiveSection('settings');
    settingsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openEditProfile = () => {
    setIsEditingProfile(true);
    setActiveSection('profile');
  };

  const saveProfile = () => {
    setIsEditingProfile(false);
  };

  const scrollToProfile = () => {
    setActiveSection('profile');
    profileRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const root = mainRef.current;
    if (!root) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];

        if (!visibleEntry) {
          return;
        }

        if (visibleEntry.target === profileRef.current) {
          setActiveSection('profile');
        }

        if (visibleEntry.target === dashboardRef.current) {
          setActiveSection('dashboard');
        }

        if (visibleEntry.target === settingsRef.current) {
          setActiveSection('settings');
        }
      },
      {
        root,
        threshold: [0.2, 0.4, 0.6, 0.8],
      }
    );

    if (profileRef.current) {
      observer.observe(profileRef.current);
    }

    if (dashboardRef.current) {
      observer.observe(dashboardRef.current);
    }

    if (settingsRef.current) {
      observer.observe(settingsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`h-full w-full flex overflow-hidden ${isDark ? 'bg-[#07070a] text-zinc-100' : 'bg-[#f5f6f8] text-slate-900'}`}>
      <aside className={`w-[280px] shrink-0 p-6 flex flex-col ${isDark ? 'border-r border-zinc-800 bg-[#071026]' : 'border-r border-slate-200 bg-white'}`}>
          <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
            <UserRound className="w-6 h-6" />
          </div>
          <div>
            <h2 className={`text-4xl font-bold leading-none ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>EduProfile</h2>
            <p className={`${isDark ? 'text-zinc-100' : 'text-xl text-slate-600'} mt-1 leading-none`}>Learning Portal</p>
          </div>
        </div>

        <nav className="space-y-3">
          <SidebarItem icon={<UserRound className="w-6 h-6" />} label="Profile" active={activeSection === 'profile'} onClick={scrollToProfile} />
          <SidebarItem icon={<LayoutGrid className="w-6 h-6" />} label="Dashboard" active={activeSection === 'dashboard'} onClick={scrollToDashboard} />
          <SidebarItem icon={<Settings className="w-6 h-6" />} label="Settings" active={activeSection === 'settings'} onClick={scrollToSettings} />
        </nav>

        <div className="mt-auto pt-4">
          <SidebarItem icon={<LogOut className="w-6 h-6" />} label="Logout" danger onClick={() => {
            try { window.localStorage.removeItem('accessToken'); } catch (e) {}
            window.location.href = window.location.pathname;
          }} />
        </div>
      </aside>

      <main ref={mainRef} className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button onClick={onBack} aria-label="Back to home" className={`p-2 rounded-md border ${isDark ? 'border-zinc-700 bg-transparent' : 'border-slate-200 bg-white text-slate-700'}`}>
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className={`text-4xl font-semibold ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>Profile</h1>
                <p className={`${isDark ? 'text-zinc-100' : 'text-slate-600'} text-sm mt-1`}>Professional & Educational Summary</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={openEditProfile} className={`px-4 py-2 rounded-lg border hover:shadow ${isDark ? 'bg-zinc-900 border-zinc-700 text-zinc-100' : 'bg-white border-slate-200 text-slate-800 font-medium'}`}>Edit Profile</button>
            </div>
          </div>

          <section ref={profileRef} className={`rounded-2xl overflow-hidden scroll-mt-8 ${isDark ? 'bg-[#0b1220] border border-zinc-800 shadow' : 'bg-white border border-slate-200 shadow-md'}`}>
            <div className="p-8">
              <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 md:w-36 md:h-36 rounded-full border-4 border-white shadow-lg bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white text-4xl font-bold">
                    JS
                  </div>
                </div>

                <div className="flex-1">
                  <h2 className={`text-4xl md:text-5xl font-extrabold ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>{draftProfile.name}</h2>
                  <p className={`${isDark ? 'text-zinc-100' : 'text-lg text-slate-700'} mt-2`}>{draftProfile.title}</p>

                    <div className="mt-4 flex flex-wrap gap-3">
                    <span className={`inline-block text-sm px-3 py-1 rounded-full ${isDark ? 'bg-zinc-800 text-zinc-100' : 'bg-slate-100 text-slate-800'}`}>{draftProfile.email}</span>
                    <span className={`inline-block text-sm px-3 py-1 rounded-full ${isDark ? 'bg-zinc-800 text-zinc-100' : 'bg-slate-100 text-slate-800'}`}>Mentor: {draftProfile.mentor}</span>
                    <span className={`inline-block text-sm px-3 py-1 rounded-full ${isDark ? 'bg-zinc-800 text-zinc-100' : 'bg-slate-100 text-slate-800'}`}>GPA: {draftProfile.gpa}</span>
                  </div>
                </div>

                <div className="mt-4 md:mt-0 md:ml-6 grid grid-cols-1 gap-3 text-center">
                  <div className={`${isDark ? 'bg-zinc-800' : 'bg-blue-50 border border-blue-100'} rounded-2xl p-4`}> 
                    <p className={`${isDark ? 'text-zinc-400' : 'text-sm text-slate-700'}`}>Courses</p>
                    <p className="text-2xl font-bold">12</p>
                  </div>
                  <div className={`${isDark ? 'bg-zinc-800' : 'bg-emerald-50 border border-emerald-100'} rounded-2xl p-4`}> 
                    <p className={`${isDark ? 'text-zinc-400' : 'text-sm text-slate-700'}`}>Quizzes</p>
                    <p className="text-2xl font-bold">8</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <div>
                    <h3 className={`text-xl font-semibold mb-3 ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>About</h3>
                    <p className={`${isDark ? 'text-zinc-100' : 'text-slate-700'} leading-7`}>{draftProfile.about}</p>
                  </div>

                  <div className="mt-6">
                    <h3 className={`text-xl font-semibold mb-3 ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>Recent Courses</h3>
                    <ul className="space-y-2">
                      <li className={`${isDark ? 'p-3 rounded-lg bg-[#071026] border border-zinc-700 text-zinc-100' : 'p-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-800'}`}>AI for Education — A modern introduction</li>
                      <li className={`${isDark ? 'p-3 rounded-lg bg-[#071026] border border-zinc-700 text-zinc-100' : 'p-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-800'}`}>Web Development with React</li>
                      <li className={`${isDark ? 'p-3 rounded-lg bg-[#071026] border border-zinc-700 text-zinc-100' : 'p-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-800'}`}>Data Structures & Algorithms</li>
                    </ul>
                  </div>
                </div>

                <aside className="space-y-6">
                  <div>
                    <h4 className={`text-md font-semibold mb-2 ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>Education</h4>
                    <p className={`${isDark ? 'text-zinc-100' : 'text-slate-700'} leading-7`}>{draftProfile.education}</p>
                  </div>

                  <div>
                    <h4 className={`text-md font-semibold mb-2 ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {draftProfile.skills.map((skill) => (
                        <span key={skill} className={`${isDark ? 'text-sm px-2 py-1 bg-zinc-800 text-zinc-100 rounded border border-zinc-700' : 'text-sm px-2 py-1 bg-indigo-50 text-indigo-800 rounded border border-indigo-100'}`}>{skill}</span>
                      ))}
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </section>

          <section
            ref={dashboardRef}
            className={`mt-8 rounded-2xl overflow-hidden scroll-mt-8 ${isDark ? 'bg-[#0b1220] border border-zinc-800 shadow' : 'bg-white border border-slate-200 shadow-sm'}`}
          >
            <div className="p-8">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <h3 className={`text-3xl font-bold ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>Dashboard</h3>
                  <p className={`${isDark ? 'text-zinc-100' : 'text-slate-600'} mt-1`}>Courses, skill knowledge, and quiz exam marks</p>
                </div>
                <div className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-800 border border-slate-200">
                  Updated today
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className={`rounded-2xl p-5 ${isDark ? 'bg-zinc-800 border-zinc-700' : 'bg-blue-50 border border-blue-100'}`}>
                  <div className="flex items-center gap-3 text-blue-700 mb-3">
                    <GraduationCap className="w-6 h-6" />
                    <p className="font-semibold">Courses</p>
                  </div>
                  <p className={`text-3xl font-bold ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>12</p>
                  <p className={`${isDark ? 'text-zinc-100' : 'text-sm text-slate-700'} mt-1`}>Active learning modules this semester</p>
                </div>

                <div className={`rounded-2xl p-5 ${isDark ? 'bg-zinc-800 border-zinc-700' : 'bg-emerald-50 border border-emerald-100'}`}>
                  <div className="flex items-center gap-3 text-emerald-700 mb-3">
                    <BookOpen className="w-6 h-6" />
                    <p className="font-semibold">Skills & Knowledge</p>
                  </div>
                  <p className={`text-3xl font-bold ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>87%</p>
                  <p className={`${isDark ? 'text-zinc-100' : 'text-sm text-slate-700'} mt-1`}>Average mastery across core topics</p>
                </div>

                <div className={`rounded-2xl p-5 ${isDark ? 'bg-zinc-800 border-zinc-700' : 'bg-amber-50 border border-amber-100'}`}>
                  <div className="flex items-center gap-3 text-amber-700 mb-3">
                    <Trophy className="w-6 h-6" />
                    <p className="font-semibold">Quiz Exam Marks</p>
                  </div>
                  <p className={`text-3xl font-bold ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>8.6/10</p>
                  <p className={`${isDark ? 'text-zinc-100' : 'text-sm text-slate-700'} mt-1`}>Average score on recent assessments</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                <div className={`rounded-2xl border p-6 ${isDark ? 'border-zinc-700 bg-[#071026]' : 'border-slate-200 bg-slate-50'}`}>
                  <h4 className={`text-xl font-semibold mb-4 ${isDark ? 'text-zinc-100' : 'text-slate-900'}`}>Course Progress</h4>
                  <div className="space-y-4">
                    {[
                      { name: 'AI for Education', progress: 92 },
                      { name: 'Web Development', progress: 84 },
                      { name: 'Data Structures', progress: 76 },
                    ].map((course) => (
                      <div key={course.name}>
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className={`${isDark ? 'text-zinc-100' : 'text-slate-800'}`}>{course.name}</span>
                          <span className={`${isDark ? 'text-zinc-200' : ''}`}>{course.progress}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`rounded-2xl border p-6 ${isDark ? 'border-zinc-700 bg-[#071026]' : 'border-slate-200 bg-slate-50'}`}>
                  <h4 className={`text-xl font-semibold mb-4 ${isDark ? 'text-zinc-100' : 'text-slate-900'}`}>Quiz Exam Marks</h4>
                  <div className="space-y-3">
                    {[
                      { subject: 'Artificial Intelligence', mark: '94/100' },
                      { subject: 'Mathematics', mark: '88/100' },
                      { subject: 'Programming', mark: '91/100' },
                      { subject: 'Communication Skills', mark: '86/100' },
                    ].map((item) => (
                      <div key={item.subject} className="flex items-center justify-between rounded-xl bg-white border border-slate-200 px-4 py-3 shadow-sm">
                        <span className="text-slate-800">{item.subject}</span>
                        <span className="font-semibold text-slate-950">{item.mark}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                <div className={`rounded-2xl p-5 ${isDark ? 'bg-[#071026] border-zinc-700' : 'bg-white border border-slate-200'}`}>
                  <p className={`${isDark ? 'text-zinc-400' : 'text-sm text-slate-600'}`}>Knowledge Areas</p>
                  <p className="text-2xl font-bold mt-1">AI, Web, Data</p>
                </div>
                <div className={`rounded-2xl p-5 ${isDark ? 'bg-[#071026] border-zinc-700' : 'bg-white border border-slate-200'}`}>
                  <p className={`${isDark ? 'text-zinc-400' : 'text-sm text-slate-600'}`}>Completed Quizzes</p>
                  <p className="text-2xl font-bold mt-1">24</p>
                </div>
                <div className={`rounded-2xl p-5 ${isDark ? 'bg-[#071026] border-zinc-700' : 'bg-white border border-slate-200'}`}>
                  <p className={`${isDark ? 'text-zinc-400' : 'text-sm text-slate-600'}`}>Exam Rank</p>
                  <p className="text-2xl font-bold mt-1">Top 10%</p>
                </div>
              </div>
            </div>
          </section>

          <section
            ref={settingsRef}
            className={`mt-8 rounded-2xl overflow-hidden scroll-mt-8 ${isDark ? 'bg-[#0b1220] border border-zinc-800 shadow' : 'bg-white border border-slate-200 shadow-sm'}`}
          >
            <div className="p-8">
              <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
                <div>
                  <h3 className={`text-3xl font-bold ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>Settings</h3>
                  <p className={`${isDark ? 'text-zinc-100' : 'text-slate-600'} mt-1`}>Language, voice, and appearance preferences</p>
                </div>
                <div className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-800 border border-slate-200">
                  Profile preferences
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className={`rounded-2xl p-6 ${isDark ? 'border-zinc-700 bg-[#071026]' : 'border border-slate-200 bg-white shadow-sm'}`}>
                    <h4 className={`text-lg font-semibold mb-3 ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>Language Preference</h4>
                  <p className={`${isDark ? 'text-zinc-100' : 'text-sm text-slate-700'} mb-4`}>Choose your preferred language for learning and navigation.</p>
                    <div className="grid grid-cols-2 gap-3">
                    {(['English', 'Telugu'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setLanguagePreference(option)}
                        className={`rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                          languagePreference === option
                            ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                            : isDark
                            ? 'border-zinc-600 bg-[#071026] text-zinc-100 hover:border-zinc-500'
                            : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`rounded-2xl p-6 ${isDark ? 'border-zinc-700 bg-[#071026]' : 'border border-slate-200 bg-white shadow-sm'}`}>
                  <h4 className={`text-lg font-semibold mb-3 ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>Voice Preference</h4>
                  <p className={`${isDark ? 'text-zinc-100' : 'text-sm text-slate-700'} mb-4`}>Select the voice style used for spoken responses.</p>
                    <div className="grid grid-cols-2 gap-3">
                    {(['Male', 'Female'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setVoicePreference(option)}
                        className={`rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                          voicePreference === option
                            ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                            : isDark
                            ? 'border-zinc-600 bg-[#071026] text-zinc-100 hover:border-zinc-500'
                            : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`rounded-2xl p-6 ${isDark ? 'border-zinc-700 bg-[#071026]' : 'border border-slate-200 bg-white shadow-sm'}`}>
                  <h4 className={`text-lg font-semibold mb-3 ${isDark ? 'text-zinc-200' : 'text-slate-900'}`}>Theme Mode</h4>
                  <p className={`${isDark ? 'text-zinc-100' : 'text-sm text-slate-700'} mb-4`}>Switch the interface between light and dark mode.</p>
                  <div className="grid grid-cols-2 gap-3">
                    {(['Light', 'Dark'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => onThemeChange(option.toLowerCase() as 'light' | 'dark')}
                        className={`rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                          themeMode === option.toLowerCase()
                            ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                            : isDark
                            ? 'border-zinc-600 bg-[#071026] text-zinc-100 hover:border-zinc-500'
                            : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300'
                        }`}
                      >
                        {option} Mode
                      </button>
                    ))}
                  </div>
                </div>
              </div>

                <div className={`mt-6 rounded-2xl p-5 ${isDark ? 'border-zinc-700 bg-[#071026]' : 'border border-slate-200 bg-white shadow-sm'}`}>
                <p className={`${isDark ? 'text-zinc-400' : 'text-sm text-slate-500'}`}>Current selections</p>
                <div className={`mt-2 flex flex-wrap gap-3 text-sm ${isDark ? 'text-zinc-200' : 'text-slate-800'}`}>
                  <span className={`px-3 py-1 rounded-full ${isDark ? 'bg-zinc-800' : 'bg-slate-100'}`}>Language: {languagePreference}</span>
                  <span className={`px-3 py-1 rounded-full ${isDark ? 'bg-zinc-800' : 'bg-slate-100'}`}>Voice: {voicePreference}</span>
                  <span className={`px-3 py-1 rounded-full ${isDark ? 'bg-zinc-800' : 'bg-slate-100'}`}>Theme: {themeMode === 'dark' ? 'Dark' : 'Light'}</span>
                </div>
              </div>
            </div>
          </section>

          {isEditingProfile && (
            <section className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div className="p-8">
                <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
                  <div>
                      <h3 className={`text-3xl font-bold ${isDark ? 'text-zinc-100' : 'text-slate-900'}`}>Edit Profile</h3>
                    <p className="text-slate-600 mt-1">Update your profile details and education summary.</p>
                  </div>
                  <button onClick={() => setIsEditingProfile(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-slate-800 bg-white">Close</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="space-y-2">
                    <span className="text-sm font-medium text-slate-700">Name</span>
                    <input
                      value={draftProfile.name}
                      onChange={(event) => setDraftProfile((prev) => ({ ...prev, name: event.target.value }))}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400"
                    />
                  </label>
                  <label className="space-y-2">
                    <span className="text-sm font-medium text-slate-700">Title</span>
                    <input
                      value={draftProfile.title}
                      onChange={(event) => setDraftProfile((prev) => ({ ...prev, title: event.target.value }))}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400"
                    />
                  </label>
                  <label className="space-y-2">
                    <span className="text-sm font-medium text-slate-700">Email</span>
                    <input
                      value={draftProfile.email}
                      onChange={(event) => setDraftProfile((prev) => ({ ...prev, email: event.target.value }))}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400"
                    />
                  </label>
                  <label className="space-y-2">
                    <span className="text-sm font-medium text-slate-700">Mentor</span>
                    <input
                      value={draftProfile.mentor}
                      onChange={(event) => setDraftProfile((prev) => ({ ...prev, mentor: event.target.value }))}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400"
                    />
                  </label>
                  <label className="space-y-2">
                    <span className="text-sm font-medium text-slate-700">GPA</span>
                    <input
                      value={draftProfile.gpa}
                      onChange={(event) => setDraftProfile((prev) => ({ ...prev, gpa: event.target.value }))}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400"
                    />
                  </label>
                  <label className="space-y-2">
                    <span className="text-sm font-medium text-slate-700">Education</span>
                    <input
                      value={draftProfile.education}
                      onChange={(event) => setDraftProfile((prev) => ({ ...prev, education: event.target.value }))}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400"
                    />
                  </label>
                  <label className="space-y-2 md:col-span-2">
                    <span className="text-sm font-medium text-slate-700">About</span>
                    <textarea
                      rows={4}
                      value={draftProfile.about}
                      onChange={(event) => setDraftProfile((prev) => ({ ...prev, about: event.target.value }))}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400"
                    />
                  </label>
                  <label className="space-y-2 md:col-span-2">
                    <span className="text-sm font-medium text-slate-700">Skills (comma separated)</span>
                    <input
                      value={draftProfile.skills.join(', ')}
                      onChange={(event) =>
                        setDraftProfile((prev) => ({
                          ...prev,
                          skills: event.target.value
                            .split(',')
                            .map((skill) => skill.trim())
                            .filter(Boolean),
                        }))
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400"
                    />
                  </label>
                </div>

                <div className="mt-6 flex justify-end gap-3">
                  <button onClick={() => setIsEditingProfile(false)} className="px-5 py-3 rounded-xl border border-slate-200 text-slate-800 bg-white">Cancel</button>
                  <button onClick={saveProfile} className="px-5 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700">Save Changes</button>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
