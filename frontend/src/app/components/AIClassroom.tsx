import { useState } from 'react';
import { Send, Mic, Image, FileText, Lightbulb, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import AIAvatar from './AIAvatar';

const sampleMessages = [
  { type: 'ai', text: 'Hello! I am your AI teacher. How can I help you learn today?' },
  { type: 'user', text: 'Can you explain quadratic equations with a diagram?' },
  { type: 'ai', text: 'Of course! A quadratic equation is a second-order polynomial equation. The standard form is ax² + bx + c = 0. Let me create a visual explanation for you...' },
];

export default function AIClassroom() {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  return (
    <div className="flex h-full gap-6 p-8">
      <div className="flex-1 flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex items-center gap-4 p-6 border-b border-slate-200 bg-gradient-to-r from-indigo-50 to-purple-50">
          <AIAvatar isAnimating={true} />
          <div>
            <h2 className="text-xl font-semibold text-slate-900">AI Teacher Assistant</h2>
            <p className="text-sm text-green-600 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Online & Ready to Teach
            </p>
          </div>
          <div className="ml-auto flex gap-2">
            <button className="px-4 py-2 rounded-lg bg-white hover:bg-slate-50 text-sm text-slate-700 border border-slate-200 transition-all">
              తెలుగు
            </button>
            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-sm text-white shadow-md transition-all">
              English
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {sampleMessages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-2xl px-6 py-4 rounded-2xl ${
                  msg.type === 'user'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/20'
                    : 'bg-slate-50 border border-slate-200 text-slate-900'
                }`}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="p-6 border-t border-slate-200 bg-slate-50">
          <div className="flex items-center gap-3">
            <button className="p-3 rounded-xl bg-white hover:bg-slate-50 text-indigo-600 border border-slate-200 transition-all">
              <Image className="w-5 h-5" />
            </button>
            <button className="p-3 rounded-xl bg-white hover:bg-slate-50 text-indigo-600 border border-slate-200 transition-all">
              <FileText className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask anything... (Voice or Text)"
              className="flex-1 px-6 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsRecording(!isRecording)}
              className={`p-3 rounded-xl transition-all ${
                isRecording
                  ? 'bg-red-500 text-white shadow-lg shadow-red-500/30 animate-pulse'
                  : 'bg-white hover:bg-slate-50 text-indigo-600 border border-slate-200'
              }`}
            >
              <Mic className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30"
            >
              <Send className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>

      <div className="w-80 space-y-4">
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            <h3 className="font-semibold text-slate-900">Quick Topics</h3>
          </div>
          <div className="space-y-2">
            {['Quadratic Equations', 'Machine Learning', 'Data Structures', 'React Basics'].map((topic, i) => (
              <button
                key={i}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 text-left text-sm text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-indigo-200 transition-all"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200">
          <div className="flex items-center gap-2 mb-4">
            <Layers className="w-5 h-5 text-indigo-600" />
            <h3 className="font-semibold text-slate-900">Visual Explanations</h3>
          </div>
          <p className="text-sm text-slate-600 mb-4">Get AI-generated diagrams, mind maps, and interactive visualizations</p>
          <button className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium shadow-md hover:shadow-lg transition-all">
            Generate Diagram
          </button>
        </div>
      </div>
    </div>
  );
}
