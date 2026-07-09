import { useState } from 'react';
import { Send, Mic, Image, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import AIAvatar from './AIAvatar';

const sampleMessages = [
  { type: 'ai', text: 'Hello! I am your AI tutor. How can I help you learn today?' },
  { type: 'user', text: 'Can you explain quadratic equations?' },
  { type: 'ai', text: 'Of course! A quadratic equation is a second-order polynomial equation. The standard form is ax² + bx + c = 0. Let me create a visual explanation for you...' },
];

export default function ChatInterface() {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-4 p-6 backdrop-blur-xl bg-gradient-to-r from-[rgba(15,23,42,0.8)] to-[rgba(30,41,59,0.8)] border-b border-purple-500/20">
        <AIAvatar isAnimating={true} />
        <div>
          <h2 className="text-xl font-semibold text-white">AI Teacher Assistant</h2>
          <p className="text-sm text-green-400 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Online & Ready
          </p>
        </div>
        <div className="ml-auto flex gap-2">
          <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm text-slate-300 border border-purple-500/20 transition-all">
            తెలుగు
          </button>
          <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-sm text-white border border-purple-400/50 transition-all">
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
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-purple-500/30'
                  : 'backdrop-blur-xl bg-white/5 border border-purple-500/20 text-slate-200'
              }`}
            >
              {msg.text}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-6 backdrop-blur-xl bg-gradient-to-r from-[rgba(15,23,42,0.8)] to-[rgba(30,41,59,0.8)] border-t border-purple-500/20">
        <div className="flex items-center gap-3">
          <button className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-purple-300 border border-purple-500/20 transition-all">
            <Image className="w-5 h-5" />
          </button>
          <button className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-purple-300 border border-purple-500/20 transition-all">
            <FileText className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask anything... (Voice or Text)"
            className="flex-1 px-6 py-3 rounded-xl backdrop-blur-xl bg-white/5 border border-purple-500/20 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsRecording(!isRecording)}
            className={`p-3 rounded-xl transition-all ${
              isRecording
                ? 'bg-red-500 text-white shadow-lg shadow-red-500/50 animate-pulse'
                : 'bg-white/5 hover:bg-white/10 text-purple-300 border border-purple-500/20'
            }`}
          >
            <Mic className="w-5 h-5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-purple-500/50"
          >
            <Send className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
