import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Landmark,
  Building2,
  Users,
  ArrowRight,
  ArrowLeftRight,
  MousePointerClick,
  Network,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from 'lucide-react';

// =========================================================================
// INTERACTIVE 2: INTERACTIVE FLOWCHART (MPEC-INSPIRED TRIPARTITE ECOSYSTEM)
// "Ba chủ thể cùng kiến tạo tương lai đất nước"
// Mô hình tam giác 3 đỉnh + 6 mối liên kết (3 một chiều → và 3 hai chiều ↔)
// Giữ nguyên văn 100% thông điệp, trung tâm, 3 chủ thể, 6 liên kết & lời kết
// =========================================================================
const ACTORS = [
  {
    id: 'nha-nuoc',
    kind: 'actor',
    code: '01',
    title: 'NHÀ NƯỚC',
    shortName: 'Nhà nước',
    role: 'Kiến tạo và dẫn dắt',
    icon: Landmark,
    color: '#F43F5E',
    glow: 'rgba(244, 63, 94, 0.45)',
    gradient: 'from-[#E11D48] to-[#881337]',
    tagBg: 'bg-rose-500/15 text-rose-300 border-rose-400/35',
    // Top vertex of SVG 520x460
    x: 260,
    y: 72,
    content:
      'Hoàn thiện thể chế, cải cách hành chính, xây dựng môi trường đầu tư minh bạch, bảo đảm quyền và lợi ích hợp pháp của người dân.'
  },
  {
    id: 'doanh-nghiep',
    kind: 'actor',
    code: '02',
    title: 'DOANH NGHIỆP',
    shortName: 'Doanh nghiệp',
    role: 'Đổi mới và phát triển',
    icon: Building2,
    color: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.45)',
    gradient: 'from-[#F59E0B] to-[#B45309]',
    tagBg: 'bg-amber-500/15 text-amber-300 border-amber-400/35',
    // Bottom-right vertex
    x: 430,
    y: 370,
    content:
      'Đầu tư sản xuất, ứng dụng khoa học công nghệ, đổi mới sáng tạo, tạo việc làm và đóng góp vào tăng trưởng kinh tế.'
  },
  {
    id: 'nhan-dan',
    kind: 'actor',
    code: '03',
    title: 'NHÂN DÂN',
    shortName: 'Nhân dân',
    role: 'Chủ thể và động lực',
    icon: Users,
    color: '#10B981',
    glow: 'rgba(16, 185, 129, 0.45)',
    gradient: 'from-[#10B981] to-[#047857]',
    tagBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
    // Bottom-left vertex
    x: 90,
    y: 370,
    content:
      'Tham gia lao động, sáng tạo, đóng góp ý kiến, giám sát hoạt động quản lý và thụ hưởng thành quả phát triển.'
  }
];

const RELATIONS = [
  {
    id: 'nn-to-dn',
    kind: 'relation',
    direction: 'one-way',
    edge: 'right',
    title: 'Nhà nước → Doanh nghiệp',
    shortLabel: 'Nhà nước → Doanh nghiệp',
    color: '#FB7185',
    glow: 'rgba(251, 113, 133, 0.45)',
    tagBg: 'bg-rose-500/15 text-rose-300 border-rose-400/35',
    content:
      'Hoàn thiện thể chế, tháo gỡ rào cản, tạo môi trường thuận lợi cho hoạt động sản xuất, kinh doanh.'
  },
  {
    id: 'dn-to-nd',
    kind: 'relation',
    direction: 'one-way',
    edge: 'bottom',
    title: 'Doanh nghiệp → Nhân dân',
    shortLabel: 'Doanh nghiệp → Nhân dân',
    color: '#FBBF24',
    glow: 'rgba(251, 191, 36, 0.45)',
    tagBg: 'bg-amber-500/15 text-amber-300 border-amber-400/35',
    content: 'Tạo việc làm, nâng cao thu nhập, cung cấp hàng hóa và dịch vụ.'
  },
  {
    id: 'nd-to-nn',
    kind: 'relation',
    direction: 'one-way',
    edge: 'left',
    title: 'Nhân dân → Nhà nước',
    shortLabel: 'Nhân dân → Nhà nước',
    color: '#34D399',
    glow: 'rgba(52, 211, 153, 0.45)',
    tagBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
    content:
      'Tham gia đóng góp ý kiến, giám sát và phản ánh những vấn đề từ thực tiễn.'
  },
  {
    id: 'nn-bi-nd',
    kind: 'relation',
    direction: 'two-way',
    edge: 'left',
    title: 'Nhà nước ↔ Nhân dân',
    shortLabel: 'Nhà nước ↔ Nhân dân',
    color: '#38BDF8',
    glow: 'rgba(56, 189, 248, 0.45)',
    tagBg: 'bg-sky-500/15 text-sky-300 border-sky-400/35',
    content:
      'Bảo đảm quyền làm chủ, nâng cao chất lượng phục vụ và củng cố niềm tin xã hội.'
  },
  {
    id: 'dn-bi-nn',
    kind: 'relation',
    direction: 'two-way',
    edge: 'right',
    title: 'Doanh nghiệp ↔ Nhà nước',
    shortLabel: 'Doanh nghiệp ↔ Nhà nước',
    color: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.45)',
    tagBg: 'bg-amber-500/15 text-amber-300 border-amber-400/35',
    content:
      'Phối hợp thực hiện các mục tiêu phát triển, thúc đẩy đổi mới sáng tạo.'
  },
  {
    id: 'nd-bi-dn',
    kind: 'relation',
    direction: 'two-way',
    edge: 'bottom',
    title: 'Nhân dân ↔ Doanh nghiệp',
    shortLabel: 'Nhân dân ↔ Doanh nghiệp',
    color: '#C084FC',
    glow: 'rgba(192, 132, 252, 0.45)',
    tagBg: 'bg-purple-500/15 text-purple-300 border-purple-400/35',
    content:
      'Người lao động, người tiêu dùng và lực lượng tham gia tạo ra giá trị kinh tế.'
  }
];

