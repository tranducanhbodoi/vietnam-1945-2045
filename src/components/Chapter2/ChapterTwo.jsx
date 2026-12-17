import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  Cpu,
  Globe2,
  HeartHandshake,
  GraduationCap,
  ShieldCheck,
  Quote,
  Camera,
  Layers,
  Home,
  CheckCircle2,
  ZoomIn,
  Maximize2,
  X
} from 'lucide-react';
import VietnamMap from './VietnamMap';
import InfrastructureSlider from './InfrastructureSlider';
import PeopleLifeSlider from './PeopleLifeSlider';
import TradeDiplomacySlider from './TradeDiplomacySlider';
import WorldBankGDPChart from './WorldBankGDPChart';
import EconomicStructurePieChart from './EconomicStructurePieChart';
import QualityShiftSection from './QualityShiftSection';
import NewEraDawnSection from './NewEraDawnSection';

export default function ChapterTwo() {
  const [showInfographicModal, setShowInfographicModal] = useState(false);

  return (
    <section id="chuong-2" className="bg-[#FAF9F5] text-neutral-800 pt-16 sm:pt-24 pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* =================================================================
            1. TIÊU ĐỀ CHƯƠNG II & ĐOẠN DẪN ĐẦU CHƯƠNG
           ================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9 }}
          className="mb-14 sm:mb-20 text-center max-w-5xl mx-auto"
        >
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#810100]/10 border border-[#810100]/20 text-[#810100] text-xs font-bold tracking-widest uppercase mb-4">
            CHƯƠNG II: KỶ NGUYÊN BỨT PHÁ
          </div>

          <h2 className="font-acme text-xl sm:text-3xl md:text-4xl text-[#630000] tracking-wide mb-2 font-normal">
            Bốn thập niên Đổi mới
          </h2>

          <h3
            className="font-anton text-3xl sm:text-5xl md:text-[56px] lg:text-[64px] text-[#810100] tracking-wide uppercase leading-[1.22] font-normal"
            style={{ textWrap: 'normal' }}
          >
            <span className="sm:whitespace-nowrap">Những chuyển biến sâu sắc</span>
            <br className="hidden sm:block" />{' '}
            <span className="sm:whitespace-nowrap">và bứt phá toàn diện</span>
          </h3>

          <div className="w-14 h-1.5 bg-[#810100] mx-auto mt-5 sm:mt-6 rounded-full" />

          {/* Lead introductory paragraph */}
          <p className="mt-6 sm:mt-8 text-base sm:text-lg md:text-[21px] text-neutral-700 leading-relaxed font-normal max-w-4xl mx-auto italic text-center">
            “Nếu như trong những năm tháng gian khổ của chiến tranh, sức mạnh lòng dân được hiện thực hóa thành ý chí bảo vệ độc lập, thì trong thời bình, nguồn lực ấy tiếp tục được chuyển hóa thành sức mạnh kinh tế - xã hội.”
          </p>
        </motion.div>

        {/* =================================================================
            2. BỐN THẬP KỶ ĐỔI MỚI (1986-2026)
           ================================================================= */}
        <div className="mb-24 sm:mb-32 max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-10">
            <h4 className="font-anton text-2xl sm:text-3xl md:text-4xl text-[#1B1717] uppercase tracking-wide">
              Những Bước Tiến Ngoạn Mục Của Nền Kinh Tế Năng Động
            </h4>
            <div className="w-14 h-1.5 bg-[#810100] mx-auto mt-4 rounded-full" />
          </div>

          {/* Main Visual Image (Above Text) */}
          <div className="mb-12 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full flex justify-center cursor-pointer"
              onClick={() => setShowInfographicModal(true)}
            >
              <img
                src="/image/infographic-bon-thap-nien-doi-moi.png"
                alt="Bốn thập niên Đổi mới (1986-2026)"
                className="w-full h-auto rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-neutral-200/90 object-contain"
              />
            </motion.div>
          </div>

          {/* Narrative context paragraphs (Below Image) */}
          <div className="space-y-4 mb-14 max-w-4xl mx-auto text-base sm:text-lg text-neutral-700 leading-relaxed text-justify" style={{ textAlign: 'justify', textJustify: 'inter-word' }}>
            <p>
              Hành trình bốn thập kỷ Đổi mới (1986-2026) đã tạo nên những bước tiến ngoạn mục. Vào năm 2025, tốc độ tăng trưởng GDP đạt <strong>8,02%</strong>; đà tăng này tiếp tục được duy trì ở mức <strong>8,18%</strong> trong nửa đầu năm 2026, tạo nền tảng vững chắc để hướng tới các mục tiêu tăng trưởng hai con số. Quy mô giao thương quốc tế bứt phá mạnh mẽ khi tổng kim ngạch xuất nhập khẩu năm 2025 cán mốc hơn <strong>930 tỷ USD</strong>, mang lại giá trị xuất siêu <strong>20,03 tỷ USD</strong> và ghi dấu chuỗi 10 năm liên tiếp xuất siêu. Sáu tháng đầu năm 2026, kim ngạch xuất, nhập khẩu đạt <strong>549,69 tỷ USD</strong>, tăng 27% so với cùng kỳ.
            </p>
            <p>
              Những dữ liệu kinh tế ấn tượng này phản ánh bức tranh toàn cảnh về một nền kinh tế năng động và tích cực hội nhập. Việt Nam đã trở thành điểm đến ưu tiên của dòng vốn đầu tư quốc tế. Đến cuối năm 2025, cả nước có hơn <strong>45.400 dự án FDI</strong> còn hiệu lực với tổng vốn đăng ký xấp xỉ <strong>529,6 tỷ USD</strong>. Chỉ trong nửa đầu năm 2026, dòng vốn FDI đăng ký mới đã đạt <strong>34,65 tỷ USD</strong>, tăng 61%. Đáng chú ý, cơ cấu dòng vốn đầu tư ngày càng hướng tới chất lượng cao, tập trung vào công nghệ tiên tiến, đổi mới sáng tạo và tăng cường liên kết với các doanh nghiệp nội địa.
            </p>
          </div>

          {/* Interactive Pie Chart: Chuyển dịch cơ cấu kinh tế (1986 vs 2024) */}
          <div className="mb-14">
            <EconomicStructurePieChart />
          </div>

          {/* PHẦN BỔ SUNG 1: Thúc đẩy chuyển dịch đi đôi với nâng cao chất lượng */}
          <QualityShiftSection />

          {/* Infrastructure narrative text */}
          <div className="mt-10 p-6 sm:p-8 bg-[#EDEBDD]/60 rounded-3xl border border-[#810100]/15">
            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal">
              Song song với đà bứt phá kinh tế, bức tranh hạ tầng quốc gia cũng ghi nhận những bước chuyển mình căn bản. Đến cuối năm 2025, cả nước đã hoàn thiện và đưa vào vận hành <strong>3.345 km cao tốc</strong> cùng <strong>1.711 km đường bộ ven biển</strong>. Các dự án hạ tầng giao thông trọng điểm như hệ thống đường bộ, cầu lớn, cảng biển và sân bay không chỉ mở rộng năng lực vận tải mà còn tăng cường tính kết nối vùng, tối ưu hóa không gian phát triển và mở ra nhiều cơ hội kinh doanh cho cộng đồng doanh nghiệp và người dân.
            </p>
          </div>
        </div>

        {/* =================================================================
            3. PHOTO STORY 1: BỘ SƯU TẬP HẠ TẦNG CHIẾN LƯỢC (SLIDER TỰ ĐỘNG & KÉO TAY)
           ================================================================= */}
        <div className="mb-24 sm:mb-32">
          <InfrastructureSlider />
        </div>

        {/* =================================================================
            4. TÁI CẤU TRÚC 34 ĐƠN VỊ HÀNH CHÍNH & AN SINH XÃ HỘI (BẢN ĐỒ TƯƠNG TÁC)
           ================================================================= */}
        <div className="mb-24 sm:mb-32 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-[#810100] uppercase tracking-widest block mb-1">
              Đột phá thể chế & Hành chính
            </span>
            <h4
              className="font-anton text-[#1B1717] uppercase tracking-wide mt-2 leading-tight mx-auto text-center w-full"
              style={{
                fontSize: 'clamp(16px, 2.3vw, 34px)',
                whiteSpace: 'nowrap',
                letterSpacing: '0.03em'
              }}
            >
              Tái Cấu Trúc Bộ Máy Gọn Nhẹ: 34 Tỉnh, Thành Phố Vận Hành 2 Cấp
            </h4>
            <p
              className="text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto mt-3 text-center !text-center"
              style={{
                textAlign: 'center',
                textJustify: 'none',
                textWrap: 'balance',
                marginLeft: 'auto',
                marginRight: 'auto'
              }}
            >
              Khơi thông điểm nghẽn, tạo xung lực kiến tạo phát triển với tinh thần “địa phương quyết, địa phương làm, địa phương chịu trách nhiệm”.
            </p>
          </div>

          {/* 2-Column Scrollytelling Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative">

            {/* Left Column: Narrative Content & Welfare Cards */}
            <div className="lg:col-span-5 space-y-6 text-base text-neutral-700 leading-relaxed">

              {/* Card 1: Bước ngoặt thể chế mang tính lịch sử */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-6 sm:p-7 bg-white rounded-3xl border border-neutral-200 shadow-md hover:border-[#810100]/40 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-xl bg-[#810100]/10 text-[#810100]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h5 className="font-anton text-lg text-[#810100] uppercase">
                    Bước ngoặt thể chế mang tính lịch sử
                  </h5>
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Đặc biệt, chủ trương tái cấu trúc đơn vị hành chính cấp tỉnh gọn còn <strong>34 tỉnh, thành phố</strong> kết hợp vận hành mô hình chính quyền địa phương 2 cấp là một bước ngoặt thể chế mang tính lịch sử. Mục tiêu cốt lõi của cải cách này là phân cấp phân quyền triệt để, tối ưu bộ máy và tạo xung lực phát triển mới cho các vùng kinh tế.
                </p>
              </motion.div>

              {/* Card 2: Phương châm quản trị đất nước */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-6 sm:p-7 bg-white rounded-3xl border border-neutral-200 shadow-md hover:border-[#810100]/40 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-xl bg-[#810100]/10 text-[#810100]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h5 className="font-anton text-lg text-[#810100] uppercase">
                    “Địa phương quyết, địa phương làm”
                  </h5>
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Điều này phản ánh rõ nét phương châm đổi mới quản trị đất nước mà Đảng đã đề ra: <em>“địa phương quyết, địa phương làm, địa phương chịu trách nhiệm”</em>, gắn phân quyền với công tác kiểm tra, giám sát và cá thể hóa trách nhiệm rõ ràng.
                </p>
              </motion.div>

              {/* Card 3: Thước đo an sinh xã hội & Đời sống người dân */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-6 sm:p-7 bg-white rounded-3xl border border-neutral-200 shadow-md hover:border-[#810100]/40 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-xl bg-[#810100]/10 text-[#810100]">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <h5 className="font-anton text-lg text-[#810100] uppercase">
                    Đời sống người dân là thước đo sau cùng
                  </h5>
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                  Tuy nhiên, giá trị cốt lõi của mọi chính sách phát triển vẫn phải lấy đời sống người dân làm thước đo sau cùng. Mạng lưới an sinh xã hội ngày càng được củng cố vững chắc:
                </p>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF9F5] border border-neutral-200/80">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#810100]" />
                      <span className="text-xs font-semibold text-neutral-700">Tỷ lệ nghèo đa chiều</span>
                    </div>
                    <span className="font-anton text-base text-[#810100]">Giảm sâu còn 2,95%</span>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF9F5] border border-neutral-200/80">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#810100]" />
                      <span className="text-xs font-semibold text-neutral-700">Bảo hiểm y tế</span>
                    </div>
                    <span className="font-anton text-base text-[#810100]">Chạm mốc 95,2%</span>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF9F5] border border-neutral-200/80">
                    <div className="flex items-center gap-2">
                      <Home className="w-4 h-4 text-[#810100]" />
                      <span className="text-xs font-semibold text-neutral-700">Chiến dịch toàn quốc</span>
                    </div>
                    <span className="font-anton text-xs sm:text-sm text-[#810100] text-right">Xóa nhà tạm, nhà dột nát</span>
                  </div>

                  <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FAF9F5] border border-neutral-200/80">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-[#810100] shrink-0" />
                      <span className="text-xs font-semibold text-neutral-700 leading-snug">
                        Học phí công lập
                        <br />
                        <span className="whitespace-nowrap">(từ 2025-2026)</span>
                      </span>
                    </div>
                    <span className="font-anton text-xs sm:text-sm text-[#810100] text-right leading-snug">
                      Miễn phí cho mầm non
                      <br />
                      <span className="whitespace-nowrap">&amp; phổ thông</span>
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Card 4: Giá trị nhân văn sâu sắc */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-6 sm:p-7 bg-[#EDEBDD] rounded-3xl border border-[#810100]/20 shadow-md"
              >
                <div className="flex items-center gap-2 text-[#810100] mb-2 font-anton text-sm uppercase">
                  <GraduationCap className="w-4 h-4" />
                  Giá trị nhân văn mở rộng cơ hội học tập
                </div>
                <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed italic">
                  Chính sách miễn học phí cho trẻ em mầm non và học sinh phổ thông công lập áp dụng từ năm học 2025-2026 đã mang lại giá trị nhân văn sâu sắc, mở rộng cơ hội học tập cho thế hệ tương lai, khẳng định bản chất tốt đẹp của chế độ.
                </p>
              </motion.div>
            </div>

            {/* Right Column: Sticky Interactive Vietnam Map */}
            <div className="lg:col-span-7 lg:sticky lg:top-24">
              <VietnamMap />
            </div>

          </div>
        </div>

        {/* =================================================================
            5. PHOTO STORY 2: ĐỜI SỐNG NHÂN DÂN & AN SINH XÃ HỘI (SLIDER TỰ ĐỘNG & KÉO TAY)
           ================================================================= */}
        <div className="mb-24 sm:mb-32">
          <PeopleLifeSlider />
        </div>

        {/* =================================================================
            6. KHOA HỌC CÔNG NGHỆ, ĐỔI MỚI SÁNG TẠO & VỊ THẾ QUỐC TẾ
           ================================================================= */}
        <div className="mb-24 sm:mb-32 max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-[#810100] uppercase tracking-widest block mb-3.5 sm:mb-4">
              Động lực kỷ nguyên mới
            </span>
            <h4 className="font-anton text-3xl sm:text-4xl md:text-5xl text-[#1B1717] uppercase tracking-wide mt-3 leading-tight">
              Đột Phá Khoa Học Công Nghệ & Nâng Tầm Vị Thế Quốc Gia
            </h4>
          </div>

          {/* Narrative Paragraph on Science & Technology */}
          <div className="p-6 sm:p-8 bg-white rounded-3xl border border-neutral-200 shadow-md mb-8">
            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal">
              Những cột mốc trên cho thấy quả ngọt tăng trưởng đang trực tiếp cải thiện chất lượng sống của người dân, tạo đà để đất nước bước vào kỷ nguyên phát triển lấy khoa học công nghệ, đổi mới sáng tạo và chuyển đổi số làm động lực trung tâm. <strong>Nghị quyết 57-NQ/TW của Bộ Chính trị</strong> đã xác định đây là khâu đột phá chiến lược hàng đầu. Việt Nam đang từng bước làm chủ hệ sinh thái công nghệ mới, tập trung vào các lĩnh vực then chốt như trí tuệ nhân tạo, công nghệ bán dẫn, dữ liệu lớn và công nghệ sinh học. Việc Chỉ số đổi mới sáng tạo toàn cầu năm 2025 của Việt Nam tăng vọt lên vị trí <strong>44/139 nền kinh tế</strong> là bằng chứng cho thấy năng lực cạnh tranh quốc gia đang chuyển dịch mạnh mẽ từ tài nguyên thô sang tri thức và năng lực sáng tạo của con người.
            </p>
          </div>

          {/* Box 1: Resolution 57 Highlight - Làm chủ AI & Bán dẫn (Full-width row) */}
          <motion.div
            whileHover={{ y: -3 }}
            className="w-full bg-[#1B1717] text-[#EDEBDD] rounded-3xl p-8 sm:p-10 md:p-12 shadow-xl relative overflow-hidden mb-8 border border-white/10"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-white text-xs font-semibold uppercase tracking-wider mb-5">
                <Cpu className="w-3.5 h-3.5 text-red-400" />
                Nghị quyết 57-NQ/TW của Bộ Chính trị
              </div>

              <h5 className="font-anton text-2xl sm:text-3xl md:text-4xl text-white uppercase mb-4 leading-snug">
                Làm chủ AI, Công nghệ Bán dẫn và Kinh tế Tri thức
              </h5>

              <p className="text-sm sm:text-base md:text-lg text-neutral-300 leading-relaxed font-normal mb-8 max-w-4xl">
                Tập trung mũi nhọn vào trí tuệ nhân tạo, công nghệ bán dẫn, dữ liệu lớn và công nghệ sinh học. Đẩy mạnh liên kết giữa các viện trường, doanh nghiệp nội địa với dòng vốn đầu tư quốc tế chất lượng cao, hình thành hệ sinh thái đổi mới sáng tạo quốc gia có năng lực cạnh tranh toàn cầu.
              </p>

              {/* 3 Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">

                <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-xs text-neutral-400 block mb-1">Chỉ số Đổi mới sáng tạo (GII) 2025</span>
                  <span className="font-anton text-2xl sm:text-3xl text-red-400 block">Vị trí 44 / 139</span>
                  <span className="text-[11px] text-neutral-400 mt-1 block">Tăng vọt trên bảng xếp hạng toàn cầu</span>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-xs text-neutral-400 block mb-1">Động lực trung tâm</span>
                  <span className="font-anton text-xl sm:text-2xl text-amber-300 block">Khoa học & Đổi mới</span>
                  <span className="text-[11px] text-neutral-400 mt-1 block">Chuyển dịch sang kinh tế tri thức</span>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-xs text-neutral-400 block mb-1">Đột phá chiến lược</span>
                  <span className="font-anton text-xl sm:text-2xl text-emerald-400 block">Bán dẫn, AI & Dữ liệu</span>
                  <span className="text-[11px] text-neutral-400 mt-1 block">Khâu đột phá Nghị quyết 57-NQ/TW</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Box 2: Vị thế Ngoại giao & Tăng trưởng 96 lần (Full-width row: Ngoại giao ở trên, Kinh tế ở dưới ngay trên chart) */}
          <motion.div
            whileHover={{ y: -3 }}
            className="w-full bg-[#EDEBDD] rounded-3xl p-8 sm:p-10 md:p-12 border-2 border-[#810100]/25 shadow-xl mb-8 relative overflow-hidden"
          >
            {/* PHẦN 1: NGOẠI GIAO (Đưa lên trên) */}
            <div className="pb-8">

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#810100] text-[#EDEBDD] text-xs font-anton tracking-wider uppercase mb-4">
                <Globe2 className="w-3.5 h-3.5" />
                Vị thế Ngoại giao & Hội nhập Toàn cầu
              </div>

              <h5 className="font-anton text-2xl sm:text-3xl text-[#1B1717] uppercase mb-4 leading-snug">
                Mở Rộng Hợp Tác Đa Phương & Nâng Tầm Uy Tín Quốc Tế
              </h5>

              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed mb-6 font-normal">
                Về vị thế ngoại giao, Việt Nam đã thiết lập quan hệ chính thức với <strong>193 quốc gia thành viên Liên hợp quốc</strong>, tham gia <strong>hơn 70 tổ chức và diễn đàn quốc tế</strong>, đồng thời đóng góp ngày càng chủ động và có trách nhiệm vào các thể chế đa phương khu vực và toàn cầu.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-white/70 border border-[#810100]/15 flex items-center justify-between shadow-sm">
                  <div>
                    <span className="text-xs font-semibold text-neutral-600 block mb-0.5">Quan hệ ngoại giao chính thức</span>
                    <span className="font-anton text-xl sm:text-2xl text-[#810100]">193 quốc gia LHQ</span>
                  </div>
                  <Globe2 className="w-8 h-8 text-[#810100]/30 shrink-0 ml-3" />
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-white/70 border border-[#810100]/15 flex items-center justify-between shadow-sm">
                  <div>
                    <span className="text-xs font-semibold text-neutral-600 block mb-0.5">Tổ chức & diễn đàn quốc tế</span>
                    <span className="font-anton text-xl sm:text-2xl text-[#810100]">Hơn 70 tổ chức</span>
                  </div>
                  <TrendingUp className="w-8 h-8 text-[#810100]/30 shrink-0 ml-3" />
                </div>
              </div>
            </div>

            {/* PHẦN 2: KINH TẾ (Đưa xuống dưới, nằm ngay phía trên World Bank Chart) */}
            <div className="pt-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#810100]/10 text-[#810100] border border-[#810100]/25 text-xs font-anton tracking-wider uppercase mb-4">
                <TrendingUp className="w-3.5 h-3.5" />
                Quy mô nền kinh tế qua 4 thập kỷ
              </div>

              <h5 className="font-anton text-2xl sm:text-3xl md:text-4xl text-[#810100] uppercase mb-4 leading-snug">
                Quy Mô Nền Kinh Tế Bứt Phá Toàn Diện
              </h5>

              <p className="text-sm sm:text-base md:text-lg text-neutral-800 leading-relaxed font-normal mb-4">
                Từ một nền kinh tế còn gặp nhiều khó khăn thời điểm bắt đầu Đổi mới năm 1986, Việt Nam đã bứt phá mạnh mẽ, chính thức đứng trong tốp 40 nền kinh tế lớn nhất thế giới và top 20 quốc gia hàng đầu về quy mô thương mại và thu hút đầu tư quốc tế.
              </p>

              <p className="text-xs sm:text-sm text-neutral-600 italic">
                Dữ liệu định lượng lịch sử chi tiết từ Ngân hàng Thế giới (World Bank) từ năm 1986 đến nay được thể hiện trực quan ngay trong biểu đồ dưới đây:
              </p>
            </div>
          </motion.div>

          {/* =================================================================
              WORLD BANK GDP GROWTH CHART (1986 - NAY: MINH CHỨNG TĂNG TRƯỞNG 96 LẦN)
             ================================================================= */}
          <div className="mb-14">
            <WorldBankGDPChart />
          </div>
        </div>

        {/* =================================================================
            7. PHOTO STORY 3: SỰ KIỆN THƯƠNG MẠI & NGOẠI GIAO (SLIDER TỰ ĐỘNG & KÉO TAY)
           ================================================================= */}
        <div className="mb-24 sm:mb-32">
          <TradeDiplomacySlider />
        </div>

        {/* =================================================================
            8. TỔNG KẾT & TRÍCH DẪN TỔNG BÍ THƯ, CHỦ TỊCH NƯỚC TÔ LÂM
           ================================================================= */}
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#EDEBDD] rounded-3xl p-8 sm:p-12 md:p-14 border-2 border-[#810100]/25 shadow-2xl relative overflow-hidden">

            {/* Background seal effect */}
            <div className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-[#810100]/5 pointer-events-none" />

            <div className="max-w-4xl mx-auto space-y-8">

              {/* Concluding Narrative Paragraph */}
              <p className="text-base sm:text-lg md:text-xl text-neutral-800 leading-relaxed font-normal">
                Lịch sử đã chứng minh, dưới sự lãnh đạo đúng đắn của Đảng, khi khơi dậy được tinh thần tự lực, tự cường, niềm tự hào dân tộc và kết hợp sức mạnh nội sinh với xu thế thời đại, Việt Nam hoàn toàn có thể chinh phục mọi kỳ tích mới. Hiện nay, khi lòng dân hòa quyện cùng ý Đảng trong mục tiêu kiến tạo một Việt Nam phồn vinh, đúng như Tổng Bí thư, Chủ tịch nước Tô Lâm khẳng định:
              </p>

              {/* Grand Quote Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="bg-[#810100] text-[#EDEBDD] rounded-3xl p-8 sm:p-10 md:p-12 shadow-2xl relative border border-red-500/20 overflow-hidden"
              >
                <Quote className="w-12 h-12 text-[#EDEBDD]/25 mb-4 -scale-x-100" />

                <blockquote
                  className="font-sans text-xl sm:text-2xl md:text-[28px] lg:text-[32px] font-bold leading-snug sm:leading-relaxed tracking-normal mb-8 text-[#FAF9F5] text-justify"
                  style={{ textAlign: 'justify', textJustify: 'inter-word' }}
                >
                  “Đây là thời điểm “hội tụ” tổng hòa các lợi thế, sức mạnh để đưa đất nước bước vào kỷ nguyên mới, kỷ nguyên vươn mình <span className="inline-block">của dân tộc.”</span>
                </blockquote>

                <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">

                  <div>
                    <p className="font-anton text-xl sm:text-2xl text-[#FAF9F5] tracking-wider uppercase">
                      Tổng Bí thư, Chủ tịch nước Tô Lâm
                    </p>
                    <p className="text-xs sm:text-sm text-[#EDEBDD]/80 font-medium">
                      Thông điệp bước vào Kỷ nguyên mới - Kỷ nguyên vươn mình của dân tộc
                    </p>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </div>

      </div>

      {/* =================================================================
          PHẦN BỔ SUNG 2 (CUỐI CHƯƠNG II): BÌNH MINH KỶ NGUYÊN VƯƠN MÌNH (2026)
         ================================================================= */}
      <NewEraDawnSection />

      {/* Lightbox Modal for Infographic Fullscreen View */}
      <AnimatePresence>
        {showInfographicModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setShowInfographicModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative max-w-4xl max-h-[92vh] bg-white rounded-3xl p-3 sm:p-5 shadow-2xl overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowInfographicModal(false)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-red-700 text-white flex items-center justify-center transition-colors shadow-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src="/image/infographic-bon-thap-nien-doi-moi.png"
                alt="Infographic Bốn thập niên Đổi mới (1986-2026)"
                className="w-full h-auto rounded-2xl object-contain mx-auto"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
