import {FormEvent, useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {ArrowUpRight, Check, Copy, Instagram, Mail, Send} from 'lucide-react';
import {ARTIST_EMAIL, INSTAGRAM_URL} from '../data/artworks';

interface ContactSectionProps {
  prefilledSubject: string | null;
}

const INQUIRY_TYPES = [
  'Custom Portrait Commission',
  'Original Artwork Inquiry',
  'Editorial Collaboration',
  'General Hello',
];

export default function ContactSection({prefilledSubject}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setInquiryType('Original Artwork Inquiry');
      setMessage(
        `Hello Yash, I would love to inquire about "${prefilledSubject}" or discuss a similar custom piece.`,
      );
      setSubmitted(false);
      setErrorMsg(null);
    }
  }, [prefilledSubject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ARTIST_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg('Please fill in your name, email address, and message before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address so Yash can reply.');
      return;
    }

    setErrorMsg(null);
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-[#0A0A0E] relative overflow-hidden"
    >
      {/* Subtle Violet Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 w-[480px] h-[480px] rounded-full bg-[#7C3AED]/10 blur-[140px]"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Studio Links & Instagram */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <div className="text-xs sm:text-sm font-medium tracking-wide text-[#C4B5FD] mb-3">
                Contact Me · Commissions &amp; Inquiries
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#F4F2F8] [text-wrap:balance]">
                Begin a Conversation
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#A8A3B8] leading-relaxed">
                Whether you are looking to commission a bespoke charcoal portrait, inquire
                about an original plate, or collaborate on an editorial project, I would love
                to hear from you.
              </p>
            </div>

            {/* Direct Channels */}
            <div className="space-y-4 pt-4 border-t border-[#23232F]">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 p-5 rounded-xl bg-[#0E0E13] border border-[#23232F] hover:border-[#8B5CF6]/70 hover:shadow-[0_0_36px_-10px_rgba(139,92,246,0.4)] transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-md bg-[#14141C] border border-[#23232F] flex items-center justify-center text-[#C4B5FD] group-hover:text-white group-hover:border-[#8B5CF6]/60 transition-colors">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[#706B82]">Instagram Studio Feed</div>
                    <div className="text-sm sm:text-base font-medium text-[#F4F2F8] group-hover:text-[#E9D5FF] transition-colors">
                      @yash_kalvankar
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#A8A3B8] group-hover:text-[#C4B5FD] transition-colors shrink-0" />
              </a>

              <div className="flex items-center justify-between gap-4 p-5 rounded-xl bg-[#0E0E13] border border-[#23232F]">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-md bg-[#14141C] border border-[#23232F] flex items-center justify-center text-[#C4B5FD] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#706B82]">Direct Email</div>
                    <div className="text-sm font-medium text-[#F4F2F8] truncate">
                      {ARTIST_EMAIL}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#C4B5FD] bg-[#14141C] border border-[#23232F] hover:border-[#8B5CF6]/60 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#C4B5FD]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Inquiry Form */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 lg:p-10 rounded-xl bg-[#0E0E13] border border-[#23232F]">
              {submitted ? (
                <div className="py-10 text-center space-y-5">
                  <div className="w-12 h-12 mx-auto rounded-full bg-[#7C3AED]/20 border border-[#8B5CF6]/60 flex items-center justify-center text-[#C4B5FD]">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-3xl text-[#F4F2F8]">
                    Message Received, {name.trim()}
                  </h3>
                  <p className="max-w-md mx-auto text-sm sm:text-base text-[#A8A3B8] leading-relaxed">
                    Thank you for reaching out regarding <span className="text-[#F4F2F8]">{inquiryType}</span>.
                    Yash responds personally to studio inquiries—you can also message directly on
                    Instagram for quick sketch previews.
                  </p>
                  <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#F4F2F8] border border-[#23232F] bg-[#14141C] hover:border-[#8B5CF6]/60 rounded-md transition-colors cursor-pointer"
                    >
                      Send Another Note
                    </button>
                    <a
                      href={`mailto:${ARTIST_EMAIL}?subject=${encodeURIComponent(
                        `[ART BY YASH] ${inquiryType}`,
                      )}&body=${encodeURIComponent(message)}`}
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#7C3AED] hover:bg-[#8B5CF6] rounded-md transition-colors"
                    >
                      <span>Open in Mail App</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Inquiry Type Selector */}
                  <div>
                    <label className="block text-xs font-medium text-[#A8A3B8] mb-2.5">
                      Inquiry Focus
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {INQUIRY_TYPES.map((type) => {
                        const active = inquiryType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setInquiryType(type)}
                            className={`min-h-[42px] px-3.5 py-2 text-xs font-medium rounded-md border text-left transition-all cursor-pointer ${
                              active
                                ? 'bg-[#7C3AED]/18 border-[#8B5CF6] text-[#F4F2F8]'
                                : 'bg-[#14141C] border-[#23232F] text-[#A8A3B8] hover:text-[#F4F2F8] hover:border-[#8B5CF6]/40'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#A8A3B8] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Aarav Mehta"
                        required
                        className="w-full min-h-[44px] px-4 py-2.5 text-sm text-[#F4F2F8] placeholder:text-[#706B82] bg-[#060608] border border-[#23232F] rounded-md focus:outline-none focus:border-[#8B5CF6] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#A8A3B8] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        className="w-full min-h-[44px] px-4 py-2.5 text-sm text-[#F4F2F8] placeholder:text-[#706B82] bg-[#060608] border border-[#23232F] rounded-md focus:outline-none focus:border-[#8B5CF6] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#A8A3B8] mb-2"
                    >
                      Your Message or Commission Idea
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your vision, preferred paper size, or the artwork you are drawn to..."
                      required
                      className="w-full px-4 py-3 text-sm text-[#F4F2F8] placeholder:text-[#706B82] bg-[#060608] border border-[#23232F] rounded-md focus:outline-none focus:border-[#8B5CF6] transition-colors resize-y"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-xs text-[#F4B4D4] bg-[#7C3AED]/10 border border-[#8B5CF6]/40 rounded-md px-4 py-2.5"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-[#706B82]">
                      Direct studio response within 24–48 hours.
                    </span>
                    <motion.button
                      type="submit"
                      whileHover={{scale: 1.02}}
                      whileTap={{scale: 0.97}}
                      transition={{duration: 0.16}}
                      className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#7C3AED] hover:bg-[#8B5CF6] rounded-md transition-all duration-200 shadow-[0_0_24px_-6px_rgba(139,92,246,0.6)] hover:shadow-[0_0_32px_-4px_rgba(168,85,247,0.75)] cursor-pointer whitespace-nowrap"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Inquiry</span>
                    </motion.button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