const ONE_WAY_RELATIONS = RELATIONS.filter((r) => r.direction === 'one-way');
const TWO_WAY_RELATIONS = RELATIONS.filter((r) => r.direction === 'two-way');
const ALL_ITEMS = [...ACTORS, ...RELATIONS];

// SVG Paths for the 3 edges (outer curved arc for 1-way flow →, inner path for 2-way exchange ↔)
const EDGE_PATHS = {
  right: {
    oneWayId: 'nn-to-dn',
    twoWayId: 'dn-bi-nn',
    // Nhà nước (top) → Doanh nghiệp (bottom-right)
    outerPath: 'M 294 114 Q 396 202 414 318',
    innerPath: 'M 284 128 L 392 316',
    innerReverse: 'M 392 316 L 284 128',
    pillPos: { left: '75.5%', top: '44%' },
    pairLabel: 'Nhà nước • Doanh nghiệp'
  },
  bottom: {
    oneWayId: 'dn-to-nd',
    twoWayId: 'nd-bi-dn',
    // Doanh nghiệp (bottom-right) → Nhân dân (bottom-left)
    outerPath: 'M 366 392 Q 260 442 154 392',
    innerPath: 'M 348 370 L 172 370',
    innerReverse: 'M 172 370 L 348 370',
    pillPos: { left: '50%', top: '87.5%' },
    pairLabel: 'Doanh nghiệp • Nhân dân'
  },
  left: {
    oneWayId: 'nd-to-nn',
    twoWayId: 'nn-bi-nd',
    // Nhân dân (bottom-left) → Nhà nước (top)
    outerPath: 'M 106 318 Q 124 202 226 114',
    innerPath: 'M 128 316 L 236 128',
    innerReverse: 'M 236 128 L 128 316',
    pillPos: { left: '24.5%', top: '44%' },
    pairLabel: 'Nhân dân • Nhà nước'
  }
};

