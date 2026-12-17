import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sprout, 
  Factory, 
  TrendingUp, 
  Receipt, 
  ArrowRight, 
  SlidersHorizontal, 
  PieChart as PieChartIcon, 
  Calendar,
  Layers,
  CheckCircle2,
  Info
} from 'lucide-react';

// Data strictly reflecting the content of Image 4 from user
export const SECTORS = [
  {
    id: 'agriculture',
    name: 'Nông, lâm nghiệp và thủy sản',
    shortName: 'Nông nghiệp & thủy sản',
    color: '#16A34A', // Fresh vibrant emerald green
    bgBadge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    glowColor: 'rgba(22, 163, 74, 0.45)',
    icon: Sprout,
    data1986: {
      percentage: 36.76,
      rank: 'Vị trí thứ 1',
      rankBadge: 'Tỷ trọng cao nhất',
      desc: 'Năm 1986, nông nghiệp chiếm tỷ trọng cao nhất (36,76%) trong quy mô nền kinh tế, đóng vai trò bảo đảm an ninh lương thực và giải quyết việc làm cho đại đa số dân cư thời kỳ đầu Đổi mới.'
    },
    data2024: {
      percentage: 11.86,
      rank: 'Vị trí thứ 3',
      rankBadge: 'Tỷ trọng thấp nhất',
      desc: 'Đến năm 2024, khu vực này chỉ còn chiếm 11,86% (tỷ trọng thấp nhất), nhưng cơ cấu đã chuyển mạnh từ chiều rộng sang nông nghiệp công nghệ cao, sinh thái và xuất khẩu hàng tỷ USD.'
    },
    trendSummary: 'Chuyển dịch giảm 24,90% (từ vị trí thứ 1 xuống vị trí thứ 3), minh chứng cho quy luật công nghiệp hóa tất yếu.'
  },
  {
    id: 'industry',
    name: 'Công nghiệp, xây dựng',
    shortName: 'Công nghiệp & xây dựng',
    color: '#810100', // Brand Burgundy Crimson
    bgBadge: 'bg-red-50 text-[#810100] border-red-200',
    glowColor: 'rgba(129, 1, 0, 0.55)',
    icon: Factory,
    data1986: {
      percentage: 24.74,
      rank: 'Vị trí thứ 3',
      rankBadge: 'Tỷ trọng thấp nhất',
      desc: 'Năm 1986, khu vực công nghiệp và xây dựng chỉ chiếm 24,74%, tỷ trọng thấp nhất nền kinh tế do cơ sở vật chất, hạ tầng và năng lực sản xuất thời kỳ trước Đổi mới còn non trẻ.'
    },
    data2024: {
      percentage: 37.64,
      rank: 'Vị trí thứ 2',
      rankBadge: 'Vươn lên vị trí thứ 2',
      desc: 'Đến năm 2024, công nghiệp và xây dựng đã bứt phá ngoạn mục lên 37,64%, vươn lên vị trí thứ 2, trở thành động lực then chốt đưa Việt Nam trở thành công xưởng chế tạo của thế giới.'
    },
    trendSummary: 'Tăng vọt +12,90% (từ vị trí thứ 3 lên vị trí thứ 2), định hình nền tảng công nghiệp hóa hiện đại.'
  },
  {
    id: 'services',
    name: 'Dịch vụ',
    shortName: 'Dịch vụ',
    color: '#2563EB', // Vibrant Royal Cobalt Blue
    bgBadge: 'bg-blue-50 text-blue-800 border-blue-200',
    glowColor: 'rgba(37, 99, 235, 0.5)',
    icon: TrendingUp,
    data1986: {
      percentage: 29.18,
      rank: 'Vị trí thứ 2',
      rankBadge: 'Vị trí thứ 2',
      desc: 'Năm 1986, dịch vụ chiếm 29,18%, giữ vị trí thứ 2 trong cơ cấu kinh tế, chủ yếu xoay quanh các hoạt động lưu thông phân phối và dịch vụ thương nghiệp truyền thống.'
    },
    data2024: {
      percentage: 42.36,
      rank: 'Vị trí thứ 1',
      rankBadge: 'Vươn lên vị trí thứ 1',
      desc: 'Đến năm 2024, dịch vụ vươn lên vị trí dẫn đầu với 42,36% quy mô nền kinh tế, bùng nổ mạnh mẽ trong các lĩnh vực tài chính, thương mại số, logistics và du lịch quốc tế.'
    },
    trendSummary: 'Tăng vọt +13,18% (từ vị trí thứ 2 vươn lên dẫn đầu với 42,36%), khẳng định bước chuyển sang kinh tế tri thức.'
  },
  {
    id: 'taxes',
    name: 'Thuế sản phẩm (trừ trợ cấp)',
    shortName: 'Thuế sản phẩm',
    color: '#64748B', // Elegant Warm Slate
    bgBadge: 'bg-slate-50 text-slate-700 border-slate-200',
    glowColor: 'rgba(100, 116, 139, 0.4)',
    icon: Receipt,
    data1986: {
      percentage: 9.32,
      rank: 'Thuế & trợ cấp',
      rankBadge: 'Chỉ số tài khóa',
      desc: 'Theo số liệu Niên giám Thống kê GSO, thuế sản phẩm trừ trợ cấp sản phẩm năm 1986 chiếm 9,32% cơ cấu tổng sản phẩm nội địa.'
    },
    data2024: {
      percentage: 8.14,
      rank: 'Thuế & trợ cấp',
      rankBadge: 'Chỉ số tài khóa',
      desc: 'Năm 2024, thuế sản phẩm trừ trợ cấp sản phẩm chiếm 8,14%, thể hiện chính sách tài khóa ổn định và hỗ trợ kích cầu sản xuất kinh doanh.'
    },
    trendSummary: 'Duy trì tỷ trọng hợp lý theo chuẩn mực thống kê hệ thống tài khoản quốc gia (SNA).'
  }
];

