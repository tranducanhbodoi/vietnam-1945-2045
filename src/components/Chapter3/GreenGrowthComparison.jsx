import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Leaf,
  Sun,
  Factory,
  Recycle,
  Globe2,
  ArrowRight,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  LayoutGrid,
  SlidersHorizontal
} from 'lucide-react';

// =========================================================================
// INTERACTIVE 3: BEFORE - AFTER (LINEAR vs. CIRCULAR GREEN GROWTH)
// Giữ nguyên văn 100% tiêu đề, thông điệp, hai nửa mô hình, 5 tiêu chí & lời kết
// =========================================================================
const LINEAR_STEPS = [
  {
    code: '01',
    name: 'Khai thác',
    detail: 'Khai thác tài nguyên thô với cường độ cao, phụ thuộc nguồn lực hữu hạn.'
  },
  {
    code: '02',
    name: 'Sản xuất',
    detail: 'Chú trọng sản lượng, mở rộng quy mô và tiêu thụ nhiều năng lượng hóa thạch.'
  },
  {
    code: '03',
    name: 'Tiêu dùng',
    detail: 'Sản phẩm sử dụng theo chu kỳ ngắn, ít chú trọng khả năng tái sử dụng.'
  },
  {
    code: '04',
    name: 'Thải bỏ',
    detail: 'Chất thải xử lý sau khi phát sinh, gia tăng áp lực lên hệ sinh thái.'
  }
];

const CIRCULAR_STEPS = [
  {
    code: '01',
    name: 'Tiết kiệm',
    detail: 'Sử dụng tiết kiệm, hiệu quả nguyên liệu và thúc đẩy năng lượng sạch.'
  },
  {
    code: '02',
    name: 'Tái sử dụng',
    detail: 'Sản xuất sạch hơn, kéo dài vòng đời và giá trị sử dụng của sản phẩm.'
  },
  {
    code: '03',
    name: 'Tái chế',
    detail: 'Giảm thiểu chất thải, thu hồi và tái chế thành nguồn nguyên liệu mới.'
  },
  {
    code: '04',
    name: 'Tái tạo',
    detail: 'Giảm phát thải, bảo vệ và phục hồi cân bằng hệ sinh thái bền vững.'
  }
];

const CRITERIA = [
  {
    id: 'tai-nguyen',
    label: 'Tài nguyên',
    icon: Globe2,
    traditional: 'Khai thác và sử dụng tài nguyên với cường độ cao.',
    green: 'Sử dụng tiết kiệm, hiệu quả và thúc đẩy tái sử dụng.'
  },
  {
    id: 'nang-luong',
    label: 'Năng lượng',
    icon: Sun,
    traditional: 'Phụ thuộc nhiều vào nguồn năng lượng hóa thạch.',
    green: 'Tăng cường sử dụng năng lượng tái tạo và năng lượng sạch.'
  },
  {
    id: 'san-xuat',
    label: 'Sản xuất',
    icon: Factory,
    traditional: 'Chú trọng sản lượng và mở rộng quy mô.',
    green: 'Hướng đến sản xuất sạch hơn, tiết kiệm nguyên liệu và năng lượng.'
  },
  {
    id: 'chat-thai',
    label: 'Chất thải',
    icon: Recycle,
    traditional: 'Chủ yếu xử lý sau khi phát sinh.',
    green: 'Giảm thiểu chất thải, tái sử dụng và tái chế.'
  },
  {
    id: 'moi-truong',
    label: 'Môi trường',
    icon: Leaf,
    traditional: 'Có nguy cơ gia tăng áp lực lên hệ sinh thái.',
    green: 'Hướng đến giảm phát thải và bảo vệ hệ sinh thái.'
  }
];