export default function ThreePillarsFlowchart() {
  const [selectedId, setSelectedId] = useState('nha-nuoc');
  const activeIdx = Math.max(
    0,
    ALL_ITEMS.findIndex((item) => item.id === selectedId)
  );
  const activeItem = ALL_ITEMS[activeIdx] || ACTORS[0];

  const handlePrev = () => {
    const prevIdx = (activeIdx - 1 + ALL_ITEMS.length) % ALL_ITEMS.length;
    setSelectedId(ALL_ITEMS[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (activeIdx + 1) % ALL_ITEMS.length;
    setSelectedId(ALL_ITEMS[nextIdx].id);
  };

  const isEdgeConnectedToActiveActor = (edgeName) => {
    if (activeItem.kind !== 'actor') return false;
    if (activeItem.id === 'nha-nuoc') return edgeName === 'left' || edgeName === 'right';
    if (activeItem.id === 'doanh-nghiep') return edgeName === 'right' || edgeName === 'bottom';
    if (activeItem.id === 'nhan-dan') return edgeName === 'left' || edgeName === 'bottom';
    return false;
  };

  const ActiveActorIcon =
    activeItem.kind === 'actor'
      ? activeItem.icon
      : activeItem.direction === 'one-way'
      ? ArrowRight
      : ArrowLeftRight;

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
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[520px] h-40 bg-amber-400/10 blur-3xl rounded-full" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 text-[11px] font-bold tracking-[0.2em] uppercase mb-3.5">
            <Network className="w-3.5 h-3.5 text-amber-300" />
            <span>Interactive Flowchart • Nhà nước kiến tạo, phục vụ Nhân dân</span>
          </div>

          <h4 className="font-anton text-2xl sm:text-3xl md:text-4xl text-[#FAF9F5] uppercase tracking-wide leading-tight">
            Ba chủ thể cùng kiến tạo tương lai đất nước
          </h4>

          <p className="mt-3 max-w-3xl mx-auto text-sm sm:text-base text-[#EDEBDD]/80 leading-relaxed text-center">
            Phát triển đất nước là quá trình có sự phối hợp giữa Nhà nước, doanh nghiệp và Nhân dân, trong đó mỗi chủ thể đảm nhận một vai trò riêng nhưng có mối quan hệ gắn kết.
          </p>
        </div>
      </div>

      {/* =================================================================
          MAIN INTERACTIVE STAGE: TRIPARTITE ECOSYSTEM + EDITORIAL INSPECTOR
         ================================================================= */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center p-5 sm:p-8 lg:p-10 bg-[radial-gradient(ellipse_65%_65%_at_30%_50%,rgba(129,1,0,0.22),transparent_70%)]">
        {/* LEFT: MPEC-Inspired Tripartite Triangle Ecosystem Diagram */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="relative w-full max-w-[520px] aspect-[520/460] select-none">
            <svg
              viewBox="0 0 520 460"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="triCoreAura" cx="50%" cy="56%" r="48%">
                  <stop offset="0%" stopColor={activeItem.color} stopOpacity="0.25" />
                  <stop offset="65%" stopColor="#810100" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#170909" stopOpacity="0" />
                </radialGradient>
                <filter
                  id="triGlow"
                  filterUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="520"
                  height="460"
                >
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <marker
                  id="triArrowGold"
                  markerWidth="8"
                  markerHeight="8"
                  refX="6"
                  refY="4"
                  orient="auto-start-reverse"
                >
                  <path d="M0,1 L7,4 L0,7 Z" fill="#F5B82E" />
                </marker>
                <marker
                  id="triArrowActive"
                  markerWidth="8"
                  markerHeight="8"
                  refX="6"
                  refY="4"
                  orient="auto-start-reverse"
                >
                  <path d="M0,1 L7,4 L0,7 Z" fill={activeItem.color} />
                </marker>
                <marker
                  id="triArrowMuted"
                  markerWidth="7"
                  markerHeight="7"
                  refX="6"
                  refY="3.5"
                  orient="auto-start-reverse"
                >
                  <path d="M0,1 L6,3.5 L0,6 Z" fill="#EDEBDD" fillOpacity="0.32" />
                </marker>
              </defs>

              {/* Soft Ambient Aura */}
              <circle cx="260" cy="258" r="218" fill="url(#triCoreAura)" />

              {/* Outer Dashed Circumcircle */}
              <circle
                cx="260"
                cy="258"
                r="196"
                fill="none"
                stroke="#EDEBDD"
                strokeOpacity="0.1"
                strokeWidth="1.2"
                strokeDasharray="5 7"
              />

              {/* Subtle Inner Triangle Surface */}
              <polygon
                points="260,72 430,370 90,370"
                fill="#810100"
                fillOpacity="0.1"
                stroke="#F5B82E"
                strokeOpacity="0.12"
                strokeWidth="1"
              />

              {/* Subtle Radial Spokes from Center Core to the 3 Pillars */}
              {ACTORS.map((actor) => {
                const isActorActive = activeItem.id === actor.id;
                return (
                  <line
                    key={`spoke-${actor.id}`}
                    x1="260"
                    y1="258"
                    x2={actor.x}
                    y2={actor.y}
                    stroke={isActorActive ? actor.color : '#EDEBDD'}
                    strokeOpacity={isActorActive ? 0.55 : 0.1}
                    strokeWidth={isActorActive ? 2 : 1}
                    strokeDasharray="3 5"
                    className="transition-all duration-300"
                  />
                );
              })}

              {/* 3 Dual-Track Triangle Edges (Outer 1-way → + Inner 2-way ↔) */}
              {Object.entries(EDGE_PATHS).map(([edgeKey, edge]) => {
                const isOneWaySelected = selectedId === edge.oneWayId;
                const isTwoWaySelected = selectedId === edge.twoWayId;
                const isActorLinked = isEdgeConnectedToActiveActor(edgeKey);

                const outerActive = isOneWaySelected || isActorLinked;
                const innerActive = isTwoWaySelected || isActorLinked;

                const outerColor = isOneWaySelected
                  ? activeItem.color
                  : isActorLinked
                  ? activeItem.color
                  : '#EDEBDD';

                const innerColor = isTwoWaySelected
                  ? activeItem.color
                  : isActorLinked
                  ? '#F5B82E'
                  : '#EDEBDD';

                return (
                  <g key={edgeKey}>
                    {/* Outer Curved 1-Way Flow Track (→) */}
                    <path
                      d={edge.outerPath}
                      fill="none"
                      stroke={outerColor}
                      strokeOpacity={isOneWaySelected ? 0.95 : isActorLinked ? 0.65 : 0.22}
                      strokeWidth={isOneWaySelected ? 3.5 : isActorLinked ? 2.2 : 1.5}
                      strokeDasharray={outerActive ? undefined : '5 5'}
                      markerEnd={
                        isOneWaySelected
                          ? 'url(#triArrowActive)'
                          : isActorLinked
                          ? 'url(#triArrowActive)'
                          : 'url(#triArrowMuted)'
                      }
                      filter={isOneWaySelected ? 'url(#triGlow)' : undefined}
                      className="transition-all duration-300"
                    />

                    {/* Inner Straight 2-Way Exchange Track (↔) */}
                    <path
                      d={edge.innerPath}
                      fill="none"
                      stroke={innerColor}
                      strokeOpacity={isTwoWaySelected ? 0.95 : isActorLinked ? 0.5 : 0.18}
                      strokeWidth={isTwoWaySelected ? 3.5 : isActorLinked ? 2 : 1.4}
                      strokeDasharray={innerActive ? undefined : '3 5'}
                      markerStart={
                        isTwoWaySelected
                          ? 'url(#triArrowActive)'
                          : isActorLinked
                          ? 'url(#triArrowGold)'
                          : 'url(#triArrowMuted)'
                      }
                      markerEnd={
                        isTwoWaySelected
                          ? 'url(#triArrowActive)'
                          : isActorLinked
                          ? 'url(#triArrowGold)'
                          : 'url(#triArrowMuted)'
                      }
                      filter={isTwoWaySelected ? 'url(#triGlow)' : undefined}
                      className="transition-all duration-300"
                    />

                    {/* Animated Light Pulse along Active 1-Way Arc */}
                    {(isOneWaySelected || isActorLinked) && (
                      <circle
                        r={isOneWaySelected ? '4.5' : '3.2'}
                        fill="#FFF8D6"
                        filter="url(#triGlow)"
                      >
                        <animateMotion
                          dur={isOneWaySelected ? '1.8s' : '2.6s'}
                          repeatCount="indefinite"
                          path={edge.outerPath}
                        />
                      </circle>
                    )}

                    {/* Dual Opposing Animated Light Pulses along Active 2-Way Track */}
                    {isTwoWaySelected && (
                      <>
                        <circle r="4.2" fill="#FFF8D6" filter="url(#triGlow)">
                          <animateMotion
                            dur="1.7s"
                            repeatCount="indefinite"
                            path={edge.innerPath}
                          />
                        </circle>
                        <circle r="4.2" fill="#FFF8D6" filter="url(#triGlow)">
                          <animateMotion
                            dur="1.7s"
                            repeatCount="indefinite"
                            path={edge.innerReverse}
                          />
                        </circle>
                      </>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* CENTER CORE MEDALLION: CHUNG SỨC KIẾN TẠO PHÁT TRIỂN */}
            <div
              style={{
                left: '50%',
                top: '56.1%',
                boxShadow: `0 0 38px ${activeItem.glow}, inset 0 0 20px rgba(255,215,0,0.16)`
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10 w-[124px] h-[124px] sm:w-[140px] sm:h-[140px] rounded-full bg-gradient-to-br from-[#9E1413] via-[#750303] to-[#2E0404] border-2 border-amber-300/60 flex flex-col items-center justify-center p-3 text-center transition-shadow duration-500 pointer-events-none"
            >
              <div className="w-5 h-5 rounded-full bg-amber-300/15 border border-amber-300/50 flex items-center justify-center mb-1">
                <Sparkles className="w-3 h-3 text-amber-300" />
              </div>
              <span className="font-anton text-[11px] sm:text-[13px] tracking-wider uppercase text-[#FFF8E1] leading-snug block">
                CHUNG SỨC KIẾN TẠO PHÁT TRIỂN
              </span>
            </div>

            {/* 3 DUAL-MODE CLICKABLE EDGE CONTROLLERS ([ → | ↔ ]) */}
            {Object.entries(EDGE_PATHS).map(([edgeKey, edge]) => {
              const oneWayRel = RELATIONS.find((r) => r.id === edge.oneWayId);
              const twoWayRel = RELATIONS.find((r) => r.id === edge.twoWayId);
              const isOneWayActive = selectedId === edge.oneWayId;
              const isTwoWayActive = selectedId === edge.twoWayId;

              return (
                <div
                  key={`ctrl-${edgeKey}`}
                  style={edge.pillPos}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-1 p-1 rounded-full bg-[#240D0D]/95 border border-white/20 shadow-[0_8px_22px_rgba(0,0,0,0.45)] backdrop-blur-md"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(edge.oneWayId)}
                    title={oneWayRel?.title}
                    aria-label={oneWayRel?.title}
                    style={
                      isOneWayActive
                        ? { backgroundColor: oneWayRel.color, borderColor: oneWayRel.color }
                        : undefined
                    }
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                      isOneWayActive
                        ? 'text-neutral-950 scale-105 shadow-md'
                        : 'bg-white/5 text-[#EDEBDD]/80 border-transparent hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedId(edge.twoWayId)}
                    title={twoWayRel?.title}
                    aria-label={twoWayRel?.title}
                    style={
                      isTwoWayActive
                        ? { backgroundColor: twoWayRel.color, borderColor: twoWayRel.color }
                        : undefined
                    }
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                      isTwoWayActive
                        ? 'text-neutral-950 scale-105 shadow-md'
                        : 'bg-white/5 text-[#EDEBDD]/80 border-transparent hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </div>
              );
            })}

            {/* 3 INTERACTIVE TRIANGLE VERTEX PILLARS */}
            {ACTORS.map((actor) => {
              const Icon = actor.icon;
              const isSelected = selectedId === actor.id;

              return (
                <motion.button
                  key={actor.id}
                  type="button"
                  onClick={() => setSelectedId(actor.id)}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                  style={{
                    left: `${(actor.x / 520) * 100}%`,
                    top: `${(actor.y / 460) * 100}%`,
                    boxShadow: isSelected ? `0 0 34px ${actor.glow}` : undefined,
                    borderColor: isSelected ? actor.color : 'rgba(255,255,255,0.18)'
                  }}
                  aria-pressed={isSelected}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-30 w-[114px] sm:w-[138px] rounded-2xl p-2.5 sm:p-3 text-center border-2 transition-all duration-300 cursor-pointer focus:outline-none ${
                    isSelected
                      ? `bg-gradient-to-br ${actor.gradient} text-white scale-105`
                      : 'bg-[#261111]/95 text-[#FAF9F5] hover:bg-[#361616] shadow-xl'
                  }`}
                >
                  <div
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl mx-auto mb-1.5 flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-black/20 text-white' : 'bg-white/8'
                    }`}
                    style={!isSelected ? { color: actor.color } : undefined}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <span className="font-anton text-xs sm:text-sm tracking-wide uppercase block leading-tight">
                    {actor.title}
                  </span>
                  <span
                    className={`text-[10px] sm:text-[11px] block mt-0.5 leading-tight ${
                      isSelected ? 'text-white/90' : 'text-[#EDEBDD]/65'
                    }`}
                  >
                    {actor.role}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <p className="text-center text-xs text-[#EDEBDD]/60 mt-1 flex items-center gap-1.5 italic">
            <MousePointerClick className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>Nhấn vào từng chủ thể hoặc các nút mũi tên → / ↔ trên cạnh tam giác để khám phá</span>
          </p>
        </div>

        {/* RIGHT: SCULPTED EDITORIAL INSPECTOR + STRUCTURED DIRECTORY */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Active Actor / Relation Detail Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-2xl sm:rounded-3xl bg-white/[0.06] backdrop-blur-md p-5 sm:p-7 border border-white/15 shadow-2xl overflow-hidden"
            >
              {/* Colored Top Edge Accent */}
              <div
                className="absolute top-0 inset-x-0 h-1"
                style={{
                  background: `linear-gradient(90deg, transparent, ${activeItem.color}, transparent)`
                }}
              />

              <div className="relative z-10">
                <div className="flex items-start gap-3.5 mb-4">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border border-white/15 shadow-lg"
                    style={{
                      backgroundColor: `${activeItem.color}22`,
                      color: activeItem.color
                    }}
                  >
                    <ActiveActorIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    {activeItem.kind === 'actor' && (
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.16em] border mb-1.5 ${activeItem.tagBg}`}
                      >
                        {`Chủ thể • ${activeItem.role}`}
                      </span>
                    )}
                    <h5 className="font-anton text-xl sm:text-2xl text-[#FAF9F5] tracking-wide leading-tight">
                      {activeItem.title}
                    </h5>
                  </div>
                </div>

                <p className="font-lora text-[15px] sm:text-base text-[#FAF9F5]/95 leading-[1.8] text-justify">
                  {activeItem.content}
                </p>

                {/* Prev / Next Cycle Bar */}
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#EDEBDD]/70">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/8 hover:bg-white/15 text-[#FAF9F5] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Mục trước</span>
                  </button>
                  <span className="text-[11px] font-semibold tracking-wider text-[#EDEBDD]/55">
                    {String(activeIdx + 1).padStart(2, '0')} / {String(ALL_ITEMS.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/8 hover:bg-white/15 text-[#FAF9F5] transition-colors cursor-pointer"
                  >
                    <span>Tiếp theo</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Compact Structured Directory: 3 Chủ thể + 6 Mối liên kết */}
          <div className="rounded-2xl bg-white/[0.04] p-4 sm:p-5 border border-white/12 space-y-4">
            {/* Row 1: 3 Chủ thể */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300/90 mb-2 text-left">
                3 Chủ thể trung tâm
              </p>
              <div className="grid grid-cols-3 gap-2">
                {ACTORS.map((actor) => {
                  const isSel = selectedId === actor.id;
                  return (
                    <button
                      key={`chip-${actor.id}`}
                      type="button"
                      onClick={() => setSelectedId(actor.id)}
                      style={
                        isSel
                          ? { backgroundColor: actor.color, borderColor: actor.color }
                          : undefined
                      }
                      className={`px-2.5 py-1.5 rounded-xl text-center text-xs font-bold transition-all cursor-pointer border truncate ${
                        isSel
                          ? 'text-white shadow-md'
                          : 'bg-white/5 text-[#EDEBDD]/85 border-white/15 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {actor.shortName}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row 2: 6 Mối liên kết (grouped into 1-way & 2-way) */}
            <div className="pt-3 border-t border-white/10">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300/90 mb-2.5 text-left">
                6 Mối liên kết giữa 3 chủ thể
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {RELATIONS.map((rel) => {
                  const isSel = selectedId === rel.id;
                  return (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => setSelectedId(rel.id)}
                      style={
                        isSel
                          ? { backgroundColor: rel.color, borderColor: rel.color }
                          : undefined
                      }
                      className={`w-full px-3 py-2 rounded-xl text-left text-xs font-semibold transition-all cursor-pointer border ${
                        isSel
                          ? 'text-neutral-950 font-bold shadow-md'
                          : 'bg-white/5 text-[#EDEBDD]/85 border-white/12 hover:border-white/35 hover:text-white'
                      }`}
                    >
                      {rel.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================
          FOOTER CONCLUSION MESSAGE
         ================================================================= */}
      <div className="px-6 sm:px-10 py-5 bg-gradient-to-r from-[#240909] via-[#340C0C] to-[#240909] border-t border-amber-300/20 text-center">
        <p className="max-w-3xl mx-auto text-sm sm:text-base font-medium italic text-[#F7E7B8] text-center leading-relaxed">
          Khi Nhà nước kiến tạo môi trường thuận lợi, doanh nghiệp phát huy năng lực đổi mới và Nhân dân được bảo đảm quyền làm chủ, các nguồn lực xã hội sẽ được kết nối, tạo thành sức mạnh chung cho phát triển đất nước.
        </p>
      </div>
    </motion.div>
  );
}
