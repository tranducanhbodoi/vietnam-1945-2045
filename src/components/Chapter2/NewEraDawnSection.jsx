import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent
} from 'framer-motion';
import { Compass, HeartHandshake, Layers } from 'lucide-react';
import mapData from '../../data/vietnam-map-paths.json';

// =========================================================================
// SAFE IMAGE COMPONENT WITH EXTERNAL FALLBACK
// =========================================================================
function SafeImage({ src, fallback, alt, className, style }) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <img
      src={imgSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="eager"
      decoding="async"
      onError={() => {
        if (imgSrc !== fallback) {
          setImgSrc(fallback);
        } else if (imgSrc !== '/image/cover.jpg') {
          setImgSrc('/image/cover.jpg');
        }
      }}
      className={className}
      style={style}
    />
  );
}

const SPRING_CONFIG = {
  stiffness: 95,
  damping: 26,
  mass: 0.35
};

// =========================================================================
// KHỐI 2.1: HIỆU ỨNG MỞ ĐẦU ZOOM-IN "2026"
// - Số 2026 zoom-in mượt theo cuộn (useSpring)
// - Phía sau là 4 hình ảnh Việt Nam trong suốt năm 2026 (lưới 2x2 toàn màn hình),
//   lăn chuột đến đâu từng ảnh hiện rõ tới đấy (và cuộn ngược sẽ thu lại mượt mà)
// =========================================================================
const VIETNAM_2026_PHOTOS = [
  {
    id: 1,
    tag: '01 • Đầu năm 2026',
    src: 'https://imagevietnam.vnanet.vn//MediaUpload/Org/2026/01/01/3-chao-nam-moi-2026-le-dong1-9-25-5.jpg',
    fallback: '/images/infrastructure/infra-1.webp',
    alt: 'Chào năm mới 2026 tại Việt Nam'
  },
  {
    id: 2,
    tag: '02 • Dấu ấn 2026',
    src: 'https://cdn.nhandan.vn/images/wi24YNuO8qpK0JHxG1r9h67kU-IRFexlD21RPwrr1yL9Ffs01n3m3HNDuXZWIpd2/ms-sk.jpg.avif',
    fallback: '/images/dai-hoi/dai-hoi-1.jpg',
    alt: 'Sự kiện trọng đại Việt Nam năm 2026'
  },
  {
    id: 3,
    tag: '03 • Ngoại giao 2026',
    src: 'https://imgnvsk.vnanet.vn/MediaUpload/Content/2026/08/01/vna-potal-tong-bi-thu-chu-tich-nuoc-to-lam-du-hoi-nghi-ngoai-giao-lan-thu-33-89270441-18-10-5.jpg',
    fallback: '/images/diplomacy/diplomacy-1.jpg',
    alt: 'Hội nghị Ngoại giao lần thứ 33 năm 2026'
  },
  {
    id: 4,
    tag: '04 • Kinh tế 2026',
    src: 'https://cafefcdn.com/203337114487263232/2026/7/23/vietnam-economy-h1-2026-1784780188358-17847801898761941507409.jpg',
    fallback: '/images/infrastructure/infra-3.jpg',
    alt: 'Bức tranh kinh tế Việt Nam năm 2026'
  }
];

