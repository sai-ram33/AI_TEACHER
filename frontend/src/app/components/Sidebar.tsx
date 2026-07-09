"use client";

import React, { useState } from 'react';
import { Home, BookOpen, MessageSquare, Upload, Trophy, BarChart3, Settings, GraduationCap, Code, LogOut } from 'lucide-react';
import LoginPage from './LoginPage';

const menuItems = [
  { icon: Home, label: 'Dashboard', active: true },
  { icon: MessageSquare, label: 'AI Classroom', active: false },
  { icon: Upload, label: 'Upload Notes', active: false },
  { icon: BookOpen, label: 'My Courses', active: false },
  { icon: Trophy, label: 'Quizzes', active: false },
  { icon: Code, label: 'Coding Practice', active: false },
  { icon: BarChart3, label: 'Analytics', active: false },
  { icon: Settings, label: 'Settings', active: false },
];

export default function Sidebar({ themeMode = 'light' }: { themeMode?: 'light' | 'dark' }) {
  const isDark = themeMode === 'dark';
  function handleLogout() {
    try { window.localStorage.removeItem('accessToken'); } catch (e) {}
    // reload so the app initializes into the login page
    window.location.href = window.location.pathname;
  }

  return (
    <div className={`w-64 h-full ${isDark ? 'bg-[#071026] border-r border-zinc-800' : 'bg-white border-r border-slate-200'} p-6 flex flex-col`}>
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
          <GraduationCap className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            EduMentor AI
          </h1>
          <p className="text-xs text-slate-500">Your AI Teacher</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                item.active
                  ? (isDark ? 'bg-indigo-600/20 text-zinc-100 shadow-md shadow-indigo-900/10' : 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/20')
                  : (isDark ? 'text-zinc-100 hover:text-zinc-200 hover:bg-white/3' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50')
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto">
        <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 border border-indigo-100 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold shadow-md">
            S
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-900">Student</p>
            <p className="text-xs text-slate-500">Premium Member</p>
          </div>
        </div>
        </div>

        <div className={`flex items-center gap-3 px-3 py-2 rounded-xl ${isDark ? 'text-zinc-100' : 'text-slate-700'}`}>
          <button onClick={handleLogout} className="flex items-center gap-3 w-full rounded-md px-3 py-2 hover:bg-slate-100/30 transition">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>

        {/* Login handled by central App — dispatch logout event to navigate */}
      </div>
    </div>
  );
}