export default function GreenGrowthComparison() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0); // 0..3 interactive flow stages
  const [viewMode, setViewMode] = useState('single'); // 'single' | 'all'

  const active = CRITERIA[selectedIdx];
  const ActiveIcon = active.icon;
  const activeLinearStep = LINEAR_STEPS[activeStepIdx];
  const activeCircularStep = CIRCULAR_STEPS[activeStepIdx];

  const handleCycleStep = () => {
    setActiveStepIdx((prev) => (prev + 1) % LINEAR_STEPS.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.75, ease: 'easeOut' }}
      className="my-10 sm:my-14 rounded-3xl bg-[#FAF9F5] border-2 border-[#810100]/20 shadow-xl overflow-hidden"
    >
      {/* =================================================================
          HEADER: CHỦ ĐỀ, TIÊU ĐỀ TRUNG TÂM & THÔNG ĐIỆP CHÍNH
         ================================================================= */}
      <div className="px-6 sm:px-10 pt-8 sm:pt-10 pb-6 text-center border-b border-[#810100]/12 bg-gradient-to-b from-[#EDEBDD]/75 to-transparent">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-800/10 border border-emerald-700/25 text-emerald-800 text-[11px] font-bold tracking-[0.18em] uppercase mb-3">
          <Leaf className="w-3.5 h-3.5" />
          <span>Phát triển xanh và bảo vệ môi trường</span>
        </div>

        <h4 className="font-anton text-xl sm:text-2xl md:text-3xl text-[#810100] uppercase tracking-wide leading-[1.24] max-w-4xl mx-auto">
          CHUYỂN ĐỔI MÔ HÌNH TĂNG TRƯỞNG:
          <br className="hidden sm:block" /> TỪ KHAI THÁC ĐẾN PHÁT TRIỂN BỀN VỮNG
        </h4>

        <p className="mt-3 max-w-4xl mx-auto text-sm sm:text-base text-neutral-700 leading-relaxed text-center">
          Phát triển kinh tế không chỉ hướng đến gia tăng sản lượng mà còn phải gắn với sử dụng hiệu quả
          <br className="hidden sm:block" /> tài nguyên, bảo vệ môi trường và bảo đảm chất lượng sống lâu dài.
        </p>
      </div>

      {/* =================================================================
          PHẦN 1: HAI NỬA ĐỐI CHIẾU TRỰC QUAN (MÔ HÌNH TUYẾN TÍNH vs. TUẦN HOÀN XANH)
         ================================================================= */}
      <div className="p-5 sm:p-8 lg:p-10 pb-4 sm:pb-6">
        <div className="relative grid grid-cols-1 lg:grid-cols-2 rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-neutral-300/70">
          {/* NỬA TRÁI: MÔ HÌNH TRUYỀN THỐNG (LINEAR) */}
          <div className="relative bg-gradient-to-br from-[#2B2523] via-[#3A312D] to-[#1F1B1A] text-[#F5F5F4] p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-200 text-xs font-anton tracking-widest uppercase">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-300" />
                MÔ HÌNH TRUYỀN THỐNG
              </span>
              <span className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                Kinh tế tuyến tính
              </span>
            </div>

            {/* Linear Flow Diagram: 01..04 Interactive Steps */}
            <div className="my-3 py-4 px-3 rounded-2xl bg-black/25 border border-white/10">
              <div className="flex items-start justify-between gap-1 sm:gap-2">
                {LINEAR_STEPS.map((step, i) => {
                  const isStepActive = i === activeStepIdx;
                  return (
                    <React.Fragment key={step.code}>
                      <button
                        type="button"
                        onClick={() => setActiveStepIdx(i)}
                        className="flex-1 min-w-0 flex flex-col items-center text-center group cursor-pointer focus:outline-none"
                      >
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-anton mb-1.5 border transition-all duration-300 ${
                            isStepActive
                              ? 'bg-amber-400 border-amber-200 text-stone-950 scale-110 ring-4 ring-amber-400/25 shadow-lg'
                              : 'bg-stone-700/80 border-amber-300/35 text-amber-200 group-hover:border-amber-300'
                          }`}
                        >
                          {step.code}
                        </div>
                        <span
                          className={`text-[11px] sm:text-xs font-semibold leading-tight transition-colors ${
                            isStepActive ? 'text-amber-300' : 'text-stone-200/85 group-hover:text-white'
                          }`}
                        >
                          {step.name}
                        </span>
                      </button>
                      {i < LINEAR_STEPS.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400/70 shrink-0 mt-2.5" />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Interactive Step Detail */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`lin-${activeLinearStep.code}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="mt-3.5 pt-3 border-t border-white/10 text-xs text-stone-200/95 leading-relaxed text-left"
                >
                  <span className="font-bold text-amber-300">
                    Bước {activeLinearStep.code} ({activeLinearStep.name}):{' '}
                  </span>
                  {activeLinearStep.detail}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-4">
              <p className="font-anton text-base sm:text-lg tracking-wide text-amber-300 mb-1.5 text-left">
                Khai thác → Sản xuất → Tiêu dùng → Thải bỏ
              </p>
              <p className="text-sm text-stone-200/90 leading-relaxed text-justify">
                Tăng trưởng dựa nhiều vào khai thác tài nguyên, tiêu thụ năng lượng và mở rộng sản xuất.
              </p>
            </div>
          </div>

          {/* Clickable Center Transition Button (Cycles paired stages 01 -> 04) */}
          <motion.button
            type="button"
            onClick={handleCycleStep}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.92 }}
            title="Nhấn để chuyển lần lượt các bước 01 → 04"
            aria-label="Chuyển sang bước tiếp theo"
            className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#FAF9F5] hover:bg-[#810100] border-2 border-[#810100] text-[#810100] hover:text-[#FAF9F5] shadow-[0_0_24px_rgba(0,0,0,0.45)] items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowRight className="w-5 h-5" />
          </motion.button>

          {/* NỬA PHẢI: MÔ HÌNH XANH (CIRCULAR) */}
          <div className="relative bg-gradient-to-br from-[#064E3B] via-[#065F46] to-[#022C22] text-[#ECFDF5] p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-emerald-400/25">
            <div className="flex items-center justify-between gap-2 mb-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-400/20 border border-emerald-300/40 text-emerald-200 text-xs font-anton tracking-widest uppercase">
                <Leaf className="w-3.5 h-3.5 text-emerald-300" />
                MÔ HÌNH XANH
              </span>
              <span className="text-[11px] uppercase tracking-wider text-emerald-200/80 font-semibold">
                Kinh tế tuần hoàn
              </span>
            </div>

            {/* Circular Loop Diagram: 01..04 Interactive Steps */}
            <div className="my-3 py-4 px-3 rounded-2xl bg-black/20 border border-emerald-300/20">
              <div className="flex items-start justify-between gap-1 sm:gap-2">
                {CIRCULAR_STEPS.map((step, i) => {
                  const isStepActive = i === activeStepIdx;
                  return (
                    <React.Fragment key={step.code}>
                      <button
                        type="button"
                        onClick={() => setActiveStepIdx(i)}
                        className="flex-1 min-w-0 flex flex-col items-center text-center group cursor-pointer focus:outline-none"
                      >
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-anton mb-1.5 border transition-all duration-300 ${
                            isStepActive
                              ? 'bg-emerald-300 border-white text-emerald-950 scale-110 ring-4 ring-emerald-300/30 shadow-lg'
                              : 'bg-emerald-500/25 border-emerald-300/60 text-emerald-100 group-hover:border-white'
                          }`}
                        >
                          {step.code}
                        </div>
                        <span
                          className={`text-[11px] sm:text-xs font-semibold leading-tight transition-colors ${
                            isStepActive ? 'text-lime-200' : 'text-emerald-50/85 group-hover:text-white'
                          }`}
                        >
                          {step.name}
                        </span>
                      </button>
                      {i < CIRCULAR_STEPS.length - 1 ? (
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-300/85 shrink-0 mt-2.5" />
                      ) : (
                        <button
                          type="button"
                          onClick={handleCycleStep}
                          title="Vòng tuần hoàn khép kín - Nhấn để xoay bước"
                          className="shrink-0 mt-2.5 text-lime-300 hover:text-white cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-[spin_10s_linear_infinite]" />
                        </button>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Interactive Step Detail */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`cir-${activeCircularStep.code}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="mt-3.5 pt-3 border-t border-emerald-300/20 text-xs text-emerald-50/95 leading-relaxed text-left"
                >
                  <span className="font-bold text-lime-200">
                    Bước {activeCircularStep.code} ({activeCircularStep.name}):{' '}
                  </span>
                  {activeCircularStep.detail}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-4">
              <p className="font-anton text-base sm:text-lg tracking-wide text-emerald-200 mb-1.5 text-left">
                Tiết kiệm → Tái sử dụng → Tái chế → Tái tạo
              </p>
              <p className="text-sm text-emerald-50/95 leading-relaxed text-justify">
                Chú trọng sử dụng hiệu quả tài nguyên, giảm chất thải và thúc đẩy năng lượng sạch.
              </p>
            </div>
          </div>
        </div>
        <p className="text-center text-xs text-neutral-500 italic mt-2.5">
          (Nhấn vào từng bước từ 01 đến 04 hoặc nút mũi tên ở giữa để đối chiếu trực tiếp từng mắt xích chuyển đổi)
        </p>
      </div>

      {/* =================================================================
          PHẦN 2: CÁC TIÊU CHÍ SO SÁNH TƯƠNG TÁC
         ================================================================= */}
      <div className="px-5 sm:px-8 lg:px-10 pt-2 pb-8 sm:pb-10">
        {/* Controls Header: 5 Criteria Tabs + View Mode Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#810100] text-left">
              Các tiêu chí so sánh tương tác
            </p>
            <p className="text-xs sm:text-sm text-neutral-600 text-left mt-0.5">
              Độc giả nhấn vào từng tiêu chí để xem sự khác biệt giữa hai định hướng phát triển.
            </p>
          </div>

          <div className="inline-flex rounded-full bg-[#EDEBDD] p-1 border border-[#810100]/15 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('single')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                viewMode === 'single'
                  ? 'bg-[#810100] text-[#FAF9F5] shadow-sm'
                  : 'text-neutral-700 hover:text-[#810100]'
              }`}
            >
              <SlidersHorizontal className="w-3 h-3" />
              <span>Từng tiêu chí</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                viewMode === 'all'
                  ? 'bg-[#810100] text-[#FAF9F5] shadow-sm'
                  : 'text-neutral-700 hover:text-[#810100]'
              }`}
            >
              <LayoutGrid className="w-3 h-3" />
              <span>Xem cả 5 tiêu chí</span>
            </button>
          </div>
        </div>

        {viewMode === 'single' ? (
          <div>
            {/* 5 Interactive Criterion Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-2.5 mb-5">
              {CRITERIA.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-[#810100] text-[#FAF9F5] border-[#810100] shadow-md -translate-y-0.5'
                        : 'bg-white text-neutral-700 border-neutral-200 hover:border-[#810100]/60 hover:text-[#810100]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Criterion Side-by-Side Comparison Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="grid grid-cols-1 md:grid-cols-11 gap-4 items-stretch"
              >
                {/* Left: Mô hình truyền thống */}
                <div className="md:col-span-5 rounded-2xl bg-stone-100/90 border border-stone-300/90 p-5 sm:p-6 flex flex-col justify-between shadow-sm">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-anton tracking-wider uppercase text-stone-700">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                      Mô hình truyền thống
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-stone-200 text-stone-700 text-[11px] font-semibold">
                      <ActiveIcon className="w-3 h-3" />
                      {active.label}
                    </span>
                  </div>
                  <p className="text-base sm:text-[17px] text-stone-800 leading-relaxed font-normal text-left">
                    {active.traditional}
                  </p>
                </div>

                {/* Center Transition Arrow */}
                <div className="md:col-span-1 flex items-center justify-center py-1">
                  <div className="w-9 h-9 rounded-full bg-[#810100]/10 border border-[#810100]/25 text-[#810100] flex items-center justify-center rotate-90 md:rotate-0">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Right: Mô hình tăng trưởng xanh */}
                <div className="md:col-span-5 rounded-2xl bg-emerald-50 border-2 border-emerald-700/30 p-5 sm:p-6 flex flex-col justify-between shadow-sm">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-anton tracking-wider uppercase text-emerald-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      Mô hình tăng trưởng xanh
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[11px] font-semibold">
                      <ActiveIcon className="w-3 h-3" />
                      {active.label}
                    </span>
                  </div>
                  <p className="text-base sm:text-[17px] text-emerald-950 font-medium leading-relaxed text-left">
                    {active.green}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          /* All 5 Criteria Overview Table */
          <div className="rounded-2xl overflow-hidden border border-[#810100]/15 bg-white shadow-sm">
            <div className="hidden md:grid grid-cols-12 bg-[#EDEBDD] border-b border-[#810100]/15 text-xs font-anton uppercase tracking-wider text-[#630000]">
              <div className="col-span-2 px-4 py-3">Tiêu chí</div>
              <div className="col-span-5 px-4 py-3 border-l border-[#810100]/10">Mô hình truyền thống</div>
              <div className="col-span-5 px-4 py-3 border-l border-[#810100]/10 text-emerald-800">Mô hình tăng trưởng xanh</div>
            </div>
            <div className="divide-y divide-neutral-200/80">
              {CRITERIA.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 md:grid-cols-12 hover:bg-[#FAF9F5] transition-colors"
                  >
                    <div className="md:col-span-2 px-4 py-3.5 flex items-center gap-2 font-bold text-sm text-[#810100] bg-[#EDEBDD]/35 md:bg-transparent">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </div>
                    <div className="md:col-span-5 px-4 py-3.5 text-sm text-stone-700 md:border-l border-neutral-200/80">
                      <span className="md:hidden text-[11px] font-bold uppercase text-stone-500 block mb-1">
                        Mô hình truyền thống:
                      </span>
                      {item.traditional}
                    </div>
                    <div className="md:col-span-5 px-4 py-3.5 text-sm text-emerald-950 font-medium bg-emerald-50/50 md:border-l border-neutral-200/80">
                      <span className="md:hidden text-[11px] font-bold uppercase text-emerald-700 block mb-1">
                        Mô hình tăng trưởng xanh:
                      </span>
                      {item.green}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* =================================================================
          NỘI DUNG KẾT THÚC INFOGRAPHIC
         ================================================================= */}
      <div className="px-6 sm:px-10 py-5 bg-[#EDEBDD]/80 border-t border-[#810100]/15 text-center">
        <p className="max-w-3xl mx-auto text-sm sm:text-base font-medium italic text-[#630000] text-center leading-relaxed">
          Chuyển đổi xanh không đơn thuần là thay đổi phương thức sản xuất mà còn là sự thay đổi trong tư duy phát triển. Tăng trưởng kinh tế cần song hành với bảo vệ môi trường, sử dụng hiệu quả tài nguyên và nâng cao chất lượng sống của người dân.
        </p>
      </div>
    </motion.div>
  );
}
