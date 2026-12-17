import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useInView,
  useScroll,
  useMotionValueEvent
} from 'framer-motion';
import {
  Quote,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ImageOff,
  Play
} from 'lucide-react';

// =========================================================================
// 8 MỐC LỊCH SỬ CHÓI LỌI CỦA DÂN TỘC (GIỮ NGUYÊN VĂN 100%)
// =========================================================================
const TIMELINE_DATA = [
  {
    id: 1,
    date: 'Tháng 8/1945',
    title: 'Cách mạng Tháng Tám thành công',
    shareLink: 'https://share.google/jdgSmbi2lfRU7M8gT',
    image:
      'https://cdn-images.vtv.vn/2019/8/19/vnapotalkyniem74namcachmangthangtamvaquockhanh2-91945-2019maisangngoichanlykhongcogiquyhondoclaptudo4030195-1566171842656727638605.jpg',
    fallbackImage: '/image/cover.jpg',
    content:
      'Dưới sự lãnh đạo của Đảng và Chủ tịch Hồ Chí Minh, nhân dân Việt Nam đã tiến hành Tổng khởi nghĩa giành chính quyền trên phạm vi cả nước trong tháng 8/1945. Thắng lợi của Cách mạng Tháng Tám đã lật đổ ách thống trị của thực dân, phát xít và chế độ phong kiến, đưa nhân dân Việt Nam từ thân phận nô lệ trở thành người làm chủ đất nước.'
  },
  {
    id: 2,
    date: 'Ngày 2/9/1945',
    title: 'Khai sinh nước Việt Nam Dân chủ Cộng hòa',
    shareLink: 'https://share.google/uG366OlnWbyrEcMir',
    image: 'https://ktmt.vnmediacdn.com/images/2022/08/18/30-1660798236-cmt8-1.jpg',
    fallbackImage: '/image/bac-ho.jpg',
    content:
      'Tại Quảng trường Ba Đình (Hà Nội), Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập, chính thức tuyên bố thành lập nước Việt Nam Dân chủ Cộng hòa. Sự kiện đánh dấu thắng lợi của cuộc đấu tranh giành độc lập dân tộc, mở ra kỷ nguyên độc lập, tự do và xây dựng nhà nước dân chủ nhân dân đầu tiên ở Đông Nam Á.'
  },
  {
    id: 3,
    date: 'Tháng 3–5/1954',
    title: 'Chiến thắng lịch sử Điện Biên Phủ',
    shareLink: 'https://share.google/QwHnZTrFcaoLpNafh',
    image:
      'https://file3.qdnd.vn/data/images/0/2022/04/23/tvtuongvy/chien%20thang%20dien%20bien%20phu.jpg?dpi=150&quality=100&w=870',
    fallbackImage: '/image/cover.jpg',
    content:
      'Sau 56 ngày đêm chiến đấu kiên cường, quân và dân Việt Nam đã giành thắng lợi trong Chiến dịch Điện Biên Phủ vào ngày 7/5/1954, đập tan tập đoàn cứ điểm mạnh nhất của thực dân Pháp tại Đông Dương. Chiến thắng có ý nghĩa quyết định đối với cuộc kháng chiến chống Pháp, buộc thực dân Pháp phải ngồi vào bàn đàm phán và ký kết Hiệp định Giơ-ne-vơ.'
  },
  {
    id: 4,
    date: 'Tháng 7/1954',
    title: 'Ký kết Hiệp định Giơ-ne-vơ',
    shareLink: 'https://share.google/WvObDvHMZjxC1mbLq',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/1954_Geneva_Conference.jpg',
    fallbackImage: '/image/cover.jpg',
    content:
      'Ngày 21/7/1954, Hiệp định Giơ-ne-vơ về đình chỉ chiến sự ở Việt Nam được ký kết, cùng với các văn kiện liên quan đến việc lập lại hòa bình ở Đông Dương. Hiệp định ghi nhận các quyền dân tộc cơ bản của nhân dân Việt Nam, đồng thời quy định lấy vĩ tuyến 17 làm giới tuyến quân sự tạm thời, tạo cơ sở pháp lý và điều kiện cho cuộc đấu tranh thống nhất đất nước sau này.'
  },
  {
    id: 5,
    date: 'Ngày 30/4/1975',
    title: 'Chiến dịch Hồ Chí Minh toàn thắng',
    shareLink: 'https://share.google/3xLHendsRagLNsbBG',
    image:
      'https://cdnphoto.dantri.com.vn/D1sd5dFxi_68sYTn3_NELgD5OKs=/thumb_w/960/2021/04/28/xe-tang-t-59-1619545683602.jpeg',
    fallbackImage: '/image/cover.jpg',
    content:
      'Mùa xuân năm 1975, quân và dân Việt Nam tiến hành cuộc Tổng tiến công và nổi dậy trên toàn miền Nam, đỉnh cao là Chiến dịch Hồ Chí Minh lịch sử. Ngày 30/4/1975, chiến dịch toàn thắng, giải phóng hoàn toàn miền Nam, kết thúc cuộc kháng chiến chống Mỹ, cứu nước, đưa đất nước bước vào thời kỳ độc lập, thống nhất và xây dựng chủ nghĩa xã hội.'
  },
  {
    id: 6,
    date: 'Năm 1976',
    title: 'Đổi tên nước thành Cộng hòa Xã hội Chủ nghĩa Việt Nam',
    shareLink: 'https://share.google/pFXb8C8W9joe8ZzUL',
    image: 'https://file3.qdnd.vn/data/images/0/2022/06/26/hoangtruong_la/quoc_hoi_khoa_vi.jpg',
    fallbackImage: '/image/cover.jpg',
    content:
      'Sau thắng lợi của cuộc Tổng tuyển cử ngày 25/4/1976, Quốc hội khóa VI được thành lập và quyết định đổi tên nước Việt Nam Dân chủ Cộng hòa thành Cộng hòa Xã hội Chủ nghĩa Việt Nam vào ngày 2/7/1976. Sự kiện đánh dấu việc hoàn thành thống nhất đất nước về mặt nhà nước, tạo cơ sở chính trị và pháp lý cho công cuộc xây dựng đất nước trong giai đoạn mới.'
  },
  {
    id: 7,
    date: 'Năm 1986',
    title: 'Khởi xướng công cuộc Đổi mới',
    shareLink: 'https://share.google/ml001Aodfw5YrnjZy',
    image: 'https://imgnvsk.vnanet.vn/MediaUpload/Org/2023/08/19/dhvi-619-16-48-13.png',
    fallbackImage: '/image/cover.jpg',
    content:
      'Đại hội đại biểu toàn quốc lần thứ VI của Đảng Cộng sản Việt Nam diễn ra vào tháng 12/1986 đã đề ra đường lối Đổi mới toàn diện, trước hết tập trung vào đổi mới tư duy kinh tế và cơ chế quản lý. Đây là bước ngoặt quan trọng trong quá trình phát triển đất nước, từng bước khắc phục những khó khăn, khủng hoảng kinh tế - xã hội và mở ra thời kỳ phát triển, hội nhập mới.'
  },
  {
    id: 8,
    date: 'Năm 1995',
    title: 'Gia nhập ASEAN và bình thường hóa quan hệ với Hoa Kỳ',
    shareLink: 'https://share.google/q3CNdgxsCBSohokYB',
    image:
      'https://i1cdn.vnecdn.net/tiasang/2025/11/19/vietnam-asean-anh-2-1763552476.jpg?w=0&h=0&q=100&dpr=2&fit=crop&s=nH5aeWlc8zapBu8T97mAfg',
    fallbackImage: '/image/cover.jpg',
    content:
      'Năm 1995 đánh dấu bước tiến quan trọng trong chính sách đối ngoại của Việt Nam khi chính thức gia nhập Hiệp hội các quốc gia Đông Nam Á (ASEAN) ngày 28/7 và bình thường hóa quan hệ ngoại giao với Hoa Kỳ ngày 12/7. Những sự kiện này góp phần phá vỡ thế bao vây, cấm vận, mở rộng quan hệ hợp tác quốc tế và tạo điều kiện thuận lợi cho quá trình hội nhập khu vực, quốc tế của Việt Nam.'
  }
];

