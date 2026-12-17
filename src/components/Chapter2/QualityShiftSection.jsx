import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Factory, Sprout, BriefcaseBusiness, Camera } from 'lucide-react';

// =========================================================================
// PHẦN BỔ SUNG 1: THÚC ĐẨY CHUYỂN DỊCH ĐI ĐÔI VỚI NÂNG CAO CHẤT LƯỢNG
// Giữ nguyên văn 100% nội dung, số liệu, link ảnh & chú thích
// =========================================================================
const QUALITY_SHIFT_ITEMS = [
  {
    id: 1,
    number: '01',
    icon: Factory,
    heading: '1. Nâng cao chất lượng và năng lực cạnh tranh của công nghiệp',
    headingLines: ['1. Nâng cao chất lượng và', 'năng lực cạnh tranh của công nghiệp'],
    paragraphs: [
      'Trong bốn thập niên Đổi mới, công nghiệp Việt Nam đã chuyển mình từ nền sản xuất quy mô nhỏ, công nghệ còn hạn chế sang một ngành kinh tế có năng lực sản xuất và hội nhập ngày càng lớn.',
      'Đến tháng 10/2026, chỉ số sản xuất công nghiệp (IIP) tăng 12,4% so với cùng kỳ năm trước; riêng ngành chế biến, chế tạo tăng 13%. Đáng chú ý, nhóm hàng công nghiệp chế biến chiếm tới 90,7% tổng kim ngạch xuất khẩu hàng hóa trong 10 tháng, tương đương 452,74 tỷ USD. Những con số này cho thấy công nghiệp chế biến, chế tạo đang trở thành động lực quan trọng trong hoạt động sản xuất và xuất khẩu của đất nước.',
      'Bên cạnh đó, việc thu hút đầu tư nước ngoài, mở rộng ứng dụng công nghệ tự động hóa, chuyển đổi số và cải tiến quy trình sản xuất đang tạo điều kiện để doanh nghiệp nâng cao năng suất, chất lượng sản phẩm và khả năng cạnh tranh.'
    ],
    image:
      'https://i.ex-cdn.com/nhadautu.vn/files/content/2024/10/16/san-xuat-linh-kien-0838.jpg',
    fallbackImage: '/images/infrastructure/infra-3.jpg',
    caption:
      'Trình độ của người lao động đang ngày càng nâng cao, tạo điều kiện để doanh nghiệp nâng cao năng suất, chất lượng sản phẩm và khả năng cạnh tranh.'
  },
  {
    id: 2,
    number: '02',
    icon: Sprout,
    heading: '2. Nâng cao chất lượng và giá trị gia tăng của nông nghiệp',
    headingLines: ['2. Nâng cao chất lượng và', 'giá trị gia tăng của nông nghiệp'],
    paragraphs: [
      'Từ nền nông nghiệp chủ yếu dựa vào lao động thủ công và kinh nghiệm truyền thống, Việt Nam đang từng bước chuyển sang mô hình sản xuất hiện đại, ứng dụng khoa học công nghệ và hướng tới phát triển bền vững. Ngành nông nghiệp ngày càng chú trọng chất lượng nông sản, an toàn thực phẩm, khả năng truy xuất nguồn gốc và đáp ứng các tiêu chuẩn khắt khe của thị trường quốc tế. Các tiến bộ về giống cây trồng, vật nuôi, kỹ thuật canh tác, công nghệ bảo quản và chế biến đã góp phần nâng cao năng suất, giảm tổn thất sau thu hoạch và cải thiện giá trị sản phẩm.',
      'Kết quả xuất khẩu cho thấy vị thế ngày càng rõ nét của nông nghiệp Việt Nam. Trong 10 tháng năm 2026, kim ngạch xuất khẩu nông, lâm, thủy sản ước đạt 63,02 tỷ USD, tăng 8% so với cùng kỳ năm trước. Trong đó, xuất khẩu rau quả đạt 8,32 tỷ USD, tăng 17,8%; thủy sản đạt 10,44 tỷ USD, tăng 11,7%. Đây là minh chứng cho khả năng mở rộng thị trường và sức cạnh tranh của nhiều mặt hàng nông sản Việt Nam.',
      'Đặc biệt, tư duy sản xuất nông nghiệp đang dần chuyển từ phát triển theo chiều rộng sang chú trọng giá trị và hiệu quả kinh tế. Việc xây dựng vùng nguyên liệu tập trung, phát triển nông nghiệp công nghệ cao, thúc đẩy chế biến sâu và liên kết giữa nông dân, hợp tác xã với doanh nghiệp đang mở ra hướng đi mới cho toàn ngành.'
    ],
    image:
      'https://cdn.nhandan.vn/images/22f099ca8bc7ae81aa2a8d3416a84bf88164db7334089fd96cd92fb40ba5a5c4fbad71e59f851ca73d87fd5f5061bad85428f3e09b047b55dba83cb76a75c9354f0c17d7707623d22d2101d8fb7bb5770dbe2578d87aeca27c83e92d4ee19ded/z6769333700523-2bbef33d8c644dc1d0bbd453554d80dd.jpg.webp',
    fallbackImage: '/images/people-life/life-4.jpg',
    caption:
      'Hệ thống tưới nhỏ giọt và kiểm soát dinh dưỡng được sử dụng trong canh tác dưa lưới tại trang trại Delco, tỉnh Bắc Ninh.'
  },
  {
    id: 3,
    number: '03',
    icon: BriefcaseBusiness,
    heading: '3. Nâng cao chất lượng và đa dạng hóa ngành dịch vụ',
    paragraphs: [
      'Khu vực dịch vụ đã có những chuyển biến mạnh mẽ, trở thành một trong những trụ cột quan trọng của nền kinh tế Việt Nam. Từ các hoạt động thương mại, vận tải và du lịch truyền thống, dịch vụ ngày nay phát triển đa dạng hơn với sự mở rộng của tài chính, ngân hàng, viễn thông, logistics, thương mại điện tử, công nghệ thông tin và các dịch vụ chuyên môn. Sự phát triển này phản ánh cho thấy chất lượng đời sống và nhu cầu tiêu dùng của người dân ngày càng được nâng cao.',
      'Trong 9 tháng năm 2026, khu vực dịch vụ tăng trưởng 8,69% và đóng góp 45,03% vào mức tăng tổng giá trị tăng thêm của toàn nền kinh tế. Đến hết tháng 10/2026, tổng mức bán lẻ hàng hóa và doanh thu dịch vụ tiêu dùng đạt khoảng 6.618,9 nghìn tỷ đồng, tăng 13,5% so với cùng kỳ năm trước. Đặc biệt, Việt Nam đón khoảng 19,5 triệu lượt khách quốc tế trong 10 tháng, tăng 13,8%; hoạt động vận tải hành khách và hàng hóa cũng duy trì mức tăng trưởng tích cực.',
      'Đáng chú ý, chuyển đổi số đang tạo ra những thay đổi sâu sắc trong cách thức cung cấp và tiếp cận dịch vụ. Thanh toán không dùng tiền mặt, mua sắm trực tuyến, dịch vụ công trực tuyến và các nền tảng số giúp tiết kiệm thời gian, mở rộng khả năng tiếp cận và nâng cao hiệu quả hoạt động. Trong lĩnh vực du lịch, việc đa dạng hóa sản phẩm, khai thác giá trị văn hóa, di sản và cảnh quan thiên nhiên cũng góp phần nâng cao sức hấp dẫn của Việt Nam.'
    ],
    image:
      'https://mediaen.vietnamplus.vn/images/lTBL8kV_9guisg7bR8foy64LtCIBMHqZ41EAmFCNkGUfP4i43naC-FXrBBGA-2UL/vnanet-qua.jpg.avif',
    fallbackImage: '/images/infrastructure/infra-11.jpg',
    caption:
      'Hành khách trên 2 đường bay quốc tế mới Đà Nẵng - Manila và Đà Nẵng - Bali nhận quà khi đến Đà Nẵng.'
  }
];

