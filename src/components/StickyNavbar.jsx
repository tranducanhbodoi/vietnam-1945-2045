import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { ArrowUp, Sparkles } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'chuong-1', label: 'Chương I', shortLabel: 'C.I', subtitle: 'Sức mạnh lòng dân' },
  { id: 'chuong-2', label: 'Chương II', shortLabel: 'C.II', subtitle: 'Bốn thập niên Đổi mới' },
  { id: 'chuong-3', label: 'Chương III', shortLabel: 'C.III', subtitle: 'Vươn mình kỷ nguyên mới' },
  { id: 'mini-quiz', label: 'Mini Quiz', shortLabel: 'Quiz', subtitle: 'Thử tài hiểu biết', isQuiz: true },
];

export default function StickyNavbar() {
  const [activeTab, setActiveTab] = useState('chuong-1');
  const [isScrolled, setIsScrolled] = useState(false);
  const [readPercent, setReadPercent] = useState(0);

  // Smooth full-page reading progress bar
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const pct = Math.min(100, Math.max(0, Math.round(latest * 100)));
    setReadPercent((prev) => (prev === pct ? prev : pct));
  });

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 30);

      const scrollPosition = y + 150;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const item = NAV_ITEMS[i];
        const section = document.getElementById(item.id);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveTab(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 68;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 backdrop-blur-xl ${
        isScrolled
          ? 'bg-[#FAF9F5]/92 border-b border-[#810100]/20 shadow-[0_12px_34px_-14px_rgba(27,23,23,0.22)]'
          : 'bg-[#FAF9F5]/96 border-b border-[#810100]/12 shadow-sm'
      }`}
    >
      {/* Top Prestigious Crimson-Gold Accent Hairline */}
      <div className="h-[2.5px] w-full bg-gradient-to-r from-[#5C0000] via-[#810100] to-[#C88A1E]" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* LEFT: eMagazine Seal Emblem & Masthead Lockup */}
        <button
          type="button"
          onClick={scrollToTop}
          className="text-left group flex items-center gap-2.5 sm:gap-3 focus:outline-none shrink-0 cursor-pointer"
          title="Về đầu trang"
        >
          {/* Crimson & Gold Star Emblem */}
          <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#9E1110] via-[#810100] to-[#4E0000] ring-1 ring-[#D4A23C]/50 shadow-[0_4px_12px_rgba(129,1,0,0.28)] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#FFD700] drop-shadow-[0_1px_4px_rgba(255,215,0,0.45)]"
              fill="currentColor"
              aria-hidden="true"
            >
              <polygon points="12,2.2 14.9,8.3 21.6,9.2 16.7,13.9 17.9,20.5 12,17.3 6.1,20.5 7.3,13.9 2.4,9.2 9.1,8.3" />
            </svg>
          </div>

          {/* Masthead Text */}
          <div className="flex flex-col">
            <span className="hidden md:flex items-center gap-1.5 text-[9.5px] font-bold tracking-[0.22em] text-[#810100]/80 uppercase leading-none mb-0.5">
              <span>Emagazine Đặc Biệt</span>
              <span className="w-1 h-1 rounded-full bg-[#C88A1E]" />
              <span>1945 – 2045</span>
            </span>
            <span className="font-anton tracking-wider text-xs sm:text-sm md:text-[15px] text-[#1B1717] group-hover:text-[#810100] transition-colors uppercase leading-tight hidden sm:inline">
              Từ Mùa Thu 1945 Đến Khát Vọng 2045
            </span>
            <span className="font-anton tracking-wider text-xs text-[#810100] uppercase leading-tight sm:hidden">
              1945 – 2045
            </span>
          </div>
        </button>

        {/* CENTER / RIGHT: Segmented Pill Navigation with Sliding Active Pill */}
        <nav
          aria-label="Điều hướng chương"
          className="flex items-center p-1 rounded-full bg-[#EDEBDD]/90 border border-[#810100]/15 shadow-inner overflow-x-auto no-scrollbar"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                title={item.subtitle}
                className={`relative px-2.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs md:text-[13.5px] font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap cursor-pointer focus:outline-none ${
                  isActive
                    ? 'text-[#FAF9F5]'
                    : 'text-neutral-700 hover:text-[#810100]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavbarPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#810100] to-[#9E1413] shadow-[0_4px_14px_rgba(129,1,0,0.34)]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {item.isQuiz && (
                    <Sparkles
                      className={`w-3 h-3 hidden sm:inline ${
                        isActive ? 'text-[#FFD700]' : 'text-[#810100]/75'
                      }`}
                    />
                  )}
                  <span className="hidden sm:inline">{item.label}</span>
                  <span className="sm:hidden">{item.shortLabel}</span>
                </span>
              </button>
            );
          })}
        </nav>

        {/* FAR RIGHT (Desktop): Reading Progress Pill + Quick Top Button */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <div
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDEBDD]/80 border border-[#810100]/15 text-[11px] font-semibold text-neutral-700"
            title="Tiến độ đọc bài"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#810100]" />
            <span className="font-anton tracking-wider text-[#810100] min-w-[30px] text-right">
              {readPercent}%
            </span>
          </div>

          <AnimatePresence>
            {isScrolled && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                onClick={scrollToTop}
                aria-label="Lên đầu trang"
                title="Lên đầu trang"
                className="w-8 h-8 rounded-full bg-[#810100]/10 hover:bg-[#810100] text-[#810100] hover:text-[#FAF9F5] border border-[#810100]/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Live Reading Progress Bar */}
      <div className="relative w-full h-[2.5px] bg-[#810100]/10 overflow-hidden">
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#630000] via-[#810100] to-[#E5A93B]"
        />
      </div>
    </header>
  );
}