// =========================================================================
// 6 KHỐI VIDEO + TEXT BỐ CỤC ZIGZAG (GIỮ NGUYÊN VĂN 100%)
// =========================================================================
const ZIGZAG_BLOCKS = [
  {
    id: 1,
    driveUrl: 'https://drive.google.com/file/d/1oJUXGHLBmJ1YAttqMeM9T5EXnRFpR2Js/view?usp=drive_link',
    embedBase: 'https://drive.google.com/file/d/1oJUXGHLBmJ1YAttqMeM9T5EXnRFpR2Js/preview',
    localSrc: '/videos/zigzag-1.mp4',
    directStreamUrl: 'https://drive.usercontent.google.com/download?id=1oJUXGHLBmJ1YAttqMeM9T5EXnRFpR2Js&export=download&confirm=t',
    title: 'Video tư liệu 1 - Cách mạng Tháng Tám 1945',
    text: 'Thực tiễn cách mạng Việt Nam đã chứng minh trọn vẹn triết lý ấy. Thắng lợi của Cách mạng Tháng Tám năm 1945 không đơn thuần là một sự kiện chính trị sang trang lịch sử dân tộc, mà còn là sự kết tinh cao độ của tinh thần yêu nước, khát vọng độc lập và sức mạnh đoàn kết toàn dân. Dưới sự lãnh đạo của Đảng và Chủ tịch Hồ Chí Minh, hàng triệu người Việt Nam thuộc các giai tầng, dân tộc, tôn giáo khác nhau đã cùng hướng về mục tiêu giải phóng dân tộc. Chính sự đồng lòng và hưởng ứng rộng khắp ấy đã tạo nên sức mạnh chính trị to lớn, đưa khát vọng độc lập trở thành hiện thực.'
  },
  {
    id: 2,
    driveUrl: 'https://drive.google.com/file/d/125HEOrL2KwOyU_S09SNZ9IySo-sege38/view?usp=drive_link',
    embedBase: 'https://drive.google.com/file/d/125HEOrL2KwOyU_S09SNZ9IySo-sege38/preview',
    localSrc: '/videos/zigzag-2.mp4',
    directStreamUrl: 'https://drive.usercontent.google.com/download?id=125HEOrL2KwOyU_S09SNZ9IySo-sege38&export=download&confirm=t',
    title: 'Video tư liệu 2 - Phiên họp đầu tiên Hội đồng Chính phủ 3/9/1945',
    text: 'Ngay sau ngày độc lập, việc xây dựng một chính quyền thực sự của nhân dân, do nhân dân và vì nhân dân đã trở thành nhiệm vụ có ý nghĩa nền tảng. Ngày 3/9/1945, tại phiên họp đầu tiên của Hội đồng Chính phủ, Chủ tịch Hồ Chí Minh đã nêu những nhiệm vụ cấp bách của Nhà nước Việt Nam Dân chủ Cộng hòa. Bên cạnh việc giải quyết nạn đói, nạn dốt, Người đề xuất tổ chức Tổng tuyển cử theo chế độ phổ thông đầu phiếu, xây dựng Hiến pháp dân chủ, thực hiện tự do tín ngưỡng và đoàn kết lương - giáo. Những chủ trương ấy không chỉ nhằm giải quyết khó khăn trước mắt của một quốc gia vừa giành độc lập, mà còn thể hiện tư tưởng xây dựng một chính quyền gắn bó với nhân dân, tôn trọng quyền làm chủ và quy tụ sức mạnh của toàn dân tộc.'
  },
  {
    id: 3,
    driveUrl: 'https://drive.google.com/file/d/1KBWiNCDxpy4RlJiSTQwggjLdGVqYFLI7/view?usp=drive_link',
    embedBase: 'https://drive.google.com/file/d/1KBWiNCDxpy4RlJiSTQwggjLdGVqYFLI7/preview',
    localSrc: '/videos/zigzag-3.mp4',
    directStreamUrl: 'https://drive.usercontent.google.com/download?id=1KBWiNCDxpy4RlJiSTQwggjLdGVqYFLI7&export=download&confirm=t',
    title: 'Video tư liệu 3 - Cuộc Tổng tuyển cử đầu tiên 6/1/1946',
    text: 'Tư tưởng ấy sớm được cụ thể hóa bằng cuộc Tổng tuyển cử đầu tiên ngày 6/1/1946. Lần đầu tiên, người dân Việt Nam được thực hiện quyền bầu cử và ứng cử với tư cách công dân của một quốc gia độc lập, không phân biệt nam nữ, giàu nghèo, dân tộc hay tôn giáo. Từ chỗ là lực lượng đứng lên giành chính quyền, nhân dân từng bước trở thành chủ thể tham gia vào việc xây dựng và quyết định những vấn đề hệ trọng của đất nước. Đây cũng là biểu hiện sinh động của mối quan hệ giữa Nhà nước với nhân dân: chính quyền chỉ thực sự vững mạnh khi dựa trên quyền làm chủ, sự tham gia và niềm tin của người dân.'
  },
  {
    id: 4,
    driveUrl: 'https://drive.google.com/file/d/1WzLVOGzNul2WYHoXkpLGNSrqK5uNTe7d/view?usp=drive_link',
    embedBase: 'https://drive.google.com/file/d/1WzLVOGzNul2WYHoXkpLGNSrqK5uNTe7d/preview',
    localSrc: '/videos/zigzag-4.mp4',
    directStreamUrl: 'https://drive.usercontent.google.com/download?id=1WzLVOGzNul2WYHoXkpLGNSrqK5uNTe7d&export=download&confirm=t',
    title: 'Video tư liệu 4 - Chiến thắng Điện Biên Phủ 1954',
    text: 'Tinh thần đại đoàn kết tiếp tục được phát huy trong cuộc kháng chiến chống thực dân Pháp. Sức mạnh dân tộc không chỉ hiện diện nơi chiến trường, mà còn được bồi đắp từ sự chi viện của hậu phương, những đoàn dân công hỏa tuyến, thanh niên xung phong và sự đóng góp bền bỉ của hàng triệu người dân. Chiến thắng Điện Biên Phủ năm 1954 là minh chứng tiêu biểu cho sức mạnh của toàn dân tộc khi ý chí của nhân dân hòa quyện với đường lối lãnh đạo của Đảng. Đó không chỉ là thắng lợi quân sự, mà còn là kết quả của sự đồng lòng, chung sức vì mục tiêu độc lập và tự do.'
  },
  {
    id: 5,
    driveUrl: 'https://drive.google.com/file/d/154cBSNfIWWWRtO5v69FpLvONYcPP6x35/view?usp=drive_link',
    embedBase: 'https://drive.google.com/file/d/154cBSNfIWWWRtO5v69FpLvONYcPP6x35/preview',
    localSrc: '/videos/zigzag-5.mp4',
    directStreamUrl: 'https://drive.usercontent.google.com/download?id=154cBSNfIWWWRtO5v69FpLvONYcPP6x35&export=download&confirm=t',
    title: 'Video tư liệu 5 - Bài nói chuyện tại Trường Đại học Nhân dân Việt Nam 8/12/1956',
    text: 'Sau chiến thắng Điện Biên Phủ, trong quá trình xây dựng miền Bắc và tiếp tục sự nghiệp đấu tranh thống nhất đất nước, Chủ tịch Hồ Chí Minh một lần nữa khẳng định vị trí và sức mạnh của nhân dân. Trong bài nói chuyện tại Trường Đại học Nhân dân Việt Nam ngày 8/12/1956, Người nhấn mạnh: “Trong bầu trời không gì quý bằng nhân dân. Trong thế giới không gì mạnh bằng lực lượng đoàn kết của nhân dân”. Lời khẳng định ấy không chỉ đề cao vai trò của nhân dân trong sự nghiệp cách mạng, mà còn nhấn mạnh rằng sức mạnh của Đảng và Nhà nước phải bắt nguồn từ lòng dân, được xây dựng trên nền tảng đoàn kết và sự đồng thuận của toàn xã hội.'
  },
  {
    id: 6,
    driveUrl: 'https://drive.google.com/file/d/1a6_JDV4ULVuw53Ztp-iU4WmoUzH_WgtV/view?usp=drive_link',
    embedBase: 'https://drive.google.com/file/d/1a6_JDV4ULVuw53Ztp-iU4WmoUzH_WgtV/preview',
    localSrc: '/videos/zigzag-6.mp4',
    directStreamUrl: 'https://drive.usercontent.google.com/download?id=1a6_JDV4ULVuw53Ztp-iU4WmoUzH_WgtV&export=download&confirm=t',
    title: 'Video tư liệu 6 - Đại thắng mùa Xuân 1975',
    text: 'Tiếp nối tinh thần ấy, trong cuộc kháng chiến chống Mỹ, cứu nước, sức mạnh đại đoàn kết tiếp tục được phát huy thông qua sự gắn bó giữa hậu phương và tiền tuyến, sự chung sức của đồng bào hai miền Nam - Bắc và sự ủng hộ của nhân dân đối với sự nghiệp thống nhất đất nước. Đỉnh cao là Đại thắng mùa Xuân năm 1975, với Chiến dịch Hồ Chí Minh lịch sử, kết thúc thắng lợi cuộc kháng chiến, giải phóng hoàn toàn miền Nam, thống nhất đất nước. Từ Cách mạng Tháng Tám đến ngày toàn thắng, lịch sử đã nhiều lần chứng minh rằng khi lòng dân cùng hướng về mục tiêu chung, sức mạnh của cả dân tộc được quy tụ và nhân lên.'
  }
];