function EditorialPhotoCard({ image, fallbackImage, caption, alt }) {
  const [src, setSrc] = useState(image);

  return (
    <figure className="group bg-white rounded-2xl sm:rounded-3xl p-2.5 sm:p-3 border border-[#810100]/15 shadow-[0_20px_50px_-15px_rgba(27,23,23,0.16)] overflow-hidden">
      <div className="relative w-full aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-neutral-900">
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => {
            if (src !== fallbackImage) {
              setSrc(fallbackImage);
            } else if (src !== '/image/infrastructure.jpg') {
              setSrc('/image/infrastructure.jpg');
            }
          }}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
      </div>

      <figcaption className="mt-2.5 px-1.5 pb-1 flex items-start gap-2 text-[11.5px] sm:text-[12.5px] text-neutral-600 italic leading-snug">
        <Camera className="w-3.5 h-3.5 text-[#810100]/70 shrink-0 mt-0.5" />
        <span className="text-left">{caption}</span>
      </figcaption>
    </figure>
  );
}

export default function QualityShiftSection() {
  return (
    <div className="my-16 sm:my-24">
      {/* Tiêu đề phần phụ */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.25 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-center max-w-4xl mx-auto mb-12 sm:mb-16"
      >
        <div className="flex items-center justify-center gap-3 mb-3">
          <span className="h-px w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#810100]/45" />
          <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#810100]/80">
            Chuyển dịch cơ cấu kinh tế
          </span>
          <span className="h-px w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#810100]/45" />
        </div>

        <h4 className="font-anton text-2xl sm:text-3xl md:text-4xl lg:text-[42px] text-[#810100] uppercase tracking-wide leading-tight">
          Thúc đẩy chuyển dịch đi đôi với nâng cao chất lượng
        </h4>

        <div className="w-16 h-[2px] bg-[#810100]/45 mx-auto mt-4" />
      </motion.div>

      {/* 3 Mục (Text Trái - Ảnh Phải, trượt từ 2 bên vào giữa khi scroll) */}
      <div className="space-y-14 sm:space-y-20 overflow-x-clip">
        {QUALITY_SHIFT_ITEMS.map((item) => {
          const IconComponent = item.icon;

          return (
            <article
              key={item.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-[#EDEBDD]/45 rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#810100]/15 shadow-sm"
            >
              {/* Left Column: Text slides in from left */}
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="lg:col-span-7 space-y-4"
              >
                <div className="flex items-start gap-3.5 mb-2">
                  <div className="w-10 h-10 rounded-2xl bg-[#810100] text-[#EDEBDD] flex items-center justify-center shrink-0 shadow-md mt-0.5">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-anton tracking-[0.2em] text-[#810100]/75 uppercase block mb-0.5">
                      Trụ cột {item.number}
                    </span>
                    <h5 className="font-anton text-xl sm:text-2xl text-[#630000] leading-snug tracking-wide">
                      {item.headingLines ? (
                        <>
                          {item.headingLines[0]}
                          <br className="hidden sm:block" /> {item.headingLines[1]}
                        </>
                      ) : (
                        item.heading
                      )}
                    </h5>
                  </div>
                </div>

                <div className="w-12 h-[2px] bg-[#810100]/45 rounded-full" />

                <div className="space-y-3.5 text-sm sm:text-base text-neutral-800 leading-[1.8] font-normal text-justify">
                  {item.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx} className="text-justify">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </motion.div>

              {/* Right Column: Image + Caption slides in from right */}
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="lg:col-span-5"
              >
                <EditorialPhotoCard
                  image={item.image}
                  fallbackImage={item.fallbackImage}
                  caption={item.caption}
                  alt={item.heading}
                />
              </motion.div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

