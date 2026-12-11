import { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Send, Trash2, Info } from 'lucide-react';

const SUGGESTED_QUESTIONS = [
  'How can I manage period discomfort?',
  'What foods can I include during my period?',
  'Why do my moods change?',
  'How can I track my cycle?',
  'What self-care activities can I try?',
];

const DEMO_RESPONSES = {
  'how can i manage period discomfort?':
    'Gentle warmth (like a heating pad or warm water bag), light stretching, staying hydrated, and resting can help ease everyday discomfort. If pain feels severe or interferes with daily life, please consult a healthcare professional.',
  'what foods can i include during my period?':
    'Balanced meals with colorful fruits, leafy greens, iron-rich foods (such as lentils, beans, or spinach) paired with vitamin C, plus nuts and seeds can help support your energy.',
  'why do my moods change?':
    'Natural hormonal shifts across your menstrual cycle can influence energy, sleep, and emotions. Checking in with your feelings and giving yourself grace is a wonderful way to care for your mind.',
  'how can i track my cycle?':
    'You can note the first day of your period each month, how long it lasts, and any mood or body symptoms you notice. Over time, this helps you spot your own unique patterns.',
  'what self-care activities can i try?':
    'Try a 5-minute breathing exercise, sipping warm herbal tea, journaling, a slow walk, or simply resting under a cozy blanket.',
};

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  text: 'Hi! I’m your HerHarmony Wellness Companion 🌸 Ask me a general wellness question or tap a suggestion below. (Demo Mode — for general educational info only, not medical advice.)',
};

export default function WellnessAssistant() {
  const shouldReduceMotion = useReducedMotion();
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const key = trimmed.toLowerCase();
      const reply =
        DEMO_RESPONSES[key] ||
        'Thank you for sharing! In Demo Mode, I can offer general wellness tips on period comfort, nutrition, mood changes, cycle tracking, and self-care. For personal medical concerns or severe symptoms, please reach out to a healthcare professional.';

      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', text: reply },
      ]);
      setIsTyping(false);
    }, 650);
  };

  const clearChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setIsTyping(false);
  };

  return (
    <section
      id="assistant"
      className="relative py-24 sm:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#F8DCE8]/35 via-[#DCD5F3]/30 to-[#FFF9F5] overflow-hidden"
    >
      <div className="mx-auto max-w-4xl">
        {/* Header + Floating Mascot */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-10">
          <div className="text-center sm:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCD5F3]/80 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
              <Sparkles className="h-3.5 w-3.5" />
              Wellness Companion · Demo Mode
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#493748]">
              Meet Your Little Wellness Companion.
            </h2>
          </div>

          <motion.div
            animate={shouldReduceMotion ? {} : { y: [0, -8, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            className="shrink-0 w-20 h-24 rounded-[50%_50%_45%_45%] bg-gradient-to-b from-[#FFF9F5] via-[#F8DCE8] to-[#DCD5F3] shadow-lg flex flex-col items-center justify-center relative border border-white"
          >
            <div className="flex gap-3">
              <span className="w-2 h-1.5 border-t-2 border-[#493748] rounded-t-full" />
              <span className="w-2 h-1.5 border-t-2 border-[#493748] rounded-t-full" />
            </div>
            <span className="mt-1 text-lg">💖</span>
          </motion.div>
        </div>

        {/* Chat Interface */}
        <div className="glass-card rounded-[2.25rem] p-5 sm:p-7">
          <div className="flex items-center justify-between pb-4 border-b border-[#493748]/10">
            <span className="text-xs font-semibold text-[#6B4E69]">
              Demo Mode (No live AI API connected)
            </span>
            <button
              type="button"
              onClick={clearChat}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#493748]/70 hover:text-[#493748] cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear Chat
            </button>
          </div>

          {/* Messages */}
          <div className="h-72 overflow-y-auto py-4 space-y-3 pr-1">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[82%] rounded-3xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#493748] text-[#FFF9F5] rounded-br-md'
                      : 'bg-white/90 text-[#493748] border border-white shadow-sm rounded-bl-md'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="rounded-3xl rounded-bl-md bg-white/90 px-4 py-2.5 text-xs text-[#6B4E69] border border-white">
                  Companion is typing...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggested Questions */}
          <div className="pt-3 pb-4 flex flex-wrap gap-2">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="rounded-full bg-white/85 px-3.5 py-1.5 text-[11px] sm:text-xs font-medium text-[#493748] border border-[#493748]/10 hover:bg-[#F8DCE8]/70 transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a general wellness question..."
              className="flex-1 rounded-full bg-white/90 border border-[#493748]/15 px-4 py-2.5 text-sm text-[#493748] focus:outline-none focus:ring-2 focus:ring-[#F48FB1]"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#493748] text-[#FFF9F5] shadow-md disabled:opacity-50 cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-3 flex items-start gap-1.5 text-[11px] text-[#493748]/65">
            <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
            <span>
              Educational wellness information only. Not a substitute for professional
              medical advice, diagnosis, or treatment.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
