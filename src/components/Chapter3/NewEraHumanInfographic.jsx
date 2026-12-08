import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Cpu,
  Lightbulb,
  ShieldCheck,
  RefreshCw,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  MousePointerClick
} from 'lucide-react';

// =========================================================================
// INTERACTIVE 1: INFOGRAPHIC TƯƠNG TÁC (SCMP-INSPIRED RADIAL ORBITAL VIZ)
// "Con người Việt Nam trong kỷ nguyên mới"
// Giữ nguyên văn 100% thông điệp, trung tâm, 5 năng lực & lời kết
// =========================================================================
const COMPETENCIES = [
  {
    id: 'tri-thuc',
    code: '01',
    name: 'Tri thức',
    label: '01. Tri thức',
    icon: BookOpen,
    angleDeg: -90,
    color: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.45)',
    gradient: 'from-[#F59E0B] to-[#B45309]',
    tagBg: 'bg-amber-500/15 text-amber-300 border-amber-400/35',
    content:
      'Không ngừng học hỏi, tích lũy kiến thức, làm chủ chuyên môn và vận dụng tri thức vào thực tiễn.'
  },
  {
    id: 'cong-nghe',
    code: '02',
    name: 'Công nghệ',
    label: '02. Công nghệ',
    icon: Cpu,
    angleDeg: -18,
    color: '#38BDF8',
    glow: 'rgba(56, 189, 248, 0.45)',
    gradient: 'from-[#38BDF8] to-[#0284C7]',
    tagBg: 'bg-sky-500/15 text-sky-300 border-sky-400/35',
    content:
      'Chủ động tiếp cận, ứng dụng và làm chủ công nghệ số; thích ứng với những thay đổi của khoa học và công nghệ.'
  },
  {
    id: 'sang-tao',
    code: '03',
    name: 'Sáng tạo',
    label: '03. Sáng tạo',
    icon: Lightbulb,
    angleDeg: 54,
    color: '#F43F5E',
    glow: 'rgba(244, 63, 94, 0.45)',
    gradient: 'from-[#FB7185] to-[#BE123C]',
    tagBg: 'bg-rose-500/15 text-rose-300 border-rose-400/35',
    content:
      'Có tư duy độc lập, dám đổi mới, tìm kiếm giải pháp và tạo ra những giá trị mới trong học tập, lao động.'
  },
  {
    id: 'trach-nhiem',
    code: '04',
    name: 'Trách nhiệm',
    label: '04. Trách nhiệm',
    icon: ShieldCheck,
    angleDeg: 126,
    color: '#34D399',
    glow: 'rgba(52, 211, 153, 0.45)',
    gradient: 'from-[#34D399] to-[#059669]',
    tagBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
    content:
      'Có ý thức với bản thân, cộng đồng và xã hội; đề cao tinh thần cống hiến, kỷ luật và trách nhiệm công dân.'
  },
  {
    id: 'thich-ung',
    code: '05',
    name: 'Thích ứng',
    label: '05. Thích ứng',
    icon: RefreshCw,
    angleDeg: 198,
    color: '#C084FC',
    glow: 'rgba(192, 132, 252, 0.45)',
    gradient: 'from-[#C084FC] to-[#7E22CE]',
    tagBg: 'bg-purple-500/15 text-purple-300 border-purple-400/35',
    content:
      'Sẵn sàng trước những biến động, chủ động học hỏi kỹ năng mới và thích nghi với môi trường làm việc, đời sống thay đổi.'
  }
];

const CX = 260;
const CY = 250;
const ORBIT_R = 172;

function polarToXY(angleDeg, radius = ORBIT_R) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CX + radius * Math.cos(rad),
    y: CY + radius * Math.sin(rad)
  };
}

