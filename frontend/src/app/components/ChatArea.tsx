import { useEffect, useRef, useState } from 'react';
import { Send, Mic, Paperclip, Brain, Sparkles, Camera, Image, File } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ChatArea({
  chat,
  onSendMessage,
  onSendMedia,
  themeMode = 'light',
}: {
  chat: any | null;
  onSendMessage?: (text: string) => void;
  onSendMedia?: (kind: 'image' | 'audio' | 'upload', files: File[]) => void | Promise<void>;
  themeMode?: 'light' | 'dark';
}) {
  const isDark = themeMode === 'dark';
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [attachOpen, setAttachOpen] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [micError, setMicError] = useState('');
  const attachButtonRef = useRef<HTMLButtonElement | null>(null);
  const attachMenuRef = useRef<HTMLDivElement | null>(null);
  const cameraVideoRef = useRef<HTMLVideoElement | null>(null);
  const cameraStreamRef = useRef<MediaStream | null>(null);
  const recognitionRef = useRef<any>(null);
  const transcriptRef = useRef('');
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const photosInputRef = useRef<HTMLInputElement | null>(null);
  const filesInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    function onDown(e: MouseEvent) {
      const target = e.target as Node;
      if (attachOpen) {
        if (
          attachMenuRef.current &&
          !attachMenuRef.current.contains(target) &&
          attachButtonRef.current &&
          !attachButtonRef.current.contains(target)
        ) {
          setAttachOpen(false);
        }
      }
    }

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setAttachOpen(false);
    }

    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [attachOpen]);

  useEffect(() => {
    if (!isCameraOpen) {
      cameraStreamRef.current?.getTracks().forEach((track) => track.stop());
      cameraStreamRef.current = null;
      if (cameraVideoRef.current) {
        cameraVideoRef.current.srcObject = null;
      }
      return;
    }

    let cancelled = false;
    setCameraError('');

    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
          audio: false,
        });

        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        cameraStreamRef.current = stream;
        if (cameraVideoRef.current) {
          cameraVideoRef.current.srcObject = stream;
          await cameraVideoRef.current.play();
        }
      } catch {
        setCameraError('Camera access is blocked or unavailable in this browser.');
      }
    }

    startCamera();

    return () => {
      cancelled = true;
    };
  }, [isCameraOpen]);

  useEffect(() => {
    let cancelled = false;

    async function checkMicPermission() {
      try {
        const permission = await navigator.permissions.query({ name: 'microphone' as PermissionName });
        if (!cancelled && permission.state === 'denied') {
          setMicError('Microphone access is blocked in this browser. Allow it in site settings to use voice input.');
        }
      } catch {
        if (!cancelled) {
          setMicError('Microphone permission cannot be checked in this browser.');
        }
      }
    }

    checkMicPermission();

    return () => {
      cancelled = true;
    };
  }, []);

  function closeCamera() {
    setIsCameraOpen(false);
    setCameraError('');
  }

  async function captureCameraPhoto() {
    const video = cameraVideoRef.current;
    if (!video) return;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;

    const context = canvas.getContext('2d');
    if (!context) return;

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const file = new File([blob], 'camera-capture.png', { type: 'image/png' });
      onSendMedia?.('image', [file]);
      closeCamera();
    }, 'image/png');
  }

  async function ensureMicrophoneAccess() {
    const permission = await navigator.permissions.query({ name: 'microphone' as PermissionName });
    if (permission.state === 'denied') {
      throw new Error('Microphone access is blocked in this browser. Please allow microphone permission and try again.');
    }

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach((track) => track.stop());
  }

  function stopVoiceInput() {
    recognitionRef.current?.stop();
    setIsRecording(false);
  }

  async function startVoiceInput() {
    setMicError('');

    const SpeechRecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionCtor) {
      setMicError('Voice input is not supported in this browser.');
      return;
    }

    try {
      await ensureMicrophoneAccess();
    } catch (error) {
      setMicError(error instanceof Error ? error.message : 'Microphone access is unavailable.');
      return;
    }

    const recognition = new SpeechRecognitionCtor();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.continuous = true;

    transcriptRef.current = '';

    recognition.onresult = (event) => {
      let liveTranscript = '';

      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        const text = result[0]?.transcript ?? '';

        if (result.isFinal) {
          transcriptRef.current = `${transcriptRef.current} ${text}`.trim();
        } else {
          liveTranscript += text;
        }
      }

      const nextMessage = `${transcriptRef.current} ${liveTranscript}`.trim();
      setMessage(nextMessage);
    };

    recognition.onerror = () => {
      setMicError('Unable to access the microphone.');
      setIsRecording(false);
    };

    recognition.onend = () => {
      setIsRecording(false);
      transcriptRef.current = '';
    };

    recognitionRef.current = recognition;
    setIsRecording(true);
    recognition.start();
  }

  function toggleVoiceInput() {
    if (isRecording) {
      stopVoiceInput();
      return;
    }

    startVoiceInput();
  }
  const [isTyping, setIsTyping] = useState(false);

  const messages = chat?.messages ?? [];

  return (
    <div className="flex-1 flex flex-col h-full">
      <div className={`p-6 border-b ${isDark ? 'border-purple-500/10 backdrop-blur-xl bg-black/20' : 'border-slate-200 bg-white/90 backdrop-blur-xl'}`}>
        <div className="flex items-center justify-center gap-4">
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative"
          >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-600 via-blue-500 to-cyan-500 p-1 shadow-2xl shadow-indigo-500/25">
                <div className={`w-full h-full rounded-full flex items-center justify-center ${isDark ? 'bg-zinc-900' : 'bg-white'}`}>
                  <Brain className="w-8 h-8 text-indigo-500" />
              </div>
            </div>
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/30 to-blue-500/30 blur-xl"
            />
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute -top-1 -right-1"
            >
              <Sparkles className="w-5 h-5 text-cyan-400" />
            </motion.div>
          </motion.div>
          <div className="text-center">
              <h2 className="text-xl font-bold bg-gradient-to-r from-indigo-700 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
              AI Teacher Assistant
            </h2>
            <p className={`text-sm flex items-center justify-center gap-2 mt-1 ${isDark ? 'text-zinc-500' : 'text-slate-500'}`}>
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Online & Ready
            </p>
          </div>
        </div>
      </div>

      <div className={`flex-1 overflow-y-auto p-6 space-y-6 ${isDark ? '' : 'bg-[#f8fbff]'}`}>
        {messages.map((msg, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-2xl ${msg.type === 'user' ? '' : 'flex gap-3'}`}>
              {msg.type === 'ai' && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <Brain className="w-4 h-4 text-white" />
                </div>
              )}
              <div>
                <div
                  className={`px-6 py-4 rounded-2xl ${
                    msg.type === 'user'
                      ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/25'
                      : isDark
                        ? 'bg-white/5 border border-white/10 text-zinc-200 backdrop-blur-xl'
                        : 'bg-white border border-slate-200 text-slate-800 shadow-sm'
                  }`}
                >
                  {msg.content}
                </div>
                  <p className={`text-xs mt-2 px-2 ${isDark ? 'text-zinc-600' : 'text-slate-500'}`}>{msg.time}</p>
              </div>
            </div>
          </motion.div>
        ))}

        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center flex-shrink-0">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <div className={`px-6 py-4 rounded-2xl ${isDark ? 'bg-white/5 border border-white/10 backdrop-blur-xl' : 'bg-white border border-slate-200 shadow-sm'}`}>
                <div className="flex gap-1">
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity }}
                    className="w-2 h-2 bg-purple-400 rounded-full"
                  />
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                    className="w-2 h-2 bg-blue-400 rounded-full"
                  />
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                    className="w-2 h-2 bg-cyan-400 rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className={`p-6 border-t ${isDark ? 'border-purple-500/10 backdrop-blur-xl bg-black/20' : 'border-slate-200 bg-white/90 backdrop-blur-xl'}`}>
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            ref={attachButtonRef}
            onClick={() => setAttachOpen((s) => !s)}
            className={`p-3 rounded-xl transition-all relative ${isDark ? 'bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-purple-400 border border-white/10 hover:border-purple-500/30' : 'bg-slate-50 hover:bg-white text-slate-500 hover:text-indigo-600 border border-slate-200 hover:border-indigo-200 shadow-sm'}`}
          >
            <Paperclip className="w-5 h-5" />
          </motion.button>

          {attachOpen && (
            <div
              ref={attachMenuRef}
              className={`absolute left-6 bottom-20 z-50 w-44 rounded-xl shadow-2xl py-2 ${isDark ? 'bg-black/95 text-white border border-white/5' : 'bg-white text-slate-800 border border-slate-200'}`}
            >
              <button
                onClick={() => {
                  setAttachOpen(false);
                  setIsCameraOpen(true);
                }}
                className={`w-full text-left px-4 py-2 flex items-center gap-3 ${isDark ? 'hover:bg-white/5' : 'hover:bg-slate-100'}`}
              >
                <Camera className={`w-4 h-4 ${isDark ? 'text-white/80' : 'text-slate-600'}`} />
                Camera
              </button>
              <button
                onClick={() => photosInputRef.current?.click()}
                className={`w-full text-left px-4 py-2 flex items-center gap-3 ${isDark ? 'hover:bg-white/5' : 'hover:bg-slate-100'}`}
              >
                <Image className={`w-4 h-4 ${isDark ? 'text-white/80' : 'text-slate-600'}`} />
                Add Photos
              </button>
              <button
                onClick={() => filesInputRef.current?.click()}
                className={`w-full text-left px-4 py-2 flex items-center gap-3 ${isDark ? 'hover:bg-white/5' : 'hover:bg-slate-100'}`}
              >
                <File className={`w-4 h-4 ${isDark ? 'text-white/80' : 'text-slate-600'}`} />
                Add Files
              </button>
            </div>
          )}

          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) {
                onSendMedia?.('image', [f]);
              }
              setAttachOpen(false);
              e.currentTarget.value = '';
            }}
          />
          <input
            ref={photosInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => {
              const files = Array.from(e.target.files || []);
              if (files.length) {
                onSendMedia?.('image', files);
              }
              setAttachOpen(false);
              e.currentTarget.value = '';
            }}
          />
          <input
            ref={filesInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => {
              const files = Array.from(e.target.files || []);
              if (files.length) {
                const first = files[0];
                const extension = first?.name.split('.').pop()?.toLowerCase() ?? '';
                const kind = ['mp3', 'wav', 'm4a'].includes(extension) ? 'audio' : 'upload';
                onSendMedia?.(kind, files);
              }
              setAttachOpen(false);
              e.currentTarget.value = '';
            }}
          />

          {isCameraOpen && (
            <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
              <div className="w-full max-w-3xl rounded-3xl border border-white/10 bg-zinc-950 shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                  <div>
                    <p className="text-white font-semibold">Camera</p>
                    <p className="text-xs text-zinc-400">Take a photo and attach it to the chat</p>
                  </div>
                  <button
                    onClick={closeCamera}
                    className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-200 border border-white/10"
                  >
                    Close
                  </button>
                </div>

                <div className="relative bg-black">
                  {cameraError ? (
                    <div className="min-h-[420px] flex items-center justify-center px-6 text-center text-zinc-300">
                      <p>{cameraError}</p>
                    </div>
                  ) : (
                    <video
                      ref={cameraVideoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full max-h-[70vh] object-cover aspect-video"
                    />
                  )}

                  <div className="absolute inset-x-0 bottom-0 p-5 flex items-center justify-center gap-3 bg-gradient-to-t from-black/80 to-transparent">
                    <button
                      onClick={captureCameraPhoto}
                      disabled={!!cameraError}
                      className="px-6 py-3 rounded-full bg-white text-black font-semibold disabled:opacity-50"
                    >
                      Capture
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex-1 relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  onSendMessage?.(message);
                  setMessage('');
                }
              }}
              placeholder="Ask me anything..."
                className={`w-full px-6 py-4 rounded-xl focus:outline-none focus:ring-2 transition-all ${isDark ? 'bg-white/5 border border-white/10 text-zinc-200 placeholder-zinc-500 focus:border-purple-500/50 focus:bg-white/10 focus:ring-purple-500/20' : 'bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-indigo-500/10 shadow-sm'}`}
            />
            <div className={`absolute inset-0 rounded-xl opacity-0 focus-within:opacity-100 transition-opacity -z-10 blur-xl ${isDark ? 'bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-cyan-500/10' : 'bg-gradient-to-r from-indigo-200/40 via-sky-200/30 to-cyan-100/40'}`} />
            {micError && (
              <div className={`${isDark ? 'absolute -bottom-16 left-0 right-0 rounded-xl border px-4 py-3 text-xs backdrop-blur-xl border-red-500/30 bg-red-500/10 text-red-200' : 'mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700'}`}>
                <p className={`font-semibold ${isDark ? 'text-red-100' : 'text-red-800'}`}>Microphone not available</p>
                <p className="mt-1 leading-5">{micError} Allow microphone access in the browser site settings, then refresh and try again.</p>
              </div>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleVoiceInput}
            title={isRecording ? 'Stop voice input' : 'Start voice input'}
            className={`p-3 rounded-xl transition-all ${
              isRecording
                ? 'bg-red-500 text-white shadow-lg shadow-red-500/50 animate-pulse'
                : isDark
                  ? 'bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-blue-400 border border-white/10 hover:border-blue-500/30'
                  : 'bg-slate-50 hover:bg-white text-slate-500 hover:text-indigo-600 border border-slate-200 hover:border-indigo-200 shadow-sm'
            }`}
          >
            <Mic className="w-5 h-5" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              onSendMessage?.(message);
              setMessage('');
            }}
            className="p-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30 transition-all"
          >
            <Send className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