// Helper: compute SVG pie slice path (supports both solid Pie Chart and Donut Chart)
function createPieSlice(startAngleDeg, endAngleDeg, outerR, innerR, cx, cy) {
  const startRad = ((startAngleDeg - 90) * Math.PI) / 180;
  const endRad = ((endAngleDeg - 90) * Math.PI) / 180;

  const x1 = cx + outerR * Math.cos(startRad);
  const y1 = cy + outerR * Math.sin(startRad);
  const x2 = cx + outerR * Math.cos(endRad);
  const y2 = cy + outerR * Math.sin(endRad);

  const largeArcFlag = endAngleDeg - startAngleDeg > 180 ? 1 : 0;

  // Solid Pie Chart: slice goes directly from center (cx, cy) to arc and back
  if (innerR <= 0) {
    return [
      `M ${cx} ${cy}`,
      `L ${x1} ${y1}`,
      `A ${outerR} ${outerR} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      'Z'
    ].join(' ');
  }

  const x3 = cx + innerR * Math.cos(endRad);
  const y3 = cy + innerR * Math.sin(endRad);
  const x4 = cx + innerR * Math.cos(startRad);
  const y4 = cy + innerR * Math.sin(startRad);

  return [
    `M ${x1} ${y1}`,
    `A ${outerR} ${outerR} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
    `L ${x3} ${y3}`,
    `A ${innerR} ${innerR} 0 ${largeArcFlag} 0 ${x4} ${y4}`,
    'Z'
  ].join(' ');
}

// Single Interactive Donut Chart with ABSOLUTE ZERO JITTER
function DonutChart({
  year,
  size = 300,
  outerRadius = 125,
  innerRadius = 82,
  hoveredSector,
  setHoveredSector,
  activeSectorId,
  showCenterHighlight = true
}) {
  const cx = size / 2;
  const cy = size / 2;

  // Compute angles
  let currentAngle = 0;
  const slices = SECTORS.map((sector) => {
    const data = year === 1986 ? sector.data1986 : sector.data2024;
    const sweep = (data.percentage / 100) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sweep;
    const midAngle = startAngle + sweep / 2;
    currentAngle = endAngle;

    return {
      sector,
      data,
      startAngle,
      endAngle,
      midAngle
    };
  });

  // Calculate default display for center when no slice is hovered
  const defaultLeadingSector = year === 1986 ? SECTORS[0] : SECTORS[2];
  const activeSector = hoveredSector 
    ? SECTORS.find((s) => s.id === hoveredSector) 
    : (activeSectorId ? SECTORS.find((s) => s.id === activeSectorId) : defaultLeadingSector);
  const activeData = activeSector ? (year === 1986 ? activeSector.data1986 : activeSector.data2024) : null;

  return (
    <div className="relative flex items-center justify-center select-none" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="overflow-visible"
      >
        <defs>
          {SECTORS.map((s) => (
            <filter key={`glow-${s.id}-${year}`} id={`glow-${s.id}-${year}`} x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor={s.color} floodOpacity="0.8" />
            </filter>
          ))}
          <filter id={`soft-shadow-${year}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#000000" floodOpacity="0.12" />
          </filter>
        </defs>

        {/* Ambient background ring */}
        <circle
          cx={cx}
          cy={cy}
          r={outerRadius}
          fill="none"
          stroke="#F3F4F6"
          strokeWidth="6"
        />

        {/* LAYER 1: Visual Presentation Slices (pointerEvents = none to eliminate any jitter) */}
        <g filter={`url(#soft-shadow-${year})`}>
          {slices.map(({ sector, data, startAngle, endAngle, midAngle }) => {
            const isHovered = hoveredSector === sector.id;
            const isDimmed = hoveredSector && !isHovered;

            // Offset outward by 10px when hovered
            const midRad = ((midAngle - 90) * Math.PI) / 180;
            const popDistance = isHovered ? 10 : 0;
            const offsetX = popDistance * Math.cos(midRad);
            const offsetY = popDistance * Math.sin(midRad);

            const pathD = createPieSlice(startAngle, endAngle, outerRadius, innerRadius, cx, cy);

            // Label position for solid pie chart
            const labelDist = outerRadius * 0.65;
            const labelX = cx + labelDist * Math.cos(midRad);
            const labelY = cy + labelDist * Math.sin(midRad);

            return (
              <g
                key={`visual-${sector.id}`}
                transform={`translate(${offsetX}, ${offsetY})`}
                style={{
                  transition: 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.15s ease',
                  pointerEvents: 'none'
                }}
              >
                <path
                  d={pathD}
                  fill={sector.color}
                  stroke="#FFFFFF"
                  strokeWidth={isHovered ? 3.5 : 2}
                  filter={isHovered ? `url(#glow-${sector.id}-${year})` : undefined}
                  opacity={isDimmed ? 0.45 : 1}
                  style={{
                    transformOrigin: `${cx}px ${cy}px`,
                    transition: 'opacity 0.15s ease'
                  }}
                />

                {/* Percentage label directly on each pie slice */}
                {innerRadius <= 0 && data.percentage >= 6 && (
                  <text
                    x={labelX}
                    y={labelY}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#FFFFFF"
                    className="font-anton text-sm sm:text-base font-normal pointer-events-none select-none tracking-wide"
                    style={{
                      filter: 'drop-shadow(0px 1px 3px rgba(0,0,0,0.85))'
                    }}
                  >
                    {data.percentage.toFixed(1).replace('.', ',')}%
                  </text>
                )}
              </g>
            );
          })}
        </g>

        {/* LAYER 2: Stationary, Unmoving Transparent Hit Targets (ZERO JITTER) */}
        <g>
          {slices.map(({ sector, startAngle, endAngle }) => {
            // Generous stationary hit area slice
            const hitPathD = createPieSlice(
              startAngle, 
              endAngle, 
              outerRadius + 8, 
              innerRadius > 0 ? innerRadius - 6 : 0, 
              cx, 
              cy
            );

            return (
              <path
                key={`hit-${sector.id}`}
                d={hitPathD}
                fill="transparent"
                stroke="transparent"
                strokeWidth={1}
                style={{ cursor: 'pointer', pointerEvents: 'all' }}
                onMouseEnter={() => setHoveredSector(sector.id)}
                onMouseLeave={() => setHoveredSector((prev) => (prev === sector.id ? null : prev))}
              />
            );
          })}
        </g>

        {/* Center decorative hub / circle */}
        {innerRadius > 0 ? (
          <circle
            cx={cx}
            cy={cy}
            r={innerRadius - 2}
            fill="#FFFFFF"
            stroke="#E5E7EB"
            strokeWidth="1.5"
            className="pointer-events-none shadow-sm"
          />
        ) : (
          <circle
            cx={cx}
            cy={cy}
            r={7}
            fill="#FFFFFF"
            stroke="#94A3B8"
            strokeWidth="2.5"
            className="pointer-events-none shadow-sm"
          />
        )}
      </svg>

      {/* Floating Tag / Tooltip when hovering a slice (Theo yêu cầu: có tag nhỏ ghi rõ số liệu và % từng năm) */}
      {hoveredSector && activeSector && activeData && (
        <div 
          className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1.5 rounded-full bg-neutral-900/95 text-white shadow-xl border border-neutral-700/80 pointer-events-none flex items-center gap-2 whitespace-nowrap animate-in fade-in zoom-in-95 duration-150 backdrop-blur-sm"
        >
          <span 
            className="w-2.5 h-2.5 rounded-[2px] shrink-0 shadow-sm" 
            style={{ backgroundColor: activeSector.color }} 
          />
          <span className="text-xs font-bold text-white">
            {activeSector.name}:
          </span>
          <span className="text-sm font-anton text-amber-300">
            {activeData.percentage.toFixed(2).replace('.', ',')}%
          </span>
          <span className="text-[10.5px] text-neutral-300 font-sans">
            (Năm {year})
          </span>
        </div>
      )}

      {/* Center Display Number (for Donut mode only when innerRadius > 0) */}
      {innerRadius > 0 && showCenterHighlight && activeData && (
        <div 
          className="absolute inset-0 flex flex-col items-center justify-center text-center p-2 pointer-events-none"
          style={{ width: size, height: size }}
        >
          <div 
            className="flex flex-col items-center justify-center px-1 pointer-events-none select-none"
            style={{ maxWidth: `${(innerRadius - 4) * 2}px` }}
          >
            <span className="text-[10.5px] sm:text-xs text-neutral-400 font-bold uppercase tracking-wider leading-none mb-1">
              Năm {year}
            </span>
            <span 
              className="font-anton text-2xl sm:text-[34px] tracking-tight leading-none my-0.5"
              style={{ color: activeSector.color }}
            >
              {activeData.percentage.toFixed(2).replace('.', ',')}%
            </span>
            <div className="flex items-center justify-center mt-1 px-1">
              <span className="text-[11px] sm:text-xs font-bold text-neutral-800 leading-tight text-center whitespace-normal">
                {activeSector.shortName}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function EconomicStructurePieChart() {
  const [selectedYear, setSelectedYear] = useState(1986);
  const [hoveredSector, setHoveredSector] = useState(null);
  const [viewMode, setViewMode] = useState('stepper'); // 'stepper' (như ảnh 1,2,3) | 'side-by-side' (2 biểu đồ cùng lúc)

  const activeSector = hoveredSector 
    ? SECTORS.find((s) => s.id === hoveredSector) 
    : (selectedYear === 1986 ? SECTORS[0] : SECTORS[2]);

  const currentYearData = selectedYear === 1986 ? activeSector.data1986 : activeSector.data2024;

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 text-neutral-800 shadow-xl border border-neutral-200/90 relative overflow-hidden">
      

      {/* Decorative Warm Ambient Glow (top-right only, không che text phía dưới) */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#810100]/5 rounded-full blur-3xl pointer-events-none" />


      {/* Header Bar */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#810100]/10 border border-[#810100]/20 text-[#810100] text-xs font-bold tracking-wider uppercase mb-3">
            <Layers className="w-3.5 h-3.5" />
            CƠ CẤU KINH TẾ THEO KHU VỰC (1986 - 2024)
          </div>
          <h3 className="font-anton text-2xl sm:text-3xl md:text-4xl uppercase tracking-wide text-[#1B1717] leading-[1.22]">
            Chuyển Dịch Mạnh Mẽ:
            <br className="hidden sm:block" /> Công Nghiệp Hóa &amp; Dịch Vụ Dẫn Đầu
          </h3>
          <p className="text-sm text-neutral-600 mt-2 max-w-3xl leading-relaxed">
            Minh chứng dữ liệu 40 năm Đổi mới: Tỷ trọng nông nghiệp thu hẹp để nhường chỗ cho công nghiệp - xây dựng và dịch vụ bứt phá trở thành 2 trụ cột kinh tế hiện đại.
          </p>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center bg-[#FAF9F5] p-1.5 rounded-2xl border border-neutral-200 shrink-0 self-start md:self-auto shadow-sm">
          <button
            onClick={() => setViewMode('stepper')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              viewMode === 'stepper'
                ? 'bg-[#810100] text-white shadow-md'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Tiến trình dòng thời gian</span>
          </button>
          <button
            onClick={() => setViewMode('side-by-side')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              viewMode === 'side-by-side'
                ? 'bg-[#810100] text-white shadow-md'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <PieChartIcon className="w-3.5 h-3.5" />
            <span>Đối chiếu 2 biểu đồ</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="relative z-10 py-6">
        {viewMode === 'stepper' ? (
          /* =========================================================
             MODE 1: STEPPER TIMELINE LAYOUT (THEO MẪU ẢNH 1, 2, 3)
             Left: Donut Chart | Right: Narrative Analysis
             Bottom: Glowing Timeline Stepper (1986 <-> 2024)
             ========================================================= */
          <div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: Big Interactive Donut Chart */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 sm:p-8 rounded-3xl bg-[#FAF9F5] border border-neutral-200/90 shadow-sm relative">
                {/* Active Year Badge */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-neutral-800 text-xs font-bold shadow-sm border border-neutral-200">
                  <Calendar className="w-3.5 h-3.5 text-[#810100]" />
                  <span>CƠ CẤU NĂM {selectedYear}</span>
                </div>

                <div className="my-2">
                  <DonutChart
                    year={selectedYear}
                    size={300}
                    outerRadius={125}
                    innerRadius={82}
                    hoveredSector={hoveredSector}
                    setHoveredSector={setHoveredSector}
                    activeSectorId={activeSector.id}
                  />
                </div>

                <p className="text-[11.5px] text-neutral-500 text-center italic mt-1 flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                  Rê chuột vào từng múi biểu đồ để làm sáng và phóng to số liệu
                </p>
              </div>

              {/* Right Column: Narrative Detail & Sector Stats */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span 
                      className="px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
                      style={{
                        backgroundColor: `${activeSector.color}15`,
                        color: activeSector.color,
                        border: `1px solid ${activeSector.color}40`
                      }}
                    >
                      {activeSector.name}
                    </span>
                    <span className="text-xs text-neutral-500 font-semibold">
                      {currentYearData.rankBadge}
                    </span>
                  </div>

                  <h4 
                    className="font-anton text-3xl sm:text-4xl md:text-5xl uppercase tracking-wide leading-none my-2"
                    style={{ color: activeSector.color }}
                  >
                    {currentYearData.percentage.toFixed(2).replace('.', ',')}%
                    <span className="text-base sm:text-lg font-sans font-normal text-neutral-600 ml-2.5 tracking-normal">
                      quy mô nền kinh tế
                    </span>
                  </h4>

                  <p className="text-base sm:text-[17px] text-neutral-700 leading-relaxed font-normal text-justify mt-3">
                    {currentYearData.desc}
                  </p>
                </div>

                {/* 3 Sector Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {SECTORS.slice(0, 3).map((sec) => {
                    const data = selectedYear === 1986 ? sec.data1986 : sec.data2024;
                    const isSelected = activeSector.id === sec.id;
                    const IconComp = sec.icon;

                    return (
                      <div
                        key={sec.id}
                        onMouseEnter={() => setHoveredSector(sec.id)}
                        onMouseLeave={() => setHoveredSector(null)}
                        className={`p-3.5 rounded-2xl cursor-pointer transition-all duration-150 border ${
                          isSelected
                            ? 'bg-white border-neutral-400 shadow-md ring-2 ring-[#810100]/20'
                            : 'bg-[#FAF9F5] hover:bg-white border-neutral-200/80 text-neutral-600'
                        }`}
                        style={{
                          borderLeftColor: sec.color,
                          borderLeftWidth: '4px'
                        }}
                      >
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-bold truncate text-neutral-800">{sec.shortName}</span>
                          <IconComp className="w-3.5 h-3.5" style={{ color: sec.color }} />
                        </div>
                        <div className="font-anton text-xl sm:text-2xl" style={{ color: sec.color }}>
                          {data.percentage.toFixed(2).replace('.', ',')}%
                        </div>
                        <div className="text-[11px] text-neutral-500 font-medium">
                          {data.rank}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 40-Year Transformation Insight Callout */}
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/90 flex items-start gap-3">
                  <div className="text-xs sm:text-sm text-neutral-800 leading-relaxed">
                    <strong className="text-[#810100]">Biến động gần 40 năm: </strong>
                    {activeSector.trendSummary}
                  </div>
                </div>

              </div>
            </div>

            {/* =========================================================
                BOTTOM HORIZONTAL TIMELINE STEPPER (CHUẨN ẢNH 1, 2, 3)
                Rail line passes through circles, labels placed cleanly below
               ========================================================= */}
            <div className="mt-10 pt-7">

              <div className="max-w-2xl mx-auto px-4">
                
                {/* ROW 1: Dedicated Node Track (Line passes strictly through circle centers) */}
                <div className="relative flex items-center justify-between h-12">
                  {/* Connecting Rail */}
                  <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-1 bg-neutral-200 rounded-full">
                    <div 
                      className="h-full bg-[#810100] rounded-full transition-all duration-300"
                      style={{
                        width: selectedYear === 1986 ? '0%' : '100%'
                      }}
                    />
                  </div>

                  {/* Node 1 Circle Button */}
                  <button 
                    onClick={() => setSelectedYear(1986)}
                    aria-label="Chọn năm 1986"
                    className="relative z-10 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 group focus:outline-none"
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                      selectedYear === 1986
                        ? 'bg-[#810100] ring-4 ring-red-200 scale-125 shadow-md'
                        : 'bg-white hover:bg-neutral-100 ring-2 ring-neutral-300'
                    }`}>
                      <div className={`w-2.5 h-2.5 rounded-full ${
                        selectedYear === 1986 ? 'bg-white' : 'bg-neutral-400'
                      }`} />
                    </div>
                  </button>

                  {/* Center Badge Indicator (Center of Rail) */}
                  <div className="hidden sm:flex flex-col items-center text-center px-4 py-1.5 rounded-xl bg-white border border-neutral-200 shadow-sm text-[11px] z-10">
                    <span className="font-bold text-[#810100]">Gần 4 thập kỷ chuyển dịch</span>
                    <span className="text-[10px] text-neutral-500">Công nghiệp hóa - Hiện đại hóa</span>
                  </div>

                  {/* Node 2 Circle Button */}
                  <button 
                    onClick={() => setSelectedYear(2024)}
                    aria-label="Chọn năm 2024"
                    className="relative z-10 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 group focus:outline-none"
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                      selectedYear === 2024
                        ? 'bg-[#810100] ring-4 ring-red-200 scale-125 shadow-md'
                        : 'bg-white hover:bg-neutral-100 ring-2 ring-neutral-300'
                    }`}>
                      <div className={`w-2.5 h-2.5 rounded-full ${
                        selectedYear === 2024 ? 'bg-white' : 'bg-neutral-400'
                      }`} />
                    </div>
                  </button>
                </div>

                {/* ROW 2: Labels Below Circles (Completely separated from rail, zero overlap) */}
                <div className="flex items-start justify-between mt-2.5 text-xs">
                  {/* Label 1986 */}
                  <div 
                    onClick={() => setSelectedYear(1986)}
                    className="cursor-pointer text-left sm:text-center w-40"
                  >
                    <span className={`block font-anton text-sm sm:text-base uppercase tracking-wider transition-colors ${
                      selectedYear === 1986 ? 'text-[#810100] font-bold' : 'text-neutral-500 hover:text-neutral-800'
                    }`}>
                      Năm 1986
                    </span>
                    <span className="block text-[11.5px] text-emerald-700 font-bold mt-0.5">
                      Nông nghiệp: 36,76% (Cao nhất)
                    </span>
                    <span className="block text-[10.5px] text-neutral-400 mt-0.5">
                      Khởi đầu Đổi mới
                    </span>
                  </div>

                  {/* Spacer for center */}
                  <div className="hidden sm:block w-36" />

                  {/* Label 2024 */}
                  <div 
                    onClick={() => setSelectedYear(2024)}
                    className="cursor-pointer text-right sm:text-center w-40"
                  >
                    <span className={`block font-anton text-sm sm:text-base uppercase tracking-wider transition-colors ${
                      selectedYear === 2024 ? 'text-[#810100] font-bold' : 'text-neutral-500 hover:text-neutral-800'
                    }`}>
                      Năm 2024
                    </span>
                    <span className="block text-[11.5px] text-blue-700 font-bold mt-0.5">
                      Dịch vụ: 42,36% (Cao nhất)
                    </span>
                    <span className="block text-[10.5px] text-neutral-400 mt-0.5">
                      Kỷ nguyên vươn mình
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        ) : (
          /* =========================================================
             MODE 2: SIDE-BY-SIDE 2 PIE CHARTS (ĐỐI CHIẾU SONG SONG 2 BIỂU ĐỒ)
             Hiển thị đồng thời 2 biểu đồ 1986 và 2024 cạnh nhau
             ========================================================= */
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              
              {/* Pie Chart 1: Năm 1986 */}
              <div className="bg-[#FAF9F5] p-6 sm:p-7 rounded-3xl border border-neutral-200 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold uppercase tracking-wider">
                    CƠ CẤU NĂM 1986
                  </span>
                  <span className="text-xs text-neutral-500 font-semibold">
                    Khởi đầu Đổi mới
                  </span>
                </div>

                <div className="flex justify-center my-3">
                  <DonutChart
                    year={1986}
                    size={270}
                    outerRadius={112}
                    innerRadius={72}
                    hoveredSector={hoveredSector}
                    setHoveredSector={setHoveredSector}
                    activeSectorId={hoveredSector || 'agriculture'}
                  />
                </div>

                {/* Breakdown List for 1986 */}
                <div className="space-y-2 mt-2 pt-3 text-xs">
                  {SECTORS.map((s) => {
                    const isHovered = hoveredSector === s.id;
                    return (
                      <div
                        key={s.id}
                        onMouseEnter={() => setHoveredSector(s.id)}
                        onMouseLeave={() => setHoveredSector(null)}
                        className={`flex items-center justify-between p-2 rounded-xl cursor-pointer transition-all ${
                          isHovered ? 'bg-white shadow-sm ring-1 ring-neutral-300' : 'hover:bg-white/60'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full shrink-0 shadow-sm" style={{ backgroundColor: s.color }} />
                          <span className={`font-medium ${isHovered ? 'text-neutral-900 font-bold' : 'text-neutral-700'}`}>
                            {s.shortName}
                          </span>
                        </div>
                        <span className="font-anton text-sm" style={{ color: s.color }}>
                          {s.data1986.percentage.toFixed(2).replace('.', ',')}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Pie Chart 2: Năm 2024 */}
              <div className="bg-[#FAF9F5] p-6 sm:p-7 rounded-3xl border border-neutral-200 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 border border-blue-300 text-xs font-bold uppercase tracking-wider">
                    CƠ CẤU NĂM 2024
                  </span>
                  <span className="text-xs text-neutral-500 font-semibold">
                    Hiện đại hóa & Bứt phá
                  </span>
                </div>

                <div className="flex justify-center my-3">
                  <DonutChart
                    year={2024}
                    size={270}
                    outerRadius={112}
                    innerRadius={72}
                    hoveredSector={hoveredSector}
                    setHoveredSector={setHoveredSector}
                    activeSectorId={hoveredSector || 'services'}
                  />
                </div>

                {/* Breakdown List for 2024 */}
                <div className="space-y-2 mt-2 pt-3 text-xs">
                  {SECTORS.map((s) => {
                    const isHovered = hoveredSector === s.id;
                    return (
                      <div
                        key={s.id}
                        onMouseEnter={() => setHoveredSector(s.id)}
                        onMouseLeave={() => setHoveredSector(null)}
                        className={`flex items-center justify-between p-2 rounded-xl cursor-pointer transition-all ${
                          isHovered ? 'bg-white shadow-sm ring-1 ring-neutral-300' : 'hover:bg-white/60'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full shrink-0 shadow-sm" style={{ backgroundColor: s.color }} />
                          <span className={`font-medium ${isHovered ? 'text-neutral-900 font-bold' : 'text-neutral-700'}`}>
                            {s.shortName}
                          </span>
                        </div>
                        <span className="font-anton text-sm" style={{ color: s.color }}>
                          {s.data2024.percentage.toFixed(2).replace('.', ',')}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Comparative Summary Table (Exact Numbers From Image 4) */}
            <div className="p-5 sm:p-6 rounded-3xl bg-[#FAF9F5] border border-neutral-200">
              <h5 className="font-anton text-base sm:text-lg text-[#1B1717] uppercase tracking-wide mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#810100]" />
                Bảng Đối Chiếu Cơ Cấu Kinh Tế 1986 vs 2024 (Theo Số Liệu Niên Giám Thống Kê)
              </h5>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-neutral-200 text-neutral-500">
                      <th className="pb-2.5 font-bold">Khu vực kinh tế</th>
                      <th className="pb-2.5 font-bold text-center">Năm 1986</th>
                      <th className="pb-2.5 font-bold text-center">Năm 2024</th>
                      <th className="pb-2.5 font-bold text-right">Xu hướng chuyển dịch 40 năm</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200/70">
                    {SECTORS.slice(0, 3).map((s) => (
                      <tr 
                        key={s.id}
                        onMouseEnter={() => setHoveredSector(s.id)}
                        onMouseLeave={() => setHoveredSector(null)}
                        className={`transition-colors cursor-pointer ${
                          hoveredSector === s.id ? 'bg-white font-semibold' : ''
                        }`}
                      >
                        <td className="py-2.5 flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-[2px] shrink-0" style={{ backgroundColor: s.color }} />
                          <span className="text-neutral-900">{s.name}</span>
                        </td>
                        <td className="py-2.5 text-center font-anton text-base" style={{ color: s.color }}>
                          {s.data1986.percentage.toFixed(2).replace('.', ',')}%
                        </td>
                        <td className="py-2.5 text-center font-anton text-base" style={{ color: s.color }}>
                          {s.data2024.percentage.toFixed(2).replace('.', ',')}%
                        </td>
                        <td className="py-2.5 text-right text-xs text-neutral-600">
                          {s.trendSummary}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}
      </div>

      {/* HIGH-CONTRAST HIGHLIGHT CARD: RÕ NÉT, ĐẬM ĐÀ, 100% SẮC NÉT KHÔNG BỊ MỜ */}
      <div 
        className="mt-4 p-4 sm:p-5 rounded-2xl shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs min-h-[76px] transition-all border"
        style={{
          backgroundColor: '#FFFFFF',
          borderColor: '#CBD5E1',
          borderLeftColor: activeSector.color,
          borderLeftWidth: '6px'
        }}
      >
        <div className="flex items-center gap-3.5">
          <div 
            className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm"
            style={{ backgroundColor: activeSector.color }}
          >
            <activeSector.icon 
              className="w-6 h-6 stroke-[2.5]" 
              style={{ color: '#FFFFFF', stroke: '#FFFFFF' }} 
            />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span 
                className="font-black text-sm sm:text-base tracking-tight"
                style={{ color: '#0F172A' }}
              >
                {activeSector.name}
              </span>
              <span 
                className="text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs"
                style={{
                  backgroundColor: '#F1F5F9',
                  color: '#0F172A',
                  border: '1px solid #CBD5E1'
                }}
              >
                {hoveredSector ? 'Đang xem chi tiết' : 'Khu vực nổi bật'}
              </span>
            </div>
            <div 
              className="text-xs sm:text-sm font-semibold mt-1 leading-snug"
              style={{ color: '#1E293B' }}
            >
              {activeSector.trendSummary}
            </div>
          </div>
        </div>
        
        <div 
          className="flex items-center gap-4 shrink-0 font-anton text-base pt-3 sm:pt-0"
          style={{ borderColor: '#E2E8F0' }}
        >
          <div>
            <span 
              className="text-[11px] block font-sans font-bold uppercase tracking-wider"
              style={{ color: '#475569' }}
            >
              Năm 1986:
            </span>
            <span className="text-xl sm:text-2xl font-anton" style={{ color: activeSector.color }}>
              {activeSector.data1986.percentage.toFixed(2).replace('.', ',')}%
            </span>
          </div>
          <ArrowRight className="w-5 h-5 stroke-[2.5]" style={{ color: '#475569' }} />
          <div>
            <span 
              className="text-[11px] block font-sans font-bold uppercase tracking-wider"
              style={{ color: '#475569' }}
            >
              Năm 2024:
            </span>
            <span className="text-xl sm:text-2xl font-anton" style={{ color: activeSector.color }}>
              {activeSector.data2024.percentage.toFixed(2).replace('.', ',')}%
            </span>
          </div>
        </div>
      </div>

      {/* Quote Footer */}
      <div className="mt-6 pt-4 text-xs text-neutral-500 text-center italic">

        "Cơ cấu kinh tế tiếp tục chuyển dịch theo hướng công nghiệp hóa, hiện đại hóa... khẳng định nội lực vững chắc và vị thế nền kinh tế năng động hàng đầu khu vực."
      </div>
    </div>
  );
}