function DawnZoom2026Block() {
  const runwayRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end']
  });
  const smoothProgress = useSpring(scrollYProgress, SPRING_CONFIG);

  // Lăn chuột đến đâu từng ảnh trong 4 ảnh năm 2026 hiện dần lên tới đấy (pure GPU)
  const p1Opacity = useTransform(smoothProgress, [0.0, 0.22], [0.15, 1]);
  const p1Scale = useTransform(smoothProgress, [0.0, 0.22], [1.08, 1]);

  const p2Opacity = useTransform(smoothProgress, [0.2, 0.44], [0, 1]);
  const p2Scale = useTransform(smoothProgress, [0.2, 0.44], [1.08, 1]);

  const p3Opacity = useTransform(smoothProgress, [0.42, 0.66], [0, 1]);
  const p3Scale = useTransform(smoothProgress, [0.42, 0.66], [1.08, 1]);

  const p4Opacity = useTransform(smoothProgress, [0.64, 0.88], [0, 1]);
  const p4Scale = useTransform(smoothProgress, [0.64, 0.88], [1.08, 1]);

  const photoMotionStyles = [
    { opacity: p1Opacity, scale: p1Scale },
    { opacity: p2Opacity, scale: p2Scale },
    { opacity: p3Opacity, scale: p3Scale },
    { opacity: p4Opacity, scale: p4Scale }
  ];

  // Số 2026 phóng to zoom-in mạnh mẽ theo cuộn trang
  const yearScale = useTransform(smoothProgress, [0, 0.35, 0.78, 1], [0.38, 1.16, 1.0, 0.94]);
  const yearOpacity = useTransform(smoothProgress, [0, 0.14, 0.95, 1], [0.25, 1, 1, 0.96]);
  const yearY = useTransform(smoothProgress, [0, 0.4, 0.85], [24, 0, -10]);

  // Nội dung nguyên văn hiện dần bên dưới số 2026
  const textOpacity = useTransform(smoothProgress, [0.16, 0.4], [0, 1]);
  const textY = useTransform(smoothProgress, [0.16, 0.4], [34, 0]);

  return (
    <section className="w-full">
      {/* Crisp Editorial Section Opener on Light Cream */}
      <div className="w-full bg-[#FAF9F5] pt-16 sm:pt-20 pb-10 sm:pb-12 border-t border-[#810100]/15">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-5xl mx-auto px-4 sm:px-6 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#810100]/50" />
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.24em] uppercase text-[#810100]">
              Khởi đầu kỷ nguyên mới
            </span>
            <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#810100]/50" />
          </div>

          <h3 className="font-anton text-2xl sm:text-4xl md:text-5xl text-[#810100] uppercase tracking-wide leading-tight">
            Bình minh Kỷ nguyên vươn mình (2026) - sứ mệnh lịch sử và tầm vóc mới của Đảng
          </h3>

          <div className="flex items-center justify-center gap-2 mt-5">
            <span className="w-8 h-[2px] bg-[#810100]/40 rounded-full" />
            <span className="w-2 h-2 rotate-45 bg-[#810100]" />
            <span className="w-8 h-[2px] bg-[#810100]/40 rounded-full" />
          </div>
        </motion.div>
      </div>

      {/* Crisp Full-Bleed Sticky Visual Stage: 4 ảnh Việt Nam 2026 hiện dần theo cuộn */}
      <div
        ref={runwayRef}
        className="relative w-full min-h-[250vh] border-y border-[#810100]/25"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-neutral-950 text-[#FAF9F5] flex flex-col justify-center">
          {/* 2x2 Full-Screen Progressive Photo Reveal Grid */}
          <div className="absolute inset-0 z-0 grid grid-cols-1 sm:grid-cols-2 grid-rows-4 sm:grid-rows-2 gap-1.5 bg-neutral-950 p-1.5">
            {VIETNAM_2026_PHOTOS.map((photo, idx) => (
              <motion.div
                key={photo.id}
                style={photoMotionStyles[idx]}
                className="relative w-full h-full overflow-hidden bg-neutral-900 will-change-transform"
              >
                <SafeImage
                  src={photo.src}
                  fallback={photo.fallback}
                  alt={photo.alt}
                  className="w-full h-full object-cover object-center brightness-[0.82] contrast-[1.04]"
                />
                {/* Subtle corner photo label */}
                <span className="pointer-events-none absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded-full bg-black/55 backdrop-blur-sm text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-amber-200/95">
                  {photo.tag}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Focused Radial Center Scrim (giữ 4 góc ảnh sáng rõ, chỉ làm đậm nhẹ vùng chữ giữa) */}
          <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_68%_58%_at_50%_52%,rgba(12,4,4,0.78)_0%,rgba(12,4,4,0.42)_55%,rgba(12,4,4,0.12)_100%)]" />

          {/* Center Zoom-In "2026" & Verbatim Narrative */}
          <div className="relative z-20 max-w-4xl mx-auto px-5 sm:px-8 text-center">
            <motion.div
              style={{ scale: yearScale, opacity: yearOpacity, y: yearY }}
              className="select-none will-change-transform"
            >
              <span className="font-anton text-8xl sm:text-[9.5rem] md:text-[11.5rem] leading-none tracking-[0.06em] bg-gradient-to-b from-[#FFF8D6] via-[#F7C948] to-[#D98A16] bg-clip-text text-transparent drop-shadow-[0_12px_36px_rgba(0,0,0,0.92)]">
                2026
              </span>
            </motion.div>

            <motion.div
              style={{ opacity: textOpacity, y: textY }}
              className="max-w-3xl mx-auto mt-3 sm:mt-5 will-change-transform"
            >
              <p className="font-lora text-sm sm:text-base md:text-[18.5px] text-[#FAF9F5] leading-[1.82] font-normal text-justify drop-shadow-[0_2px_16px_rgba(0,0,0,0.98)]">
                Năm 2026 đánh dấu một bước ngoặt quan trọng với Đại hội XIV của Đảng, mở ra chặng đường phát triển mới - kỷ nguyên vươn mình của dân tộc Việt Nam. Sau gần một thế kỷ lãnh đạo đất nước giành độc lập, xây dựng và phát triển, Đảng tiếp tục đứng trước những yêu cầu mới của lịch sử. Trọng tâm của giai đoạn này là bứt phá trên hai phương diện: đi tắt, đón đầu trong công nghệ cao, trí tuệ nhân tạo và hiện đại hóa quản trị quốc gia; đồng thời tháo gỡ những điểm nghẽn về thể chế, hạ tầng và nguồn nhân lực.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// KHỐI 2.2: PARALLAX SCROLLING (ĐÔ THỊ, CÔNG NGHIỆP, GIAO THÔNG)
// - Tách biệt rõ ràng trên nền sáng #FAF9F5 thanh lịch, không lồng khung rối mắt
// - 3 lớp ảnh chuyển động với 3 tốc độ parallax khác nhau (useSpring mượt mà)
// Tham khảo: https://laodong.vn/thoi-su/tien-do-sap-xep-bo-may-phong-chuyen-mon-cap-xa-tai-nhieu-dia-phuong-1719481.ldo
// =========================================================================
const FIVE_VALUES = [
  'Tự chủ',
  'Tự tin',
  'Tự lực',
  'Tự cường',
  'Tự hào dân tộc'
];

function ParallaxGovernanceBlock() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });
  const smoothProgress = useSpring(scrollYProgress, SPRING_CONFIG);

  // 3 lớp tốc độ dọc hoàn toàn khác nhau trên GPU
  const yUrban = useTransform(smoothProgress, [0, 1], [-55, 55]);
  const yIndustry = useTransform(smoothProgress, [0, 1], [85, -85]);
  const yTransport = useTransform(smoothProgress, [0, 1], [135, -135]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#FAF9F5] text-neutral-800 py-20 sm:py-28 lg:py-32 border-b border-[#810100]/15 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Clean Open Editorial Typography + 5 Core Values */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-7"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-[#810100] text-xs font-bold tracking-[0.2em] uppercase mb-3">
                <Compass className="w-4 h-4" />
                <span>Quản trị quốc gia hiện đại</span>
              </div>
              <h4 className="font-anton text-2xl sm:text-3xl md:text-4xl text-[#1B1717] uppercase tracking-wide leading-tight">
                Tinh gọn bộ máy, khơi thông nguồn lực phát triển
              </h4>
              <div className="w-12 h-[3px] bg-[#810100] mt-4 rounded-full" />
            </div>

            {/* 5 Giá trị nền tảng nổi bật */}
            <div className="flex flex-wrap gap-2.5">
              {FIVE_VALUES.map((val, idx) => (
                <motion.span
                  key={val}
                  initial={{ opacity: 0, y: 14, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#810100] text-[#EDEBDD] font-anton text-sm sm:text-[15px] tracking-wide shadow-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFD700]" />
                  {val}
                </motion.span>
              ))}
            </div>

            {/* Verbatim Narrative directly on editorial parchment */}
            <p className="font-lora text-base sm:text-lg text-neutral-800 leading-[1.85] font-normal text-justify pl-5 border-l-2 border-[#810100]/55">
              Kỷ nguyên mới đòi hỏi phương thức lãnh đạo và quản trị quốc gia hiện đại, tinh gọn, hiệu quả hơn. Nền tảng phát triển được xây dựng trên năm giá trị: tự chủ - tự tin - tự lực - tự cường - tự hào dân tộc. Cùng với đó, việc đẩy mạnh phân cấp, phân quyền tạo điều kiện để các địa phương chủ động phát huy năng lực, với phương châm: Địa phương quyết, địa phương làm, địa phương chịu trách nhiệm. Đây là bước chuyển nhằm nâng cao hiệu quả quản trị, củng cố kỷ cương và khơi thông nguồn lực phát triển.
            </p>
          </motion.div>

          {/* Right Column: 3-Layer Parallax Stack (Đô thị • Công nghiệp • Giao thông) */}
          {/* Link tham khảo: https://laodong.vn/thoi-su/tien-do-sap-xep-bo-may-phong-chuyen-mon-cap-xa-tai-nhieu-dia-phuong-1719481.ldo */}
          <div className="lg:col-span-6 relative min-h-[450px] sm:min-h-[540px] flex items-center justify-center">
            {/* Layer 1: Đô thị & Bộ máy địa phương (Slow parallax) */}
            <motion.div
              style={{ y: yUrban }}
              className="w-[68%] sm:w-[64%] absolute top-4 left-0 z-10 overflow-hidden shadow-[0_22px_55px_-12px_rgba(27,23,23,0.32)] bg-neutral-900 will-change-transform"
            >
              <div className="relative aspect-[16/10]">
                <SafeImage
                  src="https://media-cdn-v2.laodong.vn/storage/newsportal/2026/6/15/1719481/Dong-Thap.jpeg"
                  fallback="/images/infrastructure/infra-2.jpg"
                  alt="Bộ máy quản trị và đô thị hiện đại"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/75 to-transparent">
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-[#FAF9F5]">
                    Đô thị & Quản trị địa phương
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Layer 2: Công nghiệp (Medium counter-parallax) */}
            <motion.div
              style={{ y: yIndustry }}
              className="w-[60%] sm:w-[56%] absolute top-[28%] right-0 z-20 overflow-hidden shadow-[0_26px_65px_-12px_rgba(27,23,23,0.38)] bg-neutral-900 ring-2 ring-[#FAF9F5] will-change-transform"
            >
              <div className="relative aspect-[16/10]">
                <SafeImage
                  src="/images/infrastructure/infra-5.jpg"
                  fallback="/image/technology.jpg"
                  alt="Công nghiệp và cảng biển"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-amber-200">
                    Công nghiệp & Hiện đại hóa
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Layer 3: Hạ tầng giao thông (Fast parallax) */}
            <motion.div
              style={{ y: yTransport }}
              className="w-[62%] sm:w-[58%] absolute bottom-2 left-[10%] z-30 overflow-hidden shadow-[0_28px_70px_-12px_rgba(27,23,23,0.42)] bg-neutral-900 ring-2 ring-[#FAF9F5] will-change-transform"
            >
              <div className="relative aspect-[16/10]">
                <SafeImage
                  src="/images/infrastructure/infra-8.jpg"
                  fallback="/image/cang-bien.jpg"
                  alt="Hạ tầng giao thông chiến lược"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#810100]/85 to-transparent">
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-[#FAF9F5]">
                    Hạ tầng giao thông
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// KHỐI 2.3: FULL-SCREEN IMMERSIVE IMAGE & SCROLL REVEAL "Ý ĐẢNG - LÒNG DÂN"
// - Khối toàn màn hình sắc nét, chuyển qua Miền núi -> Nông thôn -> Đô thị
// - Cuộn đến cuối khối sẽ mở câu kết “Ý Đảng - Lòng Dân”
// Tham khảo: https://vanhoasuckhoecongdong.vn/quang-binh-chan-chinh-hoat-dong-kham-chua-benh-nhan-dao-tranh-loi-keo-benh-nhan.htm
// =========================================================================
const REGION_SCENES = [
  {
    region: 'Miền núi',
    src: '/images/people-life/life-1.webp',
    fallback: '/images/people-life/life-2.jpg',
    alt: 'Đời sống người dân miền núi'
  },
  {
    region: 'Nông thôn',
    src: 'https://vanhoasuckhoecongdong.vn/pic/News/34_4920_HasThumb.jpg',
    fallback: '/images/people-life/life-4.jpg',
    alt: 'Đời sống người dân nông thôn và an sinh cộng đồng'
  },
  {
    region: 'Đô thị',
    src: '/images/people-life/life-9.jpg',
    fallback: '/images/people-life/life-11.jpg',
    alt: 'Đời sống người dân đô thị hiện đại'
  }
];

function ImmersivePeopleWillBlock() {
  const runwayRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end']
  });
  const smoothProgress = useSpring(scrollYProgress, SPRING_CONFIG);

  const ruralOpacity = useTransform(smoothProgress, [0.24, 0.44], [0, 1]);
  const urbanOpacity = useTransform(smoothProgress, [0.54, 0.74], [0, 1]);
  const sceneScale = useTransform(smoothProgress, [0, 1], [1, 1.02]);

  const narrativeOpacity = useTransform(smoothProgress, [0.02, 0.14, 0.6, 0.72], [0, 1, 1, 0]);
  const narrativeY = useTransform(smoothProgress, [0.02, 0.14, 0.6, 0.72], [24, 0, 0, -24]);

  const finaleOpacity = useTransform(smoothProgress, [0.68, 0.86], [0, 1]);
  const finaleY = useTransform(smoothProgress, [0.68, 0.86], [48, 0]);
  const finaleScale = useTransform(smoothProgress, [0.68, 0.88], [0.9, 1]);

  return (
    <section
      ref={runwayRef}
      className="relative w-full min-h-[235vh] border-b border-[#810100]/20"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-neutral-950 text-[#FAF9F5] flex items-center justify-center">
        {/* Scene 1: Miền núi */}
        <motion.div
          style={{ scale: sceneScale }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <SafeImage
            src={REGION_SCENES[0].src}
            fallback={REGION_SCENES[0].fallback}
            alt={REGION_SCENES[0].alt}
            className="w-full h-full object-cover object-[center_25%] brightness-[0.72]"
          />
        </motion.div>

        {/* Scene 2: Nông thôn */}
        <motion.div
          style={{ opacity: ruralOpacity, scale: sceneScale }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <SafeImage
            src={REGION_SCENES[1].src}
            fallback={REGION_SCENES[1].fallback}
            alt={REGION_SCENES[1].alt}
            className="w-full h-full object-cover object-[center_25%] brightness-[0.68]"
          />
        </motion.div>

        {/* Scene 3: Đô thị */}
        <motion.div
          style={{ opacity: urbanOpacity, scale: sceneScale }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <SafeImage
            src={REGION_SCENES[2].src}
            fallback={REGION_SCENES[2].fallback}
            alt={REGION_SCENES[2].alt}
            className="w-full h-full object-cover object-[center_20%] brightness-[0.64]"
          />
        </motion.div>

        {/* Clean Balanced Dark Veil (No black edge smudge strips) */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-black/38" />
        <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(0,0,0,0.48)_0%,transparent_85%)]" />

        {/* Phase 1: Unboxed Editorial Narrative */}
        <motion.div
          style={{ opacity: narrativeOpacity, y: narrativeY }}
          className="relative z-20 max-w-3xl mx-auto px-5 sm:px-8 will-change-transform"
        >
          <div className="flex items-center justify-center gap-2 text-amber-300 text-xs font-bold tracking-[0.22em] uppercase mb-5">
            <HeartHandshake className="w-4 h-4" />
            <span>Nhân dân là trung tâm của phát triển</span>
          </div>

          <p className="font-lora text-base sm:text-lg md:text-[20px] text-[#FAF9F5] leading-[1.85] font-normal text-justify drop-shadow-[0_2px_16px_rgba(0,0,0,0.92)]">
            Dù phương thức lãnh đạo và quản trị có đổi mới, nguyên tắc xuyên suốt vẫn là lấy Nhân dân làm trung tâm, chủ thể, mục tiêu và động lực của phát triển. Sự gắn bó giữa Đảng và Nhân dân, cùng sức mạnh đại đoàn kết toàn dân tộc, là nền tảng để đất nước vượt qua thách thức và hiện thực hóa khát vọng phát triển. Sự đồng thuận giữa ý Đảng và lòng Dân chính là động lực quan trọng cho hành trình bứt phá.
          </p>
        </motion.div>

        {/* Phase 2: Scroll Reveal Finale “Ý Đảng - Lòng Dân” */}
        <motion.div
          style={{ opacity: finaleOpacity, y: finaleY, scale: finaleScale }}
          className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-5 text-center will-change-transform"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-amber-300/80" />
            <span className="w-2.5 h-2.5 rotate-45 bg-amber-300" />
            <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-amber-300/80" />
          </div>
          <p className="font-anton text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.38] py-4 px-2 tracking-[0.08em] uppercase text-center bg-gradient-to-r from-[#FFF2BA] via-[#F7C948] to-[#FF6B4A] bg-clip-text text-transparent drop-shadow-[0_10px_34px_rgba(0,0,0,0.95)]">
            “Ý Đảng - Lòng Dân”
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// =========================================================================
// KHỐI 2.4: PHOTO TRANSITION (1986 -> 2026) TRÊN NỀN KEM SÁNG & KẾT THÚC CINEMATIC
// - Giữ nguyên ảnh Tàu điện Hà Nội 1986 và bản sắc nét của ảnh Hà Nội hiện đại (hanoi-modern-cv1.jpg)
// =========================================================================
const PAST_PHOTO_URL =
  'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcT5rNTXKV4QBkFkHOBvxbk1Exnc2iHITa00tMBb-CuU5eGF4uEf';
const MODERN_PHOTO_URL = '/images/hanoi-modern-cv1.jpg';

function PhotoTransitionAndCinematicFinale() {
  const runwayRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end']
  });
  const smoothProgress = useSpring(scrollYProgress, SPRING_CONFIG);

  // Pure GPU crossfade + gentle morph scale
  const pastOpacity = useTransform(smoothProgress, [0.1, 0.85], [1, 0]);
  const pastScale = useTransform(smoothProgress, [0.1, 0.85], [1.0, 1.04]);
  const modernOpacity = useTransform(smoothProgress, [0.1, 0.85], [0, 1]);
  const modernScale = useTransform(smoothProgress, [0.1, 0.85], [1.04, 1.0]);

  const [isModernPhase, setIsModernPhase] = useState(false);
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = v >= 0.48;
    setIsModernPhase((prev) => (prev === next ? prev : next));
  });

  return (
    <div className="w-full">
      {/* PART A: Distinct Editorial Parchment Section for Photo Crossfade / Morph */}
      <section
        ref={runwayRef}
        className="relative w-full min-h-[195vh] bg-[#F2EFE4] text-neutral-800"
      >
        <div className="sticky top-14 sm:top-16 h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)] w-full flex flex-col justify-center overflow-hidden py-6 sm:py-8">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-5 sm:gap-6">
            {/* Editorial Eyebrow + Epoch Status */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-b border-[#810100]/15 pb-3">
              <div className="inline-flex items-center gap-2 text-[#810100] text-xs font-bold tracking-[0.2em] uppercase">
                <Layers className="w-4 h-4" />
                <span>Bốn thập niên chuyển mình</span>
              </div>

              <div className="flex items-center gap-3 text-xs font-anton tracking-widest uppercase">
                <span className={!isModernPhase ? 'text-[#810100]' : 'text-neutral-400'}>
                  1986 • Tư liệu cũ
                </span>
                <span className="w-6 h-px bg-[#810100]/30" />
                <span className={isModernPhase ? 'text-[#810100]' : 'text-neutral-400'}>
                  2026 • Hiện đại
                </span>
              </div>
            </div>

            {/* Clean Architectural Widescreen Photo Morph Frame */}
            <div className="relative w-full max-w-3xl mx-auto aspect-[16/9] max-h-[47vh] overflow-hidden bg-neutral-900 shadow-[0_24px_60px_-16px_rgba(27,23,23,0.32)]">
              {/* Layer 1: Ảnh tư liệu cũ */}
              <motion.div
                style={{ opacity: pastOpacity, scale: pastScale }}
                className="absolute inset-0 will-change-transform"
              >
                <SafeImage
                  src={PAST_PHOTO_URL}
                  fallback="/image/cover.jpg"
                  alt="Việt Nam thời kỳ đầu Đổi mới 1986"
                  className="w-full h-full object-cover object-center sepia-[0.22] contrast-105"
                />
              </motion.div>

              {/* Layer 2: Ảnh hiện đại (bản sắc nét do người dùng cung cấp) */}
              <motion.div
                style={{ opacity: modernOpacity, scale: modernScale }}
                className="absolute inset-0 will-change-transform"
              >
                <SafeImage
                  src={MODERN_PHOTO_URL}
                  fallback="/images/infrastructure/infra-10.jpg"
                  alt="Việt Nam hiện đại phát triển"
                  className="w-full h-full object-cover object-center contrast-[1.03]"
                />
              </motion.div>
            </div>

            {/* Verbatim Narrative directly on warm parchment */}
            <div className="max-w-3xl mx-auto">
              <p className="font-lora text-sm sm:text-base md:text-[17.5px] text-neutral-800 leading-[1.82] font-normal text-justify">
                Bốn thập niên kể từ công cuộc Đổi mới năm 1986 đã ghi dấu những chuyển biến sâu sắc của Việt Nam. Từ nền kinh tế còn nhiều khó khăn, đất nước từng bước phát triển, nâng cao vị thế quốc tế và cải thiện đời sống Nhân dân. Những thành tựu về kinh tế, đối ngoại và an sinh xã hội là minh chứng cho bản lĩnh, trí tuệ và sức mạnh đoàn kết của dân tộc. Trên nền tảng đó, Việt Nam tiếp tục nuôi dưỡng khát vọng độc lập, tự cường và thịnh vượng, hướng tới một tương lai phát triển văn minh, giàu mạnh.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PART B: KẾT THÚC CINEMATIC (TÁCH BIỆT RÕ NÉT VỚI VIỀN VÀNG MẢNH) */}
      <section className="relative w-full min-h-[90vh] bg-gradient-to-b from-[#1a0505] via-[#110202] to-[#0a0202] text-[#EDEBDD] py-20 sm:py-28 border-t border-amber-400/35 flex items-center justify-center overflow-hidden">
        {/* Ambient Radial Golden-Crimson Aura */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] sm:w-[760px] sm:h-[760px] rounded-full bg-[radial-gradient(circle,rgba(255,204,51,0.18)_0%,rgba(129,1,0,0.24)_38%,transparent_72%)] blur-2xl" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
          {/* Glowing Animated Vietnam Silhouette SVG (Replays cleanly on re-scroll) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.82 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-56 sm:w-64 md:w-72 mb-8 sm:mb-10"
          >
            <svg
              viewBox="0 0 740 980"
              className="w-full h-auto drop-shadow-[0_0_28px_rgba(255,204,51,0.82)]"
              role="img"
              aria-label="Bản đồ Việt Nam phát sáng"
            >
              <defs>
                <linearGradient id="vnGlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF4BD" />
                  <stop offset="48%" stopColor="#F5B82E" />
                  <stop offset="100%" stopColor="#DC2626" />
                </linearGradient>
                <filter id="cinematicPulseGlow" x="-25%" y="-25%" width="150%" height="150%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <g className="animate-pulse" filter="url(#cinematicPulseGlow)">
                {mapData.provinces.map((prov, idx) => (
                  <motion.path
                    key={prov.id}
                    d={prov.path}
                    fill="url(#vnGlowGrad)"
                    stroke="#FFF4C2"
                    strokeWidth="1.2"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: Math.min(idx * 0.012, 0.75)
                    }}
                  />
                ))}
              </g>

              {/* Quần đảo Hoàng Sa */}
              <g fill="#FFE27A" className="animate-pulse">
                <circle cx="510" cy="385" r="5.5" />
                <circle cx="522" cy="400" r="4.5" />
                <circle cx="512" cy="415" r="4" />
                <circle cx="526" cy="428" r="4.5" />
              </g>

              {/* Quần đảo Trường Sa */}
              <g fill="#FFE27A" className="animate-pulse">
                <circle cx="515" cy="785" r="5.5" />
                <circle cx="528" cy="800" r="4.5" />
                <circle cx="518" cy="816" r="4" />
                <circle cx="532" cy="830" r="4.5" />
              </g>
            </svg>
          </motion.div>

          {/* Ornamental Divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="w-28 sm:w-44 h-[2px] bg-gradient-to-r from-transparent via-amber-300 to-transparent mb-7"
          />

          {/* Cinematic Headline Reveal (Replays cleanly on re-scroll, always 1 crisp horizontal line) */}
          <motion.h4
            initial={{ opacity: 0, y: 36, letterSpacing: '0.04em' }}
            whileInView={{ opacity: 1, y: 0, letterSpacing: '0.1em' }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 1.05, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-anton text-[clamp(1.05rem,3.9vw,3.5rem)] uppercase whitespace-nowrap text-center bg-gradient-to-r from-[#FFF0B3] via-[#F7C948] to-[#E89B25] bg-clip-text text-transparent drop-shadow-[0_8px_32px_rgba(247,201,72,0.42)] leading-[1.38] py-3 px-2"
          >
            “BỨT PHÁ - VƯƠN MÌNH - PHÁT TRIỂN”
          </motion.h4>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-5 text-xs sm:text-sm tracking-[0.28em] uppercase text-amber-200/75 font-medium text-center"
          >
            Việt Nam • Kỷ nguyên vươn mình của dân tộc
          </motion.p>
        </div>
      </section>
    </div>
  );
}

// =========================================================================
// MAIN EXPORT: NEW ERA DAWN SECTION (PHẦN BỔ SUNG 2 - CUỐI CHƯƠNG II)
// Phân tách rõ ràng từng chương cảnh thẩm mỹ: Sáng -> Toàn màn hình -> Sáng -> Toàn màn hình -> Ấm -> Tối Cinematic
// =========================================================================
export default function NewEraDawnSection() {
  return (
    <div className="w-full mt-20 sm:mt-24">
      {/* Khối 2.1: Tiêu đề mở đầu + Zoom-in 2026 trên dải ảnh Việt Nam 1945 -> 2026 */}
      <DawnZoom2026Block />

      {/* Khối 2.2: Parallax Scrolling (Đô thị, Công nghiệp, Giao thông) trên nền sáng thanh lịch */}
      <ParallaxGovernanceBlock />

      {/* Khối 2.3: Full-Screen Immersive Image & Scroll Reveal "Ý Đảng - Lòng Dân" */}
      <ImmersivePeopleWillBlock />

      {/* Khối 2.4: Photo Crossfade/Morph trên nền ấm #F2EFE4 & Kết thúc Cinematic Bản đồ phát sáng */}
      <PhotoTransitionAndCinematicFinale />
    </div>
  );
}