// =========================================================================
// SUB-COMPONENT: PHOTO CARD FOR SCROLL-DRIVEN TIMELINE FILMSTRIP
// =========================================================================
function TimelineCardImage({ item, isActive }) {
  const [imgState, setImgState] = useState('primary'); // 'primary' | 'fallback' | 'error'

  return (
    <div
      className={`p-1.5 transition-all duration-500 ${
        isActive
          ? 'bg-white shadow-[0_22px_50px_-14px_rgba(27,23,23,0.42)] ring-1 ring-[#810100]/40'
          : 'bg-white/40 shadow-md ring-1 ring-black/10'
      }`}
    >
      <div className="relative w-full aspect-[16/10] bg-neutral-900 overflow-hidden">
        {imgState !== 'error' ? (
          <img
            src={imgState === 'primary' ? item.image : item.fallbackImage}
            alt={`${item.date}: ${item.title}`}
            referrerPolicy="no-referrer"
            onError={() => {
              if (imgState === 'primary') {
                setImgState('fallback');
              } else {
                setImgState('error');
              }
            }}
            className={`w-full h-full object-cover object-center transition-all duration-700 ${
              isActive
                ? 'brightness-100 contrast-[1.03] grayscale-0 scale-100'
                : 'brightness-50 grayscale-[65%] scale-[1.04]'
            }`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#2a0c0c] via-[#4a0606] to-[#1B1717] text-[#EDEBDD] p-4 text-center">
            <ImageOff className="w-8 h-8 text-[#EDEBDD]/60 mb-2" />
            <p className="text-xs font-medium text-center text-[#EDEBDD]/85">
              Ảnh tư liệu lịch sử
            </p>
          </div>
        )}

        {/* Subtle inner archival frame vignette */}
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgba(0,0,0,0.22)]" />

        {/* Subtle bottom-right source link on active card */}
        {isActive && (
          <a
            href={item.shareLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 hover:bg-[#810100] backdrop-blur-sm text-[11px] text-white/95 transition-colors"
            title="Xem ảnh tư liệu gốc"
          >
            <span>Nguồn ảnh</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// SUB-COMPONENT: REUTERS GRAPHICS STYLE SCROLL-DRIVEN HORIZONTAL TIMELINE
// - Nội dung chi tiết ở trên, chính giữa (tự đổi theo mốc khi scroll)
// - Thanh trượt timeline ngang ghi mốc thời gian ở giữa
// - Dải ảnh tư liệu bên dưới kèm ghi chú tên sự kiện dưới mỗi ảnh
// - Khi scroll xuống: sáng ảnh ở mốc thời gian sau, trượt vào giữa & đổi text
// =========================================================================
function ScrollyHorizontalTimeline() {
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [layout, setLayout] = useState({ cardW: 420, gap: 28 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      TIMELINE_DATA.length - 1,
      Math.max(0, Math.round(latest * (TIMELINE_DATA.length - 1)))
    );
    setActiveIdx((prev) => (prev === idx ? prev : idx));
  });

  useEffect(() => {
    const updateLayout = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setLayout({ cardW: Math.min(w - 64, 290), gap: 16 });
      } else if (w < 1024) {
        setLayout({ cardW: 340, gap: 24 });
      } else if (w < 1280) {
        setLayout({ cardW: 390, gap: 28 });
      } else {
        setLayout({ cardW: 430, gap: 32 });
      }
    };

    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, []);

  const scrollToMilestone = (idx) => {
    const el = containerRef.current;
    if (!el) return;
    const clampedIdx = Math.max(0, Math.min(TIMELINE_DATA.length - 1, idx));
    const rect = el.getBoundingClientRect();
    const containerTop = rect.top + window.scrollY;
    const scrollableDistance = Math.max(1, el.offsetHeight - window.innerHeight);
    const ratio = clampedIdx / (TIMELINE_DATA.length - 1);
    window.scrollTo({
      top: containerTop + ratio * scrollableDistance,
      behavior: 'smooth'
    });
  };

  const activeItem = TIMELINE_DATA[activeIdx];
  const activeYearWatermark = activeItem.date.match(/\d{4}/)?.[0] || '';

  return (
    <div
      ref={containerRef}
      style={{ height: `${TIMELINE_DATA.length * 60 + 40}vh` }}
      className="relative w-full my-16 sm:my-24 bg-gradient-to-b from-[#F1EEE3] via-[#EAE5D5] to-[#F1EEE3] border-y border-[#810100]/20"
    >
      {/* Sticky Viewport Stage */}
      <div className="sticky top-14 sm:top-16 h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)] w-full flex flex-col justify-between py-4 sm:py-6 overflow-hidden">
        {/* Subtle Giant Archival Year Watermark Behind Text */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-4 sm:top-6 left-1/2 -translate-x-1/2 font-anton text-[110px] sm:text-[165px] lg:text-[210px] leading-none tracking-wider text-[#810100]/[0.045] z-0"
        >
          {activeYearWatermark}
        </div>

        {/* ---------------------------------------------------------------
            TOP: TIÊU ĐỀ + NỘI DUNG Ở TRÊN, CHÍNH GIỮA (ĐỔI TEXT KHI SCROLL)
           --------------------------------------------------------------- */}
        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 text-center shrink-0">
          <div className="flex items-center justify-center gap-3 mb-1.5">
            <span className="h-px w-8 bg-[#810100]/35" />
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#810100]/80">
              Dòng chảy lịch sử
            </span>
            <span className="h-px w-8 bg-[#810100]/35" />
          </div>

          <h4 className="font-anton text-xl sm:text-2xl md:text-3xl text-[#810100] uppercase tracking-wide">
            Những cột mốc lịch sử chói lọi của dân tộc
          </h4>

          {/* Centered Active Description */}
          <div className="min-h-[112px] sm:min-h-[122px] md:min-h-[128px] mt-2.5 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-3xl mx-auto"
              >
                <p className="font-lora text-center text-xs sm:text-sm md:text-[15px] lg:text-[16px] text-neutral-800 leading-[1.75] font-normal">
                  {activeItem.content}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ---------------------------------------------------------------
            MIDDLE: THANH TRƯỢT TIMELINE GHI MỐC THỜI GIAN
           --------------------------------------------------------------- */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 shrink-0 my-1 sm:my-2">
          {/* Mobile active date pill */}
          <div className="md:hidden text-center mb-2">
            <span className="inline-block px-3.5 py-0.5 rounded-full bg-[#810100] text-[#EDEBDD] font-anton text-xs tracking-wider shadow-sm">
              {activeItem.date}
            </span>
          </div>

          <div className="relative pt-2 pb-1">
            {/* Horizontal Track Line */}
            <div className="absolute left-3 right-3 top-[13px] h-[2px] bg-[#810100]/20 rounded-full overflow-hidden">
              <motion.div
                style={{ scaleX: scrollYProgress }}
                className="h-full w-full bg-gradient-to-r from-[#630000] via-[#810100] to-[#a80f0e] origin-left"
              />
            </div>

            {/* 8 Milestone Nodes & Time Labels */}
            <div className="relative flex items-start justify-between">
              {TIMELINE_DATA.map((item, idx) => {
                const isActive = idx === activeIdx;
                const isPassed = idx < activeIdx;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToMilestone(idx)}
                    aria-label={`${item.date}: ${item.title}`}
                    className="group flex flex-col items-center cursor-pointer focus:outline-none px-0.5 sm:px-1"
                  >
                    {/* Dot on slider rail */}
                    <span
                      className={`relative z-10 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? 'bg-[#810100] ring-4 ring-[#810100]/25 scale-125 shadow-md'
                          : isPassed
                            ? 'bg-[#810100] scale-100'
                            : 'bg-[#FAF9F5] border-2 border-[#810100]/45 group-hover:border-[#810100]'
                      }`}
                    >
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#EDEBDD]" />
                      )}
                    </span>

                    {/* Time marker text (desktop/tablet) */}
                    <span
                      className={`hidden md:block mt-2.5 text-[11px] lg:text-xs whitespace-nowrap transition-all duration-300 ${
                        isActive
                          ? 'text-[#810100] font-bold scale-105'
                          : isPassed
                            ? 'text-neutral-700 font-medium'
                            : 'text-neutral-500 font-normal group-hover:text-[#810100]'
                      }`}
                    >
                      {item.date}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ---------------------------------------------------------------
            BOTTOM: DẢI ẢNH TƯ LIỆU (SÁNG ẢNH MỐC ĐANG CHỌN + GHI CHÚ TÊN SỰ KIỆN)
           --------------------------------------------------------------- */}
        <div className="relative z-10 w-full overflow-hidden py-1 flex-1 flex items-center min-h-0">
          {/* Edge fade masks matched to parchment canvas */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-28 bg-gradient-to-r from-[#ECE8DA] via-[#ECE8DA]/70 to-transparent z-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-28 bg-gradient-to-l from-[#ECE8DA] via-[#ECE8DA]/70 to-transparent z-20" />

          <motion.div
            animate={{ x: -(activeIdx * (layout.cardW + layout.gap)) }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
            style={{
              left: '50%',
              marginLeft: -layout.cardW / 2,
              gap: `${layout.gap}px`
            }}
            className="relative flex items-start will-change-transform"
          >
            {TIMELINE_DATA.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={item.id}
                  onClick={() => scrollToMilestone(idx)}
                  style={{ width: `${layout.cardW}px` }}
                  className={`shrink-0 cursor-pointer transition-all duration-500 ${
                    isActive
                      ? 'opacity-100 scale-100 z-10'
                      : 'opacity-40 scale-[0.91] hover:opacity-75'
                  }`}
                >
                  {/* Image */}
                  <TimelineCardImage item={item} isActive={isActive} />

                  {/* Event Title Caption Underneath Image */}
                  <div className="mt-3 px-1 text-center">
                    <p
                      className={`text-center font-anton leading-snug transition-colors duration-300 ${
                        isActive
                          ? 'text-[#810100] text-sm sm:text-base md:text-lg tracking-wide'
                          : 'text-neutral-600 text-xs sm:text-sm'
                      }`}
                    >
                      {item.title}
                    </p>
                    <div
                      className={`mx-auto mt-1.5 h-[2px] rounded-full bg-[#810100] transition-all duration-500 ${
                        isActive ? 'w-10 opacity-100' : 'w-0 opacity-0'
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Progress & Quick Controls */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 flex items-center justify-center gap-4 shrink-0 pt-1">
          <button
            type="button"
            disabled={activeIdx === 0}
            onClick={() => scrollToMilestone(activeIdx - 1)}
            aria-label="Mốc trước"
            className="w-8 h-8 rounded-full border border-[#810100]/30 bg-white/85 hover:bg-[#810100] hover:text-white text-[#810100] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-all shadow-sm cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="text-xs font-anton tracking-[0.2em] text-[#810100] px-2">
            0{activeIdx + 1} / 0{TIMELINE_DATA.length}
          </span>

          <button
            type="button"
            disabled={activeIdx === TIMELINE_DATA.length - 1}
            onClick={() => scrollToMilestone(activeIdx + 1)}
            aria-label="Mốc tiếp theo"
            className="w-8 h-8 rounded-full border border-[#810100]/30 bg-white/85 hover:bg-[#810100] hover:text-white text-[#810100] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-all shadow-sm cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// SUB-COMPONENT: REUTERS GRAPHICS STYLE ZIGZAG VIDEO + TEXT BLOCK
// - Video tự phát thuần HTML5 (KHÔNG controls, KHÔNG tua/pause/tốc độ)
// - Trước khi scroll tới: video dừng & mờ tối, text ẩn hoàn toàn
// - Khi scroll tới viewport: video tự động phát & rõ nét + text đồng thời hiện ra
// - Bố cục so le bất đối xứng kiểu Reuters Graphics (chữ không đóng khung)
// =========================================================================
function ZigzagVideoBlock({ item, index }) {
  const blockRef = useRef(null);
  const videoRef = useRef(null);

  const isInView = useInView(blockRef, {
    amount: 0.4,
    margin: '-12% 0px -12% 0px'
  });

  // Khối 1, 3, 5 (index 0, 2, 4): Video Trái - Text Phải
  // Khối 2, 4, 6 (index 1, 3, 5): Text Trái - Video Phải
  const isVideoLeft = index % 2 === 0;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView) {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    } else {
      video.pause();
    }
  }, [isInView]);

  return (
    <div
      ref={blockRef}
      className={`relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 xl:gap-10 ${
        index > 0 ? 'pt-10 sm:pt-14 border-t border-white/[0.06]' : ''
      }`}
    >
      {/* VIDEO FRAME (Borderless, sharp Reuters editorial look, zero controls) */}
      <div
        className={`relative lg:col-span-7 ${
          isVideoLeft ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        {/* Subtle warm ambient cinema glow behind active video */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-4 bg-[radial-gradient(ellipse_at_center,rgba(129,1,0,0.22),transparent_70%)] blur-2xl transition-opacity duration-700 ${
            isInView ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          className={`relative w-full aspect-video overflow-hidden bg-black transition-all duration-700 ease-out ${
            isInView
              ? 'opacity-100 blur-0 scale-100 brightness-100 shadow-[0_24px_65px_-12px_rgba(0,0,0,0.85)] ring-1 ring-white/15'
              : 'opacity-25 blur-[2px] scale-[0.97] brightness-75 shadow-lg ring-1 ring-white/5'
          }`}
        >
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="metadata"
            disablePictureInPicture
            disableRemotePlayback
            controls={false}
            controlsList="nodownload nofullscreen noremoteplayback noplaybackrate"
            onContextMenu={(e) => e.preventDefault()}
            onLoadedMetadata={(e) => {
              if (e.currentTarget.currentTime === 0) {
                e.currentTarget.currentTime = 0.05;
              }
            }}
            aria-label={item.title}
            className="w-full h-full object-cover block pointer-events-none select-none"
          >
            <source src={item.localSrc} type="video/mp4" />
            <source src={item.directStreamUrl} type="video/mp4" />
          </video>
        </div>
      </div>

      {/* EDITORIAL TEXT (Compact height <= video height, justified flush margins) */}
      <motion.div
        initial={false}
        animate={
          isInView
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 18 }
        }
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className={`lg:col-span-5 ${
          isVideoLeft ? 'lg:order-2' : 'lg:order-1'
        } ${isInView ? 'pointer-events-auto' : 'pointer-events-none'}`}
      >
        <div
          className={`h-[2px] bg-gradient-to-r from-[#b81d1c] to-transparent mb-3.5 transition-all duration-700 ${
            isInView ? 'w-10 opacity-100' : 'w-0 opacity-0'
          }`}
        />
        <p className="font-lora text-sm lg:text-[14px] xl:text-[15px] leading-[1.6] text-[#EDEBDD]/90 font-normal text-justify">
          {item.text}
        </p>
      </motion.div>
    </div>
  );
}

// =========================================================================
// MAIN COMPONENT: CHAPTER ONE (#chuong-1)
// =========================================================================
export default function ChapterOne() {
  const [isMainVideoOpen, setIsMainVideoOpen] = useState(false);
  const mainVideoWrapRef = useRef(null);

  useEffect(() => {
    if (!isMainVideoOpen) return undefined;
    const target = mainVideoWrapRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (document.fullscreenElement || document.webkitFullscreenElement) return;
        if (!entry.isIntersecting) {
          setIsMainVideoOpen(false);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [isMainVideoOpen]);

  return (
    <section
      id="chuong-1"
      className="editorial-paper-bg text-neutral-800 py-16 sm:py-24"
    >
      {/* ===================================================================
          TOP CONTAINER: SECTION 1 (MỞ ĐẦU CHƯƠNG I)
         =================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* -----------------------------------------------------------------
            1. PHẦN MỞ ĐẦU CHƯƠNG I (GIỮ NGUYÊN)
           ----------------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9 }}
          className="mb-14 sm:mb-20 text-center max-w-4xl mx-auto"
        >
          {/* Editorial Chapter Badge with Flanking Hairlines */}
          <div className="flex items-center justify-center gap-3.5 mb-5">
            <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#810100]/50" />
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#810100]/10 border border-[#810100]/25 text-[#810100] text-xs font-bold tracking-[0.22em] uppercase">
              CHƯƠNG I
            </div>
            <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#810100]/50" />
          </div>

          <h2 className="font-acme text-xl sm:text-3xl md:text-4xl text-[#630000] tracking-wide mb-2.5 font-normal">
            Sức mạnh lòng dân:
          </h2>

          <h3 className="font-anton text-3xl sm:text-5xl md:text-6xl lg:text-[68px] text-[#810100] tracking-wide uppercase leading-[1.12] font-normal drop-shadow-[0_2px_10px_rgba(129,1,0,0.08)]">
            Nguồn lực quyết định mọi thắng lợi lịch sử
          </h3>

          {/* Clean Editorial Divider */}
          <div className="w-16 h-[2px] bg-[#810100]/45 mx-auto mt-6" />
        </motion.div>

        {/* VIDEOGRAPHIC SECTION (16:9 responsive, archival gallery bezel) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mb-16 sm:mb-24 max-w-5xl mx-auto"
        >
          <div
            ref={mainVideoWrapRef}
            className="p-2 sm:p-3 bg-white rounded-2xl sm:rounded-3xl shadow-[0_24px_65px_-18px_rgba(27,23,23,0.22)] ring-1 ring-[#810100]/15"
          >
            <div className="relative w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden bg-[#1B1717]">
              {!isMainVideoOpen ? (
                <button
                  type="button"
                  onClick={() => setIsMainVideoOpen(true)}
                  aria-label="Phát video tư liệu: Hành trình lịch sử 80 năm dựng nước và giữ nước"
                  className="group relative w-full h-full block cursor-pointer focus:outline-none"
                >
                  <img
                    src="/image/video-1216-poster.jpg"
                    alt="Video tư liệu: Hành trình lịch sử 80 năm dựng nước và giữ nước"
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                  {/* Subtle hover scrim only */}
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />

                  {/* Clean Centered Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#810100]/92 group-hover:bg-[#9E0B0A] border-2 border-[#EDEBDD]/90 shadow-[0_12px_32px_rgba(0,0,0,0.45)] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 text-[#EDEBDD] fill-[#EDEBDD] ml-1" />
                    </span>
                  </div>
                </button>
              ) : (
                <iframe
                  className="w-full h-full border-0"
                  src="https://drive.google.com/file/d/1Lg1dw3wsQx3TLCugPPnlbtqHnMGKOy7z/preview?autoplay=1"
                  title="Sức mạnh lòng dân - Nguồn lực quyết định mọi thắng lợi lịch sử"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
              )}
            </div>
          </div>
          <p className="text-center text-xs sm:text-sm text-neutral-500 mt-4 italic">
            Video tư liệu: Hành trình lịch sử 80 năm dựng nước và giữ nước của dân tộc Việt Nam.
          </p>
        </motion.div>

        {/* ĐOẠN MỞ ĐẦU (GIỮ NGUYÊN, drop-cap tạp chí) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto mb-10 py-7 sm:py-9 border-y border-[#810100]/15"
        >
          <p className="editorial-dropcap font-lora text-base sm:text-lg md:text-[19px] text-neutral-800 leading-[1.85] font-normal text-justify">
            Hơn tám thập kỷ trải qua kể từ Ngày Độc lập 2/9/1945, Việt Nam đã trải qua một hành trình lịch sử đầy kiêu hãnh. Từ một quốc gia non trẻ phải đối mặt với vô vàn thử thách hiểm nghèo ngay sau khi giành lại quyền tự chủ, Việt Nam hôm nay đã vươn lên thành một nền kinh tế phát triển năng động, hội nhập sâu rộng và khẳng định được thế và lực trên bản đồ quốc tế.
          </p>
        </motion.div>
      </div>

      {/* ===================================================================
          2. INTERACTIVE TIMELINE (REUTERS GRAPHICS SCROLL-DRIVEN HORIZONTAL)
             Nội dung ở trên chính giữa -> Thanh trượt timeline -> Dải ảnh sáng dần khi scroll
         =================================================================== */}
      <ScrollyHorizontalTimeline />

      {/* ===================================================================
          MID CONTAINER: SECTION 3 (ĐOẠN DẪN & QUOTE PGS.TS BÙI ĐÌNH PHONG)
         =================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* -----------------------------------------------------------------
            3. ĐOẠN DẪN & QUOTE PGS.TS BÙI ĐÌNH PHONG (GIỮ NGUYÊN)
           ----------------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8 }}
          className="mb-14 sm:mb-20 max-w-3xl mx-auto space-y-6 font-lora text-base sm:text-lg md:text-[19px] text-neutral-800 leading-[1.85] font-normal"
        >
          <p className="pl-5 border-l-2 border-[#810100]/60">
            Nhìn lại từng cột mốc chói lọi, từ ngọn lửa Cách mạng Tháng Tám 1945, âm vang Điện Biên Phủ 1954, thống nhất non sông năm 1975 cho tới công cuộc Đổi mới toàn diện 1986, một chân lý vĩnh hằng luôn được khẳng định:{' '}
            <strong className="font-semibold text-[#810100]">
              Nhân dân chính là gốc rễ, là nguồn đòn bẩy nội sinh quyết định mọi bước chuyển mình của dân tộc.
            </strong>
          </p>

          <p className="text-neutral-700">
            Bình luận về dòng chảy lịch sử này, PGS.TS Bùi Đình Phong (Học viện Chính trị Quốc gia Hồ Chí Minh) khẳng định rằng dẫu thời gian có thể trôi qua, các giá trị tư tưởng nền tảng mà Chủ tịch Hồ Chí Minh đã đúc kết trong Tuyên ngôn Độc lập, từ khát vọng tự do, quyền dân chủ cho đến chiến lược đại đoàn kết vẫn giữ nguyên giá trị soi đường cho sự nghiệp phát triển đất nước hôm nay.
          </p>
        </motion.div>

        {/* KHỐI QUOTE 1: PGS.TS BÙI ĐÌNH PHONG (Layout 16:9, nền #EDEBDD, ảnh trái, quote phải) */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9 }}
          className="mb-20 sm:mb-28 max-w-5xl mx-auto rounded-3xl overflow-hidden bg-[#EDEBDD] border border-[#810100]/25 ring-1 ring-inset ring-[#810100]/10 shadow-[0_24px_60px_-16px_rgba(27,23,23,0.18)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch md:aspect-[16/9] min-h-[360px]">
            {/* Left: Portrait Image */}
            <div className="md:col-span-5 relative bg-neutral-900 overflow-hidden min-h-[280px] md:min-h-full">
              <img
                src="/image/PGS Bùi Đình Phong.jpg"
                alt="PGS.TS Bùi Đình Phong"
                className="w-full h-full object-cover object-center filter contrast-105"
                onError={(e) => {
                  e.currentTarget.src = '/image/pgs.jpg';
                }}
              />
              {/* Smooth editorial edge blend into cream card */}
              <div className="hidden md:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#EDEBDD] via-[#EDEBDD]/45 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden" />
              <div className="absolute bottom-3 left-4 md:hidden text-white font-anton text-sm">
                PGS.TS Bùi Đình Phong
              </div>
            </div>

            {/* Right: Quote Block */}
            <div className="md:col-span-7 p-8 sm:p-10 md:p-12 flex flex-col justify-center relative overflow-hidden">
              {/* Faint decorative quote watermark */}
              <Quote
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -right-4 w-32 h-32 text-[#810100]/[0.05] rotate-12"
              />

              <Quote className="w-10 h-10 text-[#810100]/30 mb-4 relative z-10" />

              <motion.blockquote
                initial={{ opacity: 0, x: 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative z-10 font-lora text-base sm:text-lg md:text-[21px] font-medium text-neutral-800 italic leading-[1.7] mb-7"
              >
                “Chúng ta có Tuyên ngôn Độc lập là nhờ Cách mạng tháng Tám, mà có được Cách mạng tháng Tám là nhờ rất nhiều yếu tố, trong đó quan trọng nhất là sức mạnh của trí dân, lòng dân, niềm tin của dân. Có niềm tin của dân là có tất cả”
              </motion.blockquote>

              <div className="relative z-10 pt-2">
                <div className="w-10 h-[2px] bg-[#810100] mb-3 rounded-full" />
                <p className="font-anton text-lg sm:text-xl text-[#810100] tracking-wide uppercase text-left">
                  PGS.TS Bùi Đình Phong
                </p>
                <p className="text-xs sm:text-sm text-neutral-600 font-medium text-left mt-0.5">
                  Giảng viên cao cấp, Học viện Chính trị quốc gia Hồ Chí Minh
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ===================================================================
          4.1. KHỐI SCROLLYTELLING FULL-SCREEN NGAY SAU QUOTE PGS.TS BÙI ĐÌNH PHONG
               - Ảnh ghim kín toàn màn hình ngay dưới navbar, căn ưu tiên phần trên (object-[center_8%]) để thấy trọn khuôn mặt Nguyễn Ái Quốc
               - Scroll xuống tiếp thì chữ hiện từ dưới lên trên
               - Chữ đen (text-neutral-900), box nền be opacity 70%
         =================================================================== */}
      <div className="relative w-full min-h-[210vh]">
        {/* Sticky Full-Screen Background Image (kín màn hình, giữ trọn phần đầu/khuôn mặt) */}
        <div className="sticky top-14 sm:top-16 h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)] w-full overflow-hidden bg-neutral-950">
          <img
            src="https://file3.qdnd.vn/data/images/14/2019/06/14/lamanh/1%206.jpg"
            alt="Nguyễn Ái Quốc - Chủ tịch Hồ Chí Minh"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/image/bac-ho.jpg';
            }}
            className="w-full h-full object-cover object-[center_8%] filter contrast-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-[#121317]/65 pointer-events-none" />
        </div>

        {/* Scrolling Text Box Rising From Bottom to Top */}
        <div className="relative z-20 -mt-[calc(100vh-4rem)] min-h-[210vh] flex flex-col justify-end pt-[100vh] pb-[32vh] px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#EDEBDD]/70 backdrop-blur-sm p-8 sm:p-10 rounded-2xl shadow-[0_24px_60px_-12px_rgba(0,0,0,0.45)] max-w-3xl mx-auto border border-[#810100]/20 ring-1 ring-inset ring-white/40"
          >
            <div className="w-12 h-1 bg-[#810100] rounded-full mb-5" />
            <p className="font-lora text-neutral-900 text-base sm:text-lg md:text-[19px] leading-[1.8] font-medium text-justify">
              Ngay từ rất sớm, Nguyễn Ái Quốc đã nhận thức sâu sắc vai trò của sự nêu gương trong việc tập hợp và vận động quần chúng. Trong thư gửi đồng chí Pêtôrốp, Tổng Thư ký Ban Phương Đông của Quốc tế Cộng sản, ngày 20/5/1924, Người viết: “Các dân tộc phương Đông đều giàu tình cảm, và đối với họ, một tấm gương sống còn có giá trị hơn một trăm bài diễn văn tuyên truyền”. Quan điểm ấy không chỉ đề cao sức thuyết phục của hành động nêu gương, mà còn đặt nền tảng cho yêu cầu xây dựng niềm tin của nhân dân thông qua trách nhiệm và hành động thực tiễn của người cán bộ cách mạng.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ===================================================================
          4.2. CHUỖI 6 KHỐI VIDEO + TEXT BỐ CỤC ZIGZAG (REUTERS GRAPHICS)
               Nền tối điện ảnh full-width, video không controls tự phát khi scroll tới
         =================================================================== */}
      <div className="relative w-full bg-gradient-to-b from-[#121317] via-[#161317] to-[#121317] text-[#EDEBDD] py-16 sm:py-22 lg:py-24 mb-20 sm:mb-28">
        {/* Subtle top crimson hairline */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#810100]/50 to-transparent" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-10 sm:space-y-14 lg:space-y-16">
          {ZIGZAG_BLOCKS.map((item, idx) => (
            <ZigzagVideoBlock key={item.id} item={item} index={idx} />
          ))}
        </div>

        {/* Subtle bottom crimson hairline */}
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#810100]/50 to-transparent" />
      </div>

      {/* ===================================================================
          BOTTOM CONTAINER: SECTIONS 4.3, 5
         =================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* -----------------------------------------------------------------
            4.3. KHỐI 3 ĐOẠN VĂN CĂN GIỮA
                 max-w-3xl mx-auto text-center space-y-6
           ----------------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85 }}
          className="mb-20 sm:mb-28"
        >
          {/* Top Clean Divider */}
          <div className="w-24 sm:w-32 h-px bg-gradient-to-r from-transparent via-[#810100]/45 to-transparent mx-auto mb-10" />

          <div className="max-w-3xl mx-auto space-y-6">
            <p className="font-lora text-justify text-base sm:text-lg md:text-[19px] text-neutral-800 leading-[1.85] font-normal">
              Bước vào giai đoạn phát triển mới, việc củng cố niềm tin của nhân dân đối với Đảng và Nhà nước tiếp tục là điều kiện quan trọng để phát huy sức mạnh đại đoàn kết toàn dân tộc. Niềm tin ấy không thể chỉ được khơi dậy bằng những lời kêu gọi, mà phải được vun đắp từ năng lực lãnh đạo, hiệu quả quản lý và những chuyển biến thực chất trong đời sống. Đội ngũ cán bộ, đảng viên, đặc biệt là người đứng đầu, cần giữ vững bản lĩnh, nêu cao tinh thần trách nhiệm, đặt lợi ích quốc gia, dân tộc và quyền lợi chính đáng của nhân dân lên trên hết. Tinh thần nêu gương mà Chủ tịch Hồ Chí Minh từng đề cao cần được thể hiện bằng hành động cụ thể, bằng sự tận tâm và trách nhiệm trong thực thi nhiệm vụ.
            </p>

            <p className="font-lora text-justify text-base sm:text-lg md:text-[19px] text-neutral-800 leading-[1.85] font-normal">
              Thước đo của niềm tin ấy nằm ở chính cách Đảng và Nhà nước gắn bó với nhân dân trong thực tiễn: biết lắng nghe tâm tư, nguyện vọng, tôn trọng quyền làm chủ, bảo vệ những quyền và lợi ích hợp pháp, chính đáng của người dân; đồng thời bảo đảm các chủ trương, chính sách được thực thi công khai, minh bạch và hiệu quả. Một bộ máy công quyền liêm chính, gần dân, hiểu dân và có trách nhiệm trước dân chính là nền tảng để củng cố sự đồng thuận xã hội. Bởi đại đoàn kết không chỉ được duy trì bằng sự tương đồng về mục tiêu, mà còn được bồi đắp khi mỗi người dân cảm nhận được vai trò, tiếng nói và quyền lợi của mình trong sự phát triển chung của đất nước.
            </p>

            <p className="font-lora text-justify text-base sm:text-lg md:text-[19px] text-neutral-800 leading-[1.85] font-normal">
              Từ những thắng lợi trong lịch sử đến yêu cầu phát triển đất nước hôm nay, lòng dân vẫn luôn là cội nguồn sức mạnh và là điểm tựa cho sự nghiệp cách mạng. Phát huy sức mạnh ấy cũng chính là yêu cầu xuyên suốt trong việc kế thừa tư tưởng Hồ Chí Minh, củng cố mối quan hệ gắn bó giữa Đảng, Nhà nước và nhân dân, đồng thời cụ thể hóa những định hướng phát triển đất nước trong giai đoạn mới.
            </p>
          </div>

          {/* Bottom Clean Divider */}
          <div className="w-24 sm:w-32 h-px bg-gradient-to-r from-transparent via-[#810100]/45 to-transparent mx-auto mt-10" />
        </motion.div>

        {/* -----------------------------------------------------------------
            5. GIỮ QUOTE CỦA BÁC Ở CUỐI CHƯƠNG 1
               Nền #EDEBDD, ảnh Bác Hồ bên trái, chữ đỏ font Google Sans bên phải
           ----------------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9 }}
          className="mb-8 max-w-5xl mx-auto rounded-3xl overflow-hidden bg-[#EDEBDD] border-2 border-[#810100]/30 ring-1 ring-inset ring-[#810100]/10 shadow-[0_28px_70px_-16px_rgba(129,1,0,0.2)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
            {/* Left: Photo */}
            <div className="md:col-span-5 relative min-h-[380px] sm:min-h-[440px] md:min-h-[480px] bg-[#EDEBDD] overflow-hidden">
              <img
                src="/image/image.png"
                alt="Chủ tịch Hồ Chí Minh"
                className="w-full h-full object-cover object-top scale-[1.03] origin-top filter contrast-105"
                onError={(e) => {
                  e.currentTarget.src = '/image/bac-ho.jpg';
                }}
              />
              <div className="absolute inset-0 bg-[#810100]/5 mix-blend-color pointer-events-none" />
              {/* Blend right edge smoothly into card background */}
              <div className="hidden md:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#EDEBDD] via-[#EDEBDD]/80 to-transparent pointer-events-none" />
              <div className="md:hidden absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#EDEBDD] via-[#EDEBDD]/80 to-transparent pointer-events-none" />
            </div>

            {/* Right: Quote in vibrant red (Google Sans) */}
            <div className="md:col-span-7 relative p-8 sm:p-10 md:p-14 flex flex-col justify-center items-start overflow-hidden bg-[radial-gradient(ellipse_at_top_right,rgba(129,1,0,0.05),transparent_65%)]">
              <Quote
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-4 w-36 h-36 text-[#810100]/[0.05]"
              />

              <span className="inline-flex items-center px-4 py-1 rounded-full bg-[#810100] text-[#EDEBDD] text-xs font-anton tracking-[0.18em] uppercase mb-5 w-fit self-start shadow-sm">
                Lời dặn của Bác
              </span>

              <blockquote className="relative z-10 font-sans text-xl sm:text-2xl md:text-[31px] font-bold text-[#810100] leading-[1.35] tracking-normal mb-7">
                “Trong bầu trời không gì quý bằng nhân dân. Trong thế giới không gì mạnh bằng lực lượng đoàn kết của nhân dân”
              </blockquote>

              <div className="relative z-10 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#810100]/70 rounded-full" />
                <p className="font-anton text-base sm:text-lg text-neutral-800 uppercase tracking-wider text-left">
                  Chủ tịch Hồ Chí Minh
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
