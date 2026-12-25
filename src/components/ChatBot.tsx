import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Msg = { from: "bot" | "user"; text: string };

const PHONE_DISPLAY = "081785 26092";
const PHONE_LINK = "tel:+918178526092";
const WHATSAPP_LINK = "https://wa.me/918178526092";
const EMAIL = "abdigitalsolution03@gmail.com";
const CANVA_LINK = "https://canva.link/lcj94orfkejnl0e";

const QUICK_REPLIES = [
  "Services",
  "Packages / Price",
  "Portfolio",
  "Contact / WhatsApp",
];

const GREETING =
  "Hello! I am the AB Digital Solution assistant. What would you like to know — services, packages, portfolio or contact details? Choose an option below or type your question.";

function botReply(raw: string): string {
  const q = raw.toLowerCase();

  if (/(price|package|packages|cost|charge|kitna|rate|silver|gold|platinum|plan)/.test(q)) {
    return "Our packages:\n• Silver — ₹20,000\n• Gold — ₹30,000\n• Platinum — ₹50,000\n\nTo choose the right package for your business, call or WhatsApp us: " + PHONE_DISPLAY;
  }
  if (/(service|services|kya karte|kya kaam|offer|setup|team|digital|marketing|website|seo|social|ads|reel|video|branding)/.test(q)) {
    return "AB Digital Solution helps businesses grow digitally. We first understand your business requirements, then provide the complete setup and team members as per your requirement. You also get a personal person available 24x7 for consultation.";
  }
  if (/(portfolio|work|kaam dikha|project|client|sample|example)/.test(q)) {
    return "You can see our work here:\n• Portfolio page: /portfolio\n• Video portfolio: " + CANVA_LINK;
  }
  if (/(contact|phone|number|call|whatsapp|email|mail|baat|sampark)/.test(q)) {
    return "You can contact us here:\n• Call / WhatsApp: " + PHONE_DISPLAY + "\n• Email: " + EMAIL;
  }
  if (/(team|founder|owner|ceo|avnish|boby|ansh)/.test(q)) {
    return "You can meet our team on the Team page: /team\nFounder & CEO: Avnish Yadav.";
  }
  if (/(location|address|kahan|kaha|delhi|ncr|office|city)/.test(q)) {
    return "For location and meeting details, please call or WhatsApp us: " + PHONE_DISPLAY + " — we will share the right details with you.";
  }
  if (/(start|shuru|join|kaise|process|onboard|begin)/.test(q)) {
    return "Getting started is easy — just call or WhatsApp us: " + PHONE_DISPLAY + ". We will first understand your business requirements, then plan the right setup and team for you.";
  }
  if (/(hi|hello|hey|namaste|hii|helo)/.test(q)) {
    return GREETING;
  }
  if (/(thank|shukriya|dhanyavad|ok|theek)/.test(q)) {
    return "Thank you! If you would like to know anything else, please ask, or call/WhatsApp us directly: " + PHONE_DISPLAY;
  }
  return "Sorry, I cannot answer that question here. You can talk to our team directly — Call/WhatsApp: " + PHONE_DISPLAY + " or Email: " + EMAIL + ". Ask me about services, packages, portfolio or contact details and I will help you right away.";
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ from: "bot", text: GREETING }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((m) => [...m, { from: "user", text: trimmed }]);
    setInput("");
    setTyping(true);
    window.setTimeout(() => {
      setMessages((m) => [...m, { from: "bot", text: botReply(trimmed) }]);
      setTyping(false);
    }, 700);
  };

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed bottom-[calc(env(safe-area-inset-bottom)+5.5rem)] right-4 md:right-8 z-[9998] h-14 px-4 rounded-full bg-[#60A5FA] border-3 border-[#111111] flex items-center gap-2 text-[#111111] font-bold shadow-[4px_4px_0px_#111111] hover:shadow-[6px_6px_0px_#111111] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-300"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
        <span className="hidden sm:inline">Chat with us</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-[calc(env(safe-area-inset-bottom)+9.5rem)] right-4 md:right-8 z-[9998] w-[calc(100vw-2rem)] max-w-[360px] max-h-[70vh] flex flex-col bg-white border-3 border-[#111111] rounded-2xl shadow-[6px_6px_0px_#111111] overflow-hidden"
            role="dialog"
            aria-label="AB Digital Solution chat"
          >
            <div className="flex items-center justify-between bg-[#111111] text-white px-4 py-3">
              <div>
                <p className="font-bold leading-tight">AB Digital Solution</p>
                <p className="text-xs text-[#60A5FA]">Assistant • 24x7 consultation</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center hover:bg-[#60A5FA] hover:text-[#111111] transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 py-3 space-y-2 bg-[#F8FAFC] min-h-[220px]">
              {messages.map((m, i) => (
                <div key={i} className={m.from === "user" ? "flex justify-end" : "flex justify-start"}>
                  <div
                    className={
                      m.from === "user"
                        ? "max-w-[85%] whitespace-pre-line break-words rounded-2xl rounded-br-sm bg-[#60A5FA] border-2 border-[#111111] text-[#111111] px-3 py-2 text-sm"
                        : "max-w-[85%] whitespace-pre-line break-words rounded-2xl rounded-bl-sm bg-white border-2 border-[#111111] text-[#111111] px-3 py-2 text-sm"
                    }
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-sm bg-white border-2 border-[#111111] px-3 py-2 text-sm text-gray-500">
                    Typing…
                  </div>
                </div>
              )}
            </div>

            <div className="px-3 pt-2 flex flex-wrap gap-2 bg-white">
              {QUICK_REPLIES.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full border-2 border-[#111111] bg-white hover:bg-[#60A5FA] transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="px-3 py-2 flex gap-2 bg-white">
              <a
                href={PHONE_LINK}
                className="flex-1 text-center text-sm font-bold px-3 py-2 rounded-xl border-2 border-[#111111] bg-[#111111] text-[#60A5FA] hover:bg-[#60A5FA] hover:text-[#111111] transition-colors"
              >
                Call: {PHONE_DISPLAY}
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="flex-1 text-center text-sm font-bold px-3 py-2 rounded-xl border-2 border-[#111111] bg-[#25D366] text-[#111111] hover:brightness-95 transition"
              >
                WhatsApp
              </a>
            </div>

            <form
              className="flex gap-2 px-3 pb-3 bg-white"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question…"
                aria-label="Type your question"
                className="flex-1 min-w-0 rounded-xl border-2 border-[#111111] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#60A5FA]"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl border-2 border-[#111111] bg-[#60A5FA] font-bold text-sm text-[#111111] hover:brightness-95 transition"
              >
                Send
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