export default function NewEraHumanInfographic() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeItem = COMPETENCIES[activeIdx];
  const ActiveIcon = activeItem.icon;

  const handlePrev = () =>
    setActiveIdx((prev) => (prev - 1 + COMPETENCIES.length) % COMPETENCIES.length);
  const handleNext = () =>
    setActiveIdx((prev) => (prev + 1) % COMPETENCIES.length);

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.75, ease: 'easeOut' }}
      className="my-12 sm:my-16 rounded-3xl overflow-hidden border border-[#810100]/30 shadow-[0_28px_70px_-18px_rgba(27,23,23,0.35)] bg-[#170909] text-[#FAF9F5]"
    >
      {/* Top Crimson-Gold Editorial Accent Bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#810100] via-[#F5B82E] to-[#810100]" />

      {/* =================================================================
          HEADER: CHỦ ĐỀ, TIÊU ĐỀ & THÔNG ĐIỆP CHÍNH
         ================================================================= */}
      <div className="relative px-6 sm:px-10 pt-8 sm:pt-10 pb-6 text-center border-b border-white/10 bg-gradient-to-b from-[#2A0B0B]/90 to-transparent overflow-hidden">
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-40 bg-amber-400/10 blur-3xl rounded-full" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 text-[11px] font-bold tracking-[0.2em] uppercase mb-3.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Interactive Infographic • Giáo dục và đào tạo</span>
          </div>

          <h4 className="font-anton text-2xl sm:text-3xl md:text-4xl text-[#FAF9F5] uppercase tracking-wide leading-tight">
            Con người Việt Nam trong kỷ nguyên mới
          </h4>

          <p className="mt-3 max-w-3xl mx-auto text-sm sm:text-base text-[#EDEBDD]/80 leading-relaxed text-center">
            Giáo dục không chỉ trang bị tri thức mà còn góp phần hình thành những con người có năng lực, bản lĩnh và trách nhiệm, đáp ứng yêu cầu phát triển đất nước.
          </p>
        </div>
      </div>

      {/* =================================================================
          MAIN INTERACTIVE STAGE: RADIAL SUNBURST ORBIT + EDITORIAL DOSSIER
         ================================================================= */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center p-5 sm:p-8 lg:p-10 bg-[radial-gradient(ellipse_65%_65%_at_30%_50%,rgba(129,1,0,0.22),transparent_70%)]">
        {/* LEFT: SCMP-Style Precision 5-Branch Radial Hub & Orbit */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="relative w-full max-w-[500px] aspect-[520/500] select-none">
            {/* Precision Blueprint SVG Layer */}
            <svg
              viewBox="0 0 520 500"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="centerAura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={activeItem.color} stopOpacity="0.28" />
                  <stop offset="65%" stopColor="#810100" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#170909" stopOpacity="0" />
                </radialGradient>
                <filter
                  id="beamGlow"
                  filterUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="520"
                  height="500"
                >
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Soft ambient halo behind center */}
              <circle cx={CX} cy={CY} r="215" fill="url(#centerAura)" />

              {/* Concentric Editorial Radar Rings */}
              <circle
                cx={CX}
                cy={CY}
                r={ORBIT_R + 36}
                fill="none"
                stroke="#EDEBDD"
                strokeOpacity="0.06"
                strokeWidth="1"
              />
              <circle
                cx={CX}
                cy={CY}
                r={ORBIT_R}
                fill="none"
                stroke="#EDEBDD"
                strokeOpacity="0.16"
                strokeWidth="1.2"
                strokeDasharray="5 7"
              />
              <circle
                cx={CX}
                cy={CY}
                r="102"
                fill="none"
                stroke="#F5B82E"
                strokeOpacity="0.22"
                strokeWidth="1"
                strokeDasharray="3 5"
              />

              {/* Pentagon Polygon subtly connecting the 5 skills */}
              <polygon
                points={COMPETENCIES.map((c) => {
                  const p = polarToXY(c.angleDeg, ORBIT_R);
                  return `${p.x},${p.y}`;
                }).join(' ')}
                fill="none"
                stroke="#EDEBDD"
                strokeOpacity="0.09"
                strokeWidth="1"
              />

              {/* 5 Radiating Branches with Glowing Active Beam + Energy Pulse */}
              {COMPETENCIES.map((item, idx) => {
                const start = polarToXY(item.angleDeg, 78);
                const end = polarToXY(item.angleDeg, ORBIT_R - 48);
                const isActive = idx === activeIdx;

                return (
                  <g key={item.id}>
                    <line
                      x1={start.x}
                      y1={start.y}
                      x2={end.x}
                      y2={end.y}
                      stroke={isActive ? item.color : '#EDEBDD'}
                      strokeOpacity={isActive ? 0.95 : 0.18}
                      strokeWidth={isActive ? 3.5 : 1.5}
                      strokeDasharray={isActive ? undefined : '4 5'}
                      filter={isActive ? 'url(#beamGlow)' : undefined}
                      className="transition-all duration-300"
                    />
                    {isActive && (
                      <>
                        {/* Animated pulse traveling from center to selected branch */}
                        <circle r="4.5" fill="#FFF8D6" filter="url(#beamGlow)">
                          <animateMotion
                            dur="1.5s"
                            repeatCount="indefinite"
                            path={`M ${start.x} ${start.y} L ${end.x} ${end.y}`}
                          />
                        </circle>
                        <circle
                          cx={start.x}
                          cy={start.y}
                          r="3.5"
                          fill={item.color}
                        />
                        <circle
                          cx={end.x}
                          cy={end.y}
                          r="3.5"
                          fill={item.color}
                        />
                      </>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Rotating Golden Pointer Arc around Center Hub */}
            <motion.div
              animate={{ rotate: activeItem.angleDeg + 90 }}
              transition={{ type: 'spring', stiffness: 180, damping: 22 }}
              style={{
                left: `${(CX / 520) * 100}%`,
                top: `${(CY / 500) * 100}%`
              }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-[178px] h-[178px] sm:w-[196px] sm:h-[196px] z-10"
            >
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <path
                  d="M 65 18 A 88 88 0 0 1 135 18"
                  fill="none"
                  stroke={activeItem.color}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* CENTER HUB MEDALLION: CON NGƯỜI VIỆT NAM THỜI ĐẠI MỚI */}
            <div
              style={{
                left: `${(CX / 520) * 100}%`,
                top: `${(CY / 500) * 100}%`,
                boxShadow: `0 0 42px ${activeItem.glow}, inset 0 0 22px rgba(255,215,0,0.16)`
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10 w-[142px] h-[142px] sm:w-[162px] sm:h-[162px] rounded-full bg-gradient-to-br from-[#9E1413] via-[#750303] to-[#2E0404] border-2 border-amber-300/60 flex flex-col items-center justify-center p-4 text-center transition-shadow duration-500"
            >
              <div className="w-6 h-6 rounded-full bg-amber-300/15 border border-amber-300/50 flex items-center justify-center mb-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              </div>
              <span className="font-anton text-[12px] sm:text-[14px] leading-snug tracking-wider uppercase text-[#FFF8E1]">
                CON NGƯỜI VIỆT NAM THỜI ĐẠI MỚI
              </span>
            </div>

            {/* 5 INTERACTIVE ORBITAL SKILL MEDALLIONS */}
            {COMPETENCIES.map((item, idx) => {
              const pos = polarToXY(item.angleDeg, ORBIT_R);
              const Icon = item.icon;
              const isActive = idx === activeIdx;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  whileHover={{ scale: 1.09 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    left: `${(pos.x / 520) * 100}%`,
                    top: `${(pos.y / 500) * 100}%`,
                    boxShadow: isActive ? `0 0 32px ${item.glow}` : undefined,
                    borderColor: isActive ? item.color : 'rgba(255,255,255,0.16)'
                  }}
                  aria-pressed={isActive}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 w-[90px] h-[90px] sm:w-[106px] sm:h-[106px] rounded-full flex flex-col items-center justify-center p-2 text-center border-2 transition-all duration-300 cursor-pointer focus:outline-none ${
                    isActive
                      ? `bg-gradient-to-br ${item.gradient} text-neutral-950 scale-105`
                      : 'bg-[#261111]/95 text-[#FAF9F5] hover:bg-[#361616]'
                  }`}
                >
                  <div
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center mb-1 transition-colors ${
                      isActive ? 'bg-black/20 text-white' : 'bg-white/8'
                    }`}
                    style={!isActive ? { color: item.color } : undefined}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <span
                    className={`font-anton text-[10px] sm:text-xs tracking-wide uppercase leading-tight ${
                      isActive ? 'text-white drop-shadow-sm' : 'text-[#FAF9F5]/90'
                    }`}
                  >
                    {item.code}. {item.name}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <p className="text-center text-xs text-[#EDEBDD]/60 mt-1 flex items-center gap-1.5 italic">
            <MousePointerClick className="w-3.5 h-3.5 text-amber-300" />
            <span>Nhấn vào từng biểu tượng năng lực trên vòng tròn để khám phá chi tiết</span>
          </p>
        </div>

        {/* RIGHT: SCULPTED EDITORIAL DETAIL DOSSIER */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-2xl sm:rounded-3xl bg-white/[0.06] backdrop-blur-md p-6 sm:p-8 border border-white/15 shadow-2xl overflow-hidden"
            >
              {/* Colored Top Edge Accent */}
              <div
                className="absolute top-0 inset-x-0 h-1"
                style={{
                  background: `linear-gradient(90deg, transparent, ${activeItem.color}, transparent)`
                }}
              />

              {/* Giant Sculptural Number Watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-3 right-4 font-anton text-[96px] leading-none opacity-[0.08]"
                style={{ color: activeItem.color }}
              >
                {activeItem.code}
              </span>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-5">
                  <div
                    className={`w-13 h-13 rounded-2xl bg-gradient-to-br ${activeItem.gradient} text-white flex items-center justify-center shadow-lg shrink-0`}
                  >
                    <ActiveIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] border mb-1 ${activeItem.tagBg}`}
                    >
                      Nhóm năng lực {activeItem.code} / 05
                    </span>
                    <h5 className="font-anton text-2xl sm:text-3xl text-[#FAF9F5] tracking-wide">
                      {activeItem.label}
                    </h5>
                  </div>
                </div>

                <p className="font-lora text-base sm:text-lg text-[#FAF9F5]/95 leading-[1.8] text-justify mb-6">
                  {activeItem.content}
                </p>

                {/* 5 Numbered Quick Pills */}
                <div className="flex flex-wrap gap-2 pt-5 border-t border-white/10">
                  {COMPETENCIES.map((c, idx) => {
                    const isSel = idx === activeIdx;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        style={
                          isSel
                            ? { backgroundColor: c.color, borderColor: c.color }
                            : undefined
                        }
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                          isSel
                            ? 'text-neutral-950 font-bold shadow-md'
                            : 'bg-white/5 text-[#EDEBDD]/80 border-white/15 hover:border-white/40 hover:text-white'
                        }`}
                      >
                        {c.label}
                      </button>
                    );
                  })}
                </div>

                {/* Prev / Next Navigation */}
                <div className="mt-5 flex items-center justify-between text-xs text-[#EDEBDD]/70">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/8 hover:bg-white/15 text-[#FAF9F5] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Nhánh trước</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/8 hover:bg-white/15 text-[#FAF9F5] transition-colors cursor-pointer"
                  >
                    <span>Nhánh tiếp theo</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* =================================================================
          FOOTER CONCLUSION MESSAGE
         ================================================================= */}
      <div className="px-6 sm:px-10 py-5 bg-gradient-to-r from-[#240909] via-[#340C0C] to-[#240909] border-t border-amber-300/20 text-center">
        <p className="max-w-3xl mx-auto text-sm sm:text-base font-medium italic text-[#F7E7B8] text-center leading-relaxed">
          Một nền giáo dục tiến bộ không chỉ tạo ra những người có kiến thức mà còn bồi dưỡng những công dân có năng lực, bản lĩnh và khát vọng đóng góp cho đất nước.
        </p>
      </div>
    </motion.div>
  );
}
