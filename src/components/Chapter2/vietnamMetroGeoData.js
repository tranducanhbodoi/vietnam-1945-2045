// =========================================================================
// DỮ LIỆU TỌA ĐỘ GPS THỰC TẾ [KINH ĐỘ, VĨ ĐỘ] MẠNG LƯỚI METRO TOÀN VIỆT NAM
// Hiển thị trực tiếp trên bản đồ đường phố & tòa nhà 3D thực tế (MapLibre GL)
// =========================================================================

export const LINE_STATUS_META = {
  operating: {
    id: 'operating',
    label: 'Đang khai thác',
    color: '#10B981',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
  },
  construction: {
    id: 'construction',
    label: 'Đang xây dựng',
    color: '#F59E0B',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-400/40'
  },
  planned: {
    id: 'planned',
    label: 'Quy hoạch',
    color: '#38BDF8',
    badgeClass: 'bg-sky-500/20 text-sky-300 border-sky-400/40'
  }
};

export const REGION_PRESETS = {
  all: {
    id: 'all',
    label: 'Toàn quốc',
    center: [106.4, 15.85],
    zoom: 5.65,
    pitch: 32,
    bearing: 0
  },
  bac: {
    id: 'bac',
    label: 'Miền Bắc',
    center: [106.25, 20.95],
    zoom: 8.9,
    pitch: 46,
    bearing: -10
  },
  trung: {
    id: 'trung',
    label: 'Miền Trung',
    center: [108.15, 15.65],
    zoom: 7.6,
    pitch: 46,
    bearing: -8
  },
  nam: {
    id: 'nam',
    label: 'Miền Nam',
    center: [106.35, 10.55],
    zoom: 8.5,
    pitch: 46,
    bearing: -10
  }
};

export const NATIONAL_METRO_SUMMARY = {
  operatingLines: 3,
  constructionLines: 9,
  plannedLines: '100+',
  citiesCount: 12
};

// =========================================================================
// 12 CỤM METRO / LRT / MONORAIL TOÀN QUỐC VỚI TỌA ĐỘ ĐƯỜNG PHỐ THỰC TẾ
// =========================================================================
export const METRO_CITIES = [
  // ========================== MIỀN BẮC (4 CỤM) ==========================
  {
    id: 'ha-noi',
    regionId: 'bac',
    name: 'TP. Hà Nội',
    shortName: 'Hà Nội',
    region: 'Miền Bắc • Thủ đô & Vùng ĐBSH',
    center: [105.815, 21.022],
    zoom: 12.1,
    pitch: 52,
    bearing: -16,
    accentColor: '#E11D48',
    totalKm: '~1.000 km',
    summary:
      'Mạng lưới đường sắt đô thị xương sống của Thủ đô gồm 18 tuyến theo quy hoạch, kết nối trung tâm Ba Đình – Hoàn Kiếm – Đống Đa với Hà Đông, Cầu Giấy, Đông Anh, Hòa Lạc và sân bay Nội Bài.',
    lines: [
      {
        id: 'hn-2a',
        code: 'Tuyến 2A',
        name: 'Cát Linh – Hà Đông',
        status: 'operating',
        color: '#10B981',
        lengthKm: '13,1 km',
        stationsCount: 12,
        corridor: 'Cát Linh → Hào Nam → Hoàng Cầu → Thái Hà → Đường Láng → Nguyễn Trãi → Quang Trung (Hà Đông)',
        note: 'Tuyến metro đầu tiên của cả nước đi vào khai thác thương mại, chạy trên cao toàn tuyến qua 4 quận nội đô.',
        stations: [
          { name: 'Ga Cát Linh', coord: [105.8266, 21.0285] },
          { name: 'Ga La Thành', coord: [105.8226, 21.0209] },
          { name: 'Ga Thái Hà', coord: [105.8206, 21.0138] },
          { name: 'Ga Láng', coord: [105.8152, 21.0068] },
          { name: 'Ga Thượng Đình', coord: [105.8104, 20.9982] },
          { name: 'Ga Vành đai 3', coord: [105.8034, 20.9927] },
          { name: 'Ga Phùng Khoang', coord: [105.7924, 20.9854] },
          { name: 'Ga Văn Quán', coord: [105.7847, 20.9788] },
          { name: 'Ga Hà Đông', coord: [105.7766, 20.9718] },
          { name: 'Ga La Khê', coord: [105.7647, 20.9645] },
          { name: 'Ga Văn Khê', coord: [105.7544, 20.9585] },
          { name: 'Ga Yên Nghĩa', coord: [105.7478, 20.9519] }
        ]
      },
      {
        id: 'hn-3',
        code: 'Tuyến 3',
        name: 'Nhổn – Ga Hà Nội',
        status: 'operating',
        color: '#059669',
        lengthKm: '12,5 km',
        stationsCount: 12,
        corridor: 'QL32 (Nhổn) → Hồ Tùng Mậu → Xuân Thủy → Cầu Giấy → Kim Mã → Cát Linh → Trần Hưng Đạo (Ga Hà Nội)',
        note: 'Đã vận hành đoạn trên cao Nhổn – Cầu Giấy (8 ga), đang hoàn thiện đoạn đi ngầm qua Kim Mã – Văn Miếu tới Ga Hà Nội.',
        stations: [
          { name: 'Ga Nhổn', coord: [105.7335, 21.0537] },
          { name: 'Ga Minh Khai', coord: [105.7445, 21.0496] },
          { name: 'Ga Phú Diễn', coord: [105.7568, 21.0457] },
          { name: 'Ga Cầu Diễn', coord: [105.7655, 21.0428] },
          { name: 'Ga Lê Đức Thọ', coord: [105.7745, 21.0389] },
          { name: 'Ga ĐH Quốc Gia', coord: [105.7825, 21.0365] },
          { name: 'Ga Chùa Hà', coord: [105.7933, 21.0357] },
          { name: 'Ga Cầu Giấy', coord: [105.8035, 21.0297] },
          { name: 'Ga Kim Mã (Ngầm)', coord: [105.8172, 21.0309] },
          { name: 'Ga Cát Linh (Ngầm)', coord: [105.8266, 21.0285] },
          { name: 'Ga Văn Miếu (Ngầm)', coord: [105.8358, 21.0272] },
          { name: 'Ga Hà Nội (Ngầm)', coord: [105.8412, 21.0245] }
        ]
      },
      {
        id: 'hn-2',
        code: 'Tuyến 2',
        name: 'Nam Thăng Long – Trần Hưng Đạo',
        status: 'construction',
        color: '#F59E0B',
        lengthKm: '11,5 km',
        stationsCount: 10,
        corridor: 'KĐT Ciputra → Nguyễn Văn Huyên → Hoàng Quốc Việt → Hoàng Hoa Thám → Hồ Gươm → Trần Hưng Đạo',
        note: 'Trục kết nối Tây Hồ Tây với trung tâm Hoàn Kiếm và định hướng kéo dài qua cầu Nhật Tân lên sân bay Nội Bài.',
        stations: [
          { name: 'Ga Nam Thăng Long', coord: [105.7945, 21.0785] },
          { name: 'Ga Ngoại Giao Đoàn', coord: [105.7972, 21.0635] },
          { name: 'Ga Tây Hồ Tây', coord: [105.7998, 21.0492] },
          { name: 'Ga Bưởi', coord: [105.8068, 21.0418] },
          { name: 'Ga Quần Ngựa', coord: [105.8152, 21.0372] },
          { name: 'Ga Bách Thảo', coord: [105.8302, 21.0401] },
          { name: 'Ga Hồ Tây', coord: [105.8415, 21.0422] },
          { name: 'Ga Hàng Đậu', coord: [105.8495, 21.0385] },
          { name: 'Ga Hồ Hoàn Kiếm', coord: [105.8535, 21.0285] },
          { name: 'Ga Trần Hưng Đạo', coord: [105.8518, 21.0195] }
        ]
      },
      {
        id: 'hn-1',
        code: 'Tuyến 1',
        name: 'Ngọc Hồi – Ga Hà Nội – Yên Viên',
        status: 'construction',
        color: '#EA580C',
        lengthKm: '26,0 km',
        stationsCount: 16,
        corridor: 'Ngọc Hồi → Giải Phóng → Giáp Bát → Ga Hà Nội → Cầu Long Biên → Gia Lâm → Yên Viên',
        note: 'Kết nối trực tiếp tổ hợp đầu mối Ga Ngọc Hồi (Đường sắt tốc độ cao Bắc – Nam) xuyên trung tâm qua sông Hồng.',
        stations: [
          { name: 'Ga Ngọc Hồi', coord: [105.8458, 20.9235] },
          { name: 'Ga Văn Điển', coord: [105.8442, 20.9495] },
          { name: 'Ga Giáp Bát', coord: [105.8412, 20.9805] },
          { name: 'Ga Bạch Mai', coord: [105.8418, 21.0038] },
          { name: 'Ga Hà Nội', coord: [105.8412, 21.0245] },
          { name: 'Ga Long Biên', coord: [105.8508, 21.0408] },
          { name: 'Ga Gia Lâm', coord: [105.8768, 21.0505] },
          { name: 'Ga Yên Viên', coord: [105.9145, 21.0842] }
        ]
      },
      {
        id: 'hn-5',
        code: 'Tuyến 5',
        name: 'Văn Cao – Ngọc Khánh – Láng – Hòa Lạc',
        status: 'planned',
        color: '#0284C7',
        lengthKm: '38,4 km',
        stationsCount: 21,
        corridor: 'Văn Cao → Liễu Giai → Nguyễn Chí Thanh → Trần Duy Hưng → Đại lộ Thăng Long → Khu CNC Hòa Lạc',
        note: 'Trục hướng tâm tốc độ cao kết nối lõi Ba Đình với siêu đô thị khoa học công nghệ Hòa Lạc.',
        stations: [
          { name: 'Ga Quần Ngựa (Văn Cao)', coord: [105.8152, 21.0372] },
          { name: 'Ga Kim Mã – Liễu Giai', coord: [105.8138, 21.0298] },
          { name: 'Ga Nguyễn Chí Thanh', coord: [105.8058, 21.0205] },
          { name: 'Ga Vành đai 3 (BigC)', coord: [105.7922, 21.0068] },
          { name: 'Ga Mễ Trì', coord: [105.7745, 21.0055] },
          { name: 'Ga An Khánh', coord: [105.7295, 21.0028] },
          { name: 'Ga Quốc Oai', coord: [105.6415, 20.9965] },
          { name: 'Ga Khu CNC Hòa Lạc', coord: [105.5365, 21.0095] }
        ]
      },
      {
        id: 'hn-4',
        code: 'Tuyến 4',
        name: 'Vành đai Đông Anh – Mê Linh – Sài Đồng',
        status: 'planned',
        color: '#7C3AED',
        lengthKm: '54,0 km',
        stationsCount: 41,
        corridor: 'Mê Linh → Đông Anh → Sài Đồng → Vĩnh Tuy → Vành đai 2,5 → Cổ Nhuế → Liên Hà',
        note: 'Tuyến vành đai vòng cung liên kết các khu đô thị mới hai bên sông Hồng.',
        stations: [
          { name: 'Ga Đông Anh', coord: [105.8475, 21.1375] },
          { name: 'Ga Cổ Loa', coord: [105.8752, 21.1125] },
          { name: 'Ga Sài Đồng', coord: [105.9102, 21.0338] },
          { name: 'Ga Vĩnh Tuy', coord: [105.8768, 20.9998] },
          { name: 'Ga Tân Mai', coord: [105.8458, 20.9852] },
          { name: 'Ga Thanh Xuân', coord: [105.8034, 20.9927] },
          { name: 'Ga Cổ Nhuế', coord: [105.7785, 21.0642] }
        ]
      }
    ]
  },
  {
    id: 'bac-ninh-hung-yen',
    regionId: 'bac',
    name: 'Vùng Thủ đô: Bắc Ninh – Hưng Yên',
    shortName: 'Bắc Ninh – HY',
    region: 'Miền Bắc • Metro liên tỉnh Vùng Thủ đô',
    center: [106.03, 21.05],
    zoom: 10.6,
    pitch: 48,
    bearing: -10,
    accentColor: '#FB7185',
    totalKm: '~95 km',
    summary:
      'Mạng lưới đường sắt đô thị kéo dài từ Hà Nội nối trực tiếp trung tâm công nghiệp công nghệ cao Bắc Ninh và chuỗi đại đô thị phía Đông Hưng Yên.',
    lines: [
      {
        id: 'bn-1',
        code: 'Metro HN – BN',
        name: 'Gia Lâm – Từ Sơn – TP. Bắc Ninh',
        status: 'planned',
        color: '#0284C7',
        lengthKm: '31,0 km',
        stationsCount: 15,
        corridor: 'Gia Lâm → Yên Viên → Từ Sơn → KCN Tiên Sơn → TP. Bắc Ninh',
        note: 'Giảm tải cho QL1A và cao tốc Hà Nội – Bắc Giang, kết nối lực lượng lao động công nghệ cao.',
        stations: [
          { name: 'Ga Yên Viên', coord: [105.9145, 21.0842] },
          { name: 'Ga Từ Sơn', coord: [105.9612, 21.1185] },
          { name: 'Ga Tiên Sơn', coord: [106.0055, 21.1422] },
          { name: 'Ga TP. Bắc Ninh', coord: [106.0715, 21.1815] }
        ]
      },
      {
        id: 'hy-1',
        code: 'Metro HN – HY',
        name: 'Hoàng Mai – Văn Giang – Phố Nối',
        status: 'planned',
        color: '#7C3AED',
        lengthKm: '34,0 km',
        stationsCount: 14,
        corridor: 'Vĩnh Tuy → Gia Lâm → KĐT Ecopark / Văn Giang → Mỹ Hào → Phố Nối',
        note: 'Kết nối trực tiếp các đại đô thị sinh thái phía Đông sông Hồng vào trung tâm Hà Nội.',
        stations: [
          { name: 'Ga Vĩnh Tuy', coord: [105.8768, 20.9998] },
          { name: 'Ga Gia Lâm Đông', coord: [105.9325, 20.9852] },
          { name: 'Ga Văn Giang', coord: [105.9512, 20.9465] },
          { name: 'Ga Phố Nối', coord: [106.0585, 20.9385] }
        ]
      }
    ]
  },
  {
    id: 'hai-phong',
    regionId: 'bac',
    name: 'TP. Hải Phòng',
    shortName: 'Hải Phòng',
    region: 'Miền Bắc • Cực tăng trưởng cảng biển',
    center: [106.688, 20.848],
    zoom: 11.4,
    pitch: 50,
    bearing: -12,
    accentColor: '#0284C7',
    totalKm: '~145 km',
    summary:
      'Trung tâm cảng biển quốc tế kết nối trục đường sắt Lào Cai – Hà Nội – Hải Phòng và mạng lưới ĐSĐT nối Thủy Nguyên, nội đô, sân bay Cát Bi và Đồ Sơn.',
    lines: [
      {
        id: 'hp-port',
        code: 'LC–HN–HP',
        name: 'Nam Hải Phòng – Cảng Lạch Huyện',
        status: 'construction',
        color: '#F59E0B',
        lengthKm: '48 km (đoạn HP)',
        stationsCount: 6,
        corridor: 'An Dương → Nam Hải Phòng → Đình Vũ → Cầu Tân Vũ → Cảng nước sâu Lạch Huyện',
        note: 'Trục đường sắt khổ tiêu chuẩn 1.435mm vận tải hành khách & hàng hóa nối thẳng cảng biển cửa ngõ.',
        stations: [
          { name: 'Ga An Dương', coord: [106.5955, 20.8585] },
          { name: 'Ga Nam Hải Phòng', coord: [106.6785, 20.8055] },
          { name: 'Ga Đình Vũ', coord: [106.7685, 20.8315] },
          { name: 'Ga Cảng Lạch Huyện', coord: [106.8955, 20.8085] }
        ]
      },
      {
        id: 'hp-u1',
        code: 'ĐSĐT 1',
        name: 'Thủy Nguyên – Trung tâm – Sân bay Cát Bi',
        status: 'planned',
        color: '#0284C7',
        lengthKm: '26,5 km',
        stationsCount: 16,
        corridor: 'Bắc Sông Cấm (Thủy Nguyên) → Cầu Hoàng Văn Thụ → Ga Hải Phòng → Lê Hồng Phong → Sân bay Cát Bi',
        note: 'Trục huyết mạch gắn kết trung tâm hành chính mới Bắc Sông Cấm với phố cũ và sân bay quốc tế.',
        stations: [
          { name: 'Ga Bắc Sông Cấm', coord: [106.6785, 20.8925] },
          { name: 'Ga Nhà hát Lớn HP', coord: [106.6838, 20.8565] },
          { name: 'Ga Hải Phòng', coord: [106.6915, 20.8548] },
          { name: 'Ga Lê Hồng Phong', coord: [106.7085, 20.8405] },
          { name: 'Ga Sân bay Cát Bi', coord: [106.7248, 20.8195] }
        ]
      },
      {
        id: 'hp-u2',
        code: 'ĐSĐT 2',
        name: 'Kiến An – Dương Kinh – Đồ Sơn',
        status: 'planned',
        color: '#7C3AED',
        lengthKm: '21,0 km',
        stationsCount: 12,
        corridor: 'Quận Kiến An → Phạm Văn Đồng → Dương Kinh → Khu du lịch Đồ Sơn',
        note: 'Tuyến vận tải công cộng xanh kết nối khu vực phía Tây Nam với khu du lịch biển Đồ Sơn.',
        stations: [
          { name: 'Ga Kiến An', coord: [106.6255, 20.8075] },
          { name: 'Ga Dương Kinh', coord: [106.7125, 20.7855] },
          { name: 'Ga Đồ Sơn', coord: [106.7885, 20.7155] }
        ]
      }
    ]
  },
  {
    id: 'quang-ninh',
    regionId: 'bac',
    name: 'Quảng Ninh (Hạ Long – Vân Đồn)',
    shortName: 'Quảng Ninh',
    region: 'Miền Bắc • Vùng di sản & Kinh tế biển',
    center: [107.12, 20.97],
    zoom: 10.6,
    pitch: 48,
    bearing: -10,
    accentColor: '#6366F1',
    totalKm: '~239 km',
    summary:
      'Hành lang đường sắt ven vịnh kết nối Hạ Long – Cẩm Phả – Vân Đồn – Móng Cái cùng quy hoạch tuyến tàu điện nhẹ ven bờ Vịnh Hạ Long.',
    lines: [
      {
        id: 'qn-lrt',
        code: 'LRT Vịnh Hạ Long',
        name: 'Bãi Cháy – Hòn Gai – Cẩm Phả – Vân Đồn',
        status: 'planned',
        color: '#0284C7',
        lengthKm: '52,0 km',
        stationsCount: 18,
        corridor: 'Tuần Châu → Bãi Cháy → Cầu Bãi Cháy → Trần Quốc Nghiễn (Hòn Gai) → Cẩm Phả → Sân bay Vân Đồn',
        note: 'Tuyến tàu điện nhẹ cảnh quan chạy dọc đường bao biển đẹp nhất miền Bắc.',
        stations: [
          { name: 'Ga Tuần Châu', coord: [106.9885, 20.9465] },
          { name: 'Ga Bãi Cháy', coord: [107.0485, 20.9585] },
          { name: 'Ga Hòn Gai', coord: [107.0845, 20.9525] },
          { name: 'Ga Cẩm Phả', coord: [107.2855, 21.0085] },
          { name: 'Ga Sân bay Vân Đồn', coord: [107.4185, 21.1175] }
        ]
      }
    ]
  },

  // ==================== MIỀN TRUNG – TÂY NGUYÊN (4 CỤM) ====================
  {
    id: 'bac-trung-bo',
    regionId: 'trung',
    name: 'Bắc Trung Bộ: Thanh Hóa – Vinh',
    shortName: 'Thanh Hóa – Vinh',
    region: 'Miền Trung • Cực tăng trưởng Bắc Trung Bộ',
    center: [105.75, 19.3],
    zoom: 8.6,
    pitch: 44,
    bearing: -8,
    accentColor: '#EA580C',
    totalKm: '~82 km',
    summary:
      'Định hướng tuyến LRT kết nối ga đường sắt tốc độ cao Thanh Hóa – Sầm Sơn – Nghi Sơn và trục đô thị biển TP. Vinh – Sân bay Vinh – Cửa Lò.',
    lines: [
      {
        id: 'th-lrt',
        code: 'LRT Thanh Hóa',
        name: 'TP. Thanh Hóa – Sầm Sơn – KKT Nghi Sơn',
        status: 'planned',
        color: '#0284C7',
        lengthKm: '58,0 km',
        stationsCount: 16,
        corridor: 'Ga Thanh Hóa → Đại lộ Nam Sông Mã → Sầm Sơn → Đường ven biển → KKT Nghi Sơn',
        note: 'Gắn kết trung tâm tỉnh lỵ với đô thị du lịch Sầm Sơn và khu kinh tế công nghiệp nặng Nghi Sơn.',
        stations: [
          { name: 'Ga TP. Thanh Hóa', coord: [105.7765, 19.8068] },
          { name: 'Ga Biển Sầm Sơn', coord: [105.9015, 19.7445] },
          { name: 'Ga Quảng Xương', coord: [105.8125, 19.6355] },
          { name: 'Ga KKT Nghi Sơn', coord: [105.7925, 19.3455] }
        ]
      },
      {
        id: 'na-lrt',
        code: 'LRT Vinh – Cửa Lò',
        name: 'TP. Vinh – Sân bay Vinh – Biển Cửa Lò',
        status: 'planned',
        color: '#7C3AED',
        lengthKm: '24,0 km',
        stationsCount: 12,
        corridor: 'Ga Vinh → Đại lộ Lê Nin → Sân bay Quốc tế Vinh → Đại lộ Vinh – Cửa Lò → Bãi biển Cửa Lò',
        note: 'Trục giao thông công cộng hiện đại nối không gian đô thị trung tâm Nghệ An ra biển Cửa Lò.',
        stations: [
          { name: 'Ga Vinh', coord: [105.6755, 18.6785] },
          { name: 'Ga Sân bay Vinh', coord: [105.6712, 18.7365] },
          { name: 'Ga Nghi Phong', coord: [105.7125, 18.7585] },
          { name: 'Ga Biển Cửa Lò', coord: [105.7185, 18.8045] }
        ]
      }
    ]
  },
  {
    id: 'hue',
    regionId: 'trung',
    name: 'TP. Huế',
    shortName: 'Huế',
    region: 'Miền Trung • Thành phố di sản trực thuộc TW',
    center: [107.61, 16.44],
    zoom: 11.4,
    pitch: 50,
    bearing: -10,
    accentColor: '#9333EA',
    totalKm: '~66 km',
    summary:
      'Phát triển đường sắt nhẹ LRT / Tramway êm ái, bảo tồn cảnh quan Kinh thành sông Hương, nối khu đô thị An Vân Dương, sân bay Phú Bài và cảng Chân Mây.',
    lines: [
      {
        id: 'hue-1',
        code: 'LRT 1',
        name: 'Kinh thành Huế – An Vân Dương – Sân bay Phú Bài',
        status: 'planned',
        color: '#0284C7',
        lengthKm: '18,5 km',
        stationsCount: 11,
        corridor: 'Ga Huế → Lê Lợi → Tố Hữu (An Vân Dương) → QL1A → Sân bay Quốc tế Phú Bài',
        note: 'Kết nối khu di sản trung tâm với trục hành chính mới và cảng hàng không cửa ngõ Cố đô.',
        stations: [
          { name: 'Ga Huế', coord: [107.5755, 16.4585] },
          { name: 'Ga Cầu Trường Tiền', coord: [107.5885, 16.4685] },
          { name: 'Ga An Vân Dương', coord: [107.6145, 16.4565] },
          { name: 'Ga Hương Thủy', coord: [107.6585, 16.4255] },
          { name: 'Ga Sân bay Phú Bài', coord: [107.7025, 16.4015] }
        ]
      },
      {
        id: 'hue-2',
        code: 'LRT 2',
        name: 'Trung tâm Huế – Thuận An – Lăng Cô / Chân Mây',
        status: 'planned',
        color: '#9333EA',
        lengthKm: '48,0 km',
        stationsCount: 15,
        corridor: 'Kinh thành → Đường Phạm Văn Đồng → Biển Thuận An → Phá Tam Giang → KKT Chân Mây',
        note: 'Tuyến du lịch ven biển – đầm phá kết nối chuỗi di sản và kinh tế biển TP. Huế.',
        stations: [
          { name: 'Ga Kinh Thành', coord: [107.5785, 16.4725] },
          { name: 'Ga Biển Thuận An', coord: [107.6385, 16.5515] },
          { name: 'Ga Phú Đa', coord: [107.7285, 16.4755] },
          { name: 'Ga Chân Mây', coord: [107.9925, 16.3225] }
        ]
      }
    ]
  },
  {
    id: 'da-nang',
    regionId: 'trung',
    name: 'TP. Đà Nẵng (Mở rộng Hội An – Chu Lai)',
    shortName: 'Đà Nẵng',
    region: 'Miền Trung • Siêu đô thị trung tâm',
    center: [108.21, 16.04],
    zoom: 11.4,
    pitch: 52,
    bearing: -12,
    accentColor: '#D97706',
    totalKm: '~160 km',
    summary:
      'Định hướng chuỗi đô thị đa cực với Metro số 1 kết nối cảng Liên Chiểu – Sân bay – Sơn Trà và tuyến LRT ven biển nối thẳng Đà Nẵng tới Đô thị cổ Hội An.',
    lines: [
      {
        id: 'dn-m1',
        code: 'Metro 1',
        name: 'Liên Chiểu – Sân bay – Hải Châu – Sơn Trà',
        status: 'construction',
        color: '#F59E0B',
        lengthKm: '28,0 km',
        stationsCount: 18,
        corridor: 'Cảng Liên Chiểu → Nguyễn Tất Thành → Sân bay Đà Nẵng → Cầu Rồng → Võ Nguyên Giáp (Sơn Trà)',
        note: 'Trục xương sống nối Khu thương mại tự do Liên Chiểu, trung tâm tài chính Hải Châu và vùng vịnh biển.',
        stations: [
          { name: 'Ga Cảng Liên Chiểu', coord: [108.1185, 16.1285] },
          { name: 'Ga Hòa Khánh', coord: [108.1515, 16.0785] },
          { name: 'Ga Sân bay Đà Nẵng', coord: [108.1995, 16.0545] },
          { name: 'Ga Cầu Rồng (Hải Châu)', coord: [108.2275, 16.0612] },
          { name: 'Ga Mỹ Khê – Sơn Trà', coord: [108.2485, 16.0665] }
        ]
      },
      {
        id: 'dn-lrt1',
        code: 'LRT Đà Nẵng – Hội An',
        name: 'Trung tâm Đà Nẵng – Ngũ Hành Sơn – Hội An',
        status: 'planned',
        color: '#0284C7',
        lengthKm: '32,5 km',
        stationsCount: 16,
        corridor: 'Cầu Rồng → Võ Nguyên Giáp → Trường Sa (Ngũ Hành Sơn) → Lạc Long Quân → Phố cổ Hội An',
        note: 'Tuyến tàu điện nhẹ ven biển đẹp bậc nhất miền Trung kết nối hai trung tâm du lịch quốc tế.',
        stations: [
          { name: 'Ga Mỹ Khê', coord: [108.2485, 16.0665] },
          { name: 'Ga Ngũ Hành Sơn', coord: [108.2645, 16.0025] },
          { name: 'Ga Điện Ngọc', coord: [108.2935, 15.9515] },
          { name: 'Ga Phố cổ Hội An', coord: [108.3285, 15.8805] }
        ]
      }
    ]
  },
  {
    id: 'nha-trang-da-lat',
    regionId: 'trung',
    name: 'Nam Trung Bộ – Tây Nguyên: Nha Trang – Đà Lạt',
    shortName: 'Nha Trang – ĐL',
    region: 'Miền Trung • Trục biển & Cao nguyên',
    center: [108.92, 12.1],
    zoom: 9.2,
    pitch: 46,
    bearing: -10,
    accentColor: '#0D9488',
    totalKm: '~122 km',
    summary:
      'Kết nối đô thị biển quốc tế Nha Trang – Bãi Dài – Sân bay Cam Ranh bằng đường sắt nhẹ LRT và khôi phục tuyến đường sắt du lịch răng cưa Tháp Chàm – Đà Lạt.',
    lines: [
      {
        id: 'nt-lrt',
        code: 'LRT Nha Trang',
        name: 'Trung tâm Nha Trang – Bãi Dài – Sân bay Cam Ranh',
        status: 'planned',
        color: '#0284C7',
        lengthKm: '38,0 km',
        stationsCount: 15,
        corridor: 'Ga Nha Trang → Trần Phú → Đại lộ Nguyễn Tất Thành (Đèo Cù Hin) → Bãi Dài → Sân bay Cam Ranh',
        note: 'Kết nối thẳng trung tâm vịnh biển Nha Trang với khu du lịch Bãi Dài và cảng hàng không quốc tế.',
        stations: [
          { name: 'Ga Nha Trang', coord: [109.1885, 12.2485] },
          { name: 'Ga Trần Phú – Vĩnh Nguyên', coord: [109.2045, 12.2125] },
          { name: 'Ga Bãi Dài', coord: [109.2035, 12.0685] },
          { name: 'Ga Sân bay Cam Ranh', coord: [109.2185, 11.9985] }
        ]
      },
      {
        id: 'tc-dl',
        code: 'Tháp Chàm – Đà Lạt',
        name: 'Đường sắt du lịch răng cưa Tháp Chàm – Đà Lạt',
        status: 'planned',
        color: '#7C3AED',
        lengthKm: '84,0 km',
        stationsCount: 16,
        corridor: 'Ga Tháp Chàm → Sông Pha → Đèo Ngoạn Mục → Đơn Dương → Trại Mát → Ga Đà Lạt',
        note: 'Khôi phục tuyến đường sắt leo núi lịch sử kết nối duyên hải lên thành phố ngàn hoa Đà Lạt.',
        stations: [
          { name: 'Ga Tháp Chàm', coord: [108.9585, 11.5885] },
          { name: 'Ga Sông Pha', coord: [108.6785, 11.8325] },
          { name: 'Ga Đơn Dương', coord: [108.5825, 11.8625] },
          { name: 'Ga Trại Mát', coord: [108.4985, 11.9445] },
          { name: 'Ga Đà Lạt', coord: [108.4548, 11.9422] }
        ]
      }
    ]
  },

  // ====================== MIỀN NAM – ĐBSCL (4 CỤM) ======================
  {
    id: 'ho-chi-minh',
    regionId: 'nam',
    name: 'TP. Hồ Chí Minh',
    shortName: 'TP.HCM',
    region: 'Miền Nam • Siêu đô thị đặc biệt',
    center: [106.715, 10.792],
    zoom: 11.8,
    pitch: 52,
    bearing: -14,
    accentColor: '#10B981',
    totalKm: '~1.410 km',
    summary:
      'Siêu mạng lưới đường sắt đô thị với Metro số 1 Bến Thành – Suối Tiên đã khai thác, Metro số 2 đang thi công cùng quy hoạch 18 tuyến metro & LRT gắn hàng chục khu TOD trọng điểm.',
    lines: [
      {
        id: 'hcm-1',
        code: 'Metro 1',
        name: 'Bến Thành – Suối Tiên',
        status: 'operating',
        color: '#10B981',
        lengthKm: '19,7 km',
        stationsCount: 14,
        corridor: 'Bến Thành → Lê Lợi → Nhà hát TP → Ba Son → Điện Biên Phủ → Cầu Sài Gòn → Xa lộ Hà Nội → Suối Tiên',
        note: 'Tuyến metro đầu tiên của TP.HCM đã vận hành thương mại, nối lõi Quận 1 với TP. Thủ Đức và ĐH Quốc Gia.',
        stations: [
          { name: 'Ga Bến Thành (Ngầm)', coord: [106.6981, 10.772] },
          { name: 'Ga Nhà hát TP (Ngầm)', coord: [106.7031, 10.7766] },
          { name: 'Ga Ba Son (Ngầm)', coord: [106.7073, 10.7819] },
          { name: 'Ga Văn Thánh', coord: [106.7164, 10.7955] },
          { name: 'Ga Tân Cảng', coord: [106.7235, 10.799] },
          { name: 'Ga Thảo Điền', coord: [106.7336, 10.8005] },
          { name: 'Ga An Phú', coord: [106.742, 10.8021] },
          { name: 'Ga Rạch Chiếc', coord: [106.7556, 10.8087] },
          { name: 'Ga Phước Long', coord: [106.7627, 10.8211] },
          { name: 'Ga Bình Thái', coord: [106.7695, 10.8322] },
          { name: 'Ga Thủ Đức', coord: [106.7748, 10.8461] },
          { name: 'Ga Khu CNC', coord: [106.7897, 10.8588] },
          { name: 'Ga ĐH Quốc Gia', coord: [106.8031, 10.866] },
          { name: 'Ga Bến xe Suối Tiên', coord: [106.8141, 10.8794] }
        ]
      },
      {
        id: 'hcm-2',
        code: 'Metro 2',
        name: 'Bến Thành – Tham Lương',
        status: 'construction',
        color: '#F59E0B',
        lengthKm: '11,3 km',
        stationsCount: 11,
        corridor: 'Bến Thành → Phạm Hồng Thái → Cách Mạng Tháng 8 → Trường Chinh → Bến xe An Sương (Tham Lương)',
        note: 'Trục xuyên tâm Tây Bắc đi ngầm qua Quận 1, Quận 3, Quận 10, Tân Bình, gắn loạt khu TOD chiến lược.',
        stations: [
          { name: 'Ga Bến Thành', coord: [106.6981, 10.772] },
          { name: 'Ga Tao Đàn', coord: [106.6912, 10.7742] },
          { name: 'Ga Dân Chủ', coord: [106.6824, 10.7782] },
          { name: 'Ga Hòa Hưng', coord: [106.6745, 10.7832] },
          { name: 'Ga Lê Thị Riêng', coord: [106.6652, 10.7878] },
          { name: 'Ga Phạm Văn Hai', coord: [106.6592, 10.7932] },
          { name: 'Ga Bảy Hiền', coord: [106.6532, 10.7955] },
          { name: 'Ga Nguyễn Hồng Đào', coord: [106.6435, 10.7998] },
          { name: 'Ga Bà Quẹo', coord: [106.6352, 10.8058] },
          { name: 'Ga Phạm Văn Bạch', coord: [106.6285, 10.8182] },
          { name: 'Ga Tân Bình (Tham Lương)', coord: [106.6228, 10.8285] }
        ]
      },
      {
        id: 'hcm-3a',
        code: 'Metro 3A',
        name: 'Bến Thành – Tân Kiên',
        status: 'planned',
        color: '#7C3AED',
        lengthKm: '20,0 km',
        stationsCount: 17,
        corridor: 'Bến Thành → Phạm Ngũ Lão → Hùng Vương → Hồng Bàng → Kinh Dương Vương → Ga Tân Kiên',
        note: 'Nối trung tâm Quận 1 về cửa ngõ miền Tây và kết nối trực tiếp tuyến đường sắt TP.HCM – Cần Thơ.',
        stations: [
          { name: 'Ga Bến Thành', coord: [106.6981, 10.772] },
          { name: 'Ga Ngã 6 Cộng Hòa', coord: [106.6822, 10.7642] },
          { name: 'Ga Hùng Vương', coord: [106.6675, 10.7568] },
          { name: 'Ga Bến xe Miền Tây', coord: [106.6185, 10.7405] },
          { name: 'Ga Tân Kiên', coord: [106.5885, 10.7085] }
        ]
      },
      {
        id: 'hcm-4',
        code: 'Metro 4',
        name: 'Thạnh Xuân – Phú Mỹ Hưng – Hiệp Phước',
        status: 'planned',
        color: '#0284C7',
        lengthKm: '36,2 km',
        stationsCount: 32,
        corridor: 'Thạnh Xuân (Q.12) → Nguyễn Oanh (Gò Vấp) → Phan Đình Phùng → Hai Bà Trưng → Nguyễn Hữu Thọ → Hiệp Phước',
        note: 'Trục Bắc – Nam nội đô kết nối Gò Vấp, Phú Nhuận, Quận 1, Quận 7 tới cảng Hiệp Phước.',
        stations: [
          { name: 'Ga Thạnh Xuân', coord: [106.6785, 10.8785] },
          { name: 'Ga Nguyễn Oanh', coord: [106.6762, 10.8315] },
          { name: 'Ga Công viên Gia Định', coord: [106.6782, 10.8118] },
          { name: 'Ga Bến Thành', coord: [106.6981, 10.772] },
          { name: 'Ga Nguyễn Văn Linh (Q.7)', coord: [106.7015, 10.7285] },
          { name: 'Ga Hiệp Phước', coord: [106.7355, 10.6425] }
        ]
      },
      {
        id: 'hcm-cg',
        code: 'Metro Cần Giờ',
        name: 'Quận 7 – Đô thị biển Cần Giờ',
        status: 'planned',
        color: '#0D9488',
        lengthKm: '48,5 km',
        stationsCount: 12,
        corridor: 'Nguyễn Văn Linh (Q.7) → Cầu Cần Giờ → Đường Rừng Sác → Đô thị lấn biển Cần Giờ',
        note: 'Mở trục giao thông công cộng tốc độ cao hướng ra biển Đông và siêu cảng trung chuyển quốc tế Cần Giờ.',
        stations: [
          { name: 'Ga Phú Mỹ Hưng', coord: [106.7185, 10.7285] },
          { name: 'Ga Bình Khánh', coord: [106.7745, 10.6685] },
          { name: 'Ga Rừng Sác', coord: [106.8585, 10.5285] },
          { name: 'Ga Đô thị biển Cần Giờ', coord: [106.9585, 10.4055] }
        ]
      }
    ]
  },
  {
    id: 'dong-nam-bo',
    regionId: 'nam',
    name: 'Đông Nam Bộ: Bình Dương – Đồng Nai – Vũng Tàu',
    shortName: 'Đông Nam Bộ',
    region: 'Miền Nam • Metro liên tỉnh & Sân bay Long Thành',
    center: [106.92, 10.82],
    zoom: 10.0,
    pitch: 48,
    bearing: -10,
    accentColor: '#F59E0B',
    totalKm: '~196 km',
    summary:
      'Mạng lưới đường sắt đô thị liên tỉnh kết nối trực tiếp TP.HCM với TP. Mới Bình Dương, Biên Hòa, Cảng hàng không quốc tế Long Thành và cảng Cái Mép – Vũng Tàu.',
    lines: [
      {
        id: 'dnb-lt',
        code: 'Thủ Thiêm – Long Thành',
        name: 'Thủ Thiêm – Cảng HKQT Long Thành',
        status: 'construction',
        color: '#EA580C',
        lengthKm: '42,0 km',
        stationsCount: 20,
        corridor: 'Ga Thủ Thiêm → Cao tốc TP.HCM – Long Thành → Nhơn Trạch → Nhà ga T1 Sân bay Long Thành',
        note: 'Tuyến đường sắt đô thị tốc độ cao sân bay rút ngắn di chuyển từ trung tâm TP.HCM ra Long Thành chỉ ~25 phút.',
        stations: [
          { name: 'Ga Thủ Thiêm', coord: [106.7465, 10.7935] },
          { name: 'Ga Long Trường', coord: [106.8245, 10.7965] },
          { name: 'Ga Nhơn Trạch', coord: [106.9125, 10.7745] },
          { name: 'Ga Sân bay Long Thành', coord: [107.0685, 10.7765] }
        ]
      },
      {
        id: 'dnb-bd',
        code: 'Metro Bình Dương',
        name: 'Suối Tiên – Dĩ An – TP. Mới Bình Dương',
        status: 'construction',
        color: '#F59E0B',
        lengthKm: '32,4 km',
        stationsCount: 14,
        corridor: 'Bến xe Suối Tiên → TP. Dĩ An → Thuận An → Thủ Dầu Một → Trung tâm TP. Mới Bình Dương',
        note: 'Nối dài trực tiếp từ Metro số 1 TP.HCM lên thủ phủ công nghiệp Bình Dương.',
        stations: [
          { name: 'Ga Bến xe Suối Tiên', coord: [106.8141, 10.8794] },
          { name: 'Ga Bình Thắng (Dĩ An)', coord: [106.7885, 10.9085] },
          { name: 'Ga KCN VSIP', coord: [106.7265, 10.9585] },
          { name: 'Ga TP. Mới Bình Dương', coord: [106.6825, 11.0585] }
        ]
      },
      {
        id: 'dnb-vt',
        code: 'Biên Hòa – Vũng Tàu',
        name: 'Biên Hòa – Long Thành – Cái Mép – Vũng Tàu',
        status: 'construction',
        color: '#D97706',
        lengthKm: '84,0 km',
        stationsCount: 12,
        corridor: 'Trảng Bom / Biên Hòa → Long Thành → Phú Mỹ (Cái Mép) → TP. Bà Rịa → TP. Vũng Tàu',
        note: 'Hành lang kết nối trực tiếp siêu sân bay Long Thành với cụm cảng nước sâu Cái Mép – Thị Vải và đô thị biển Vũng Tàu.',
        stations: [
          { name: 'Ga Biên Hòa', coord: [106.8425, 10.9525] },
          { name: 'Ga Long Thành', coord: [107.0685, 10.7765] },
          { name: 'Ga Cảng Cái Mép', coord: [107.0485, 10.5255] },
          { name: 'Ga TP. Vũng Tàu', coord: [107.0885, 10.3585] }
        ]
      }
    ]
  },
  {
    id: 'can-tho',
    regionId: 'nam',
    name: 'TP. Cần Thơ (ĐBSCL)',
    shortName: 'Cần Thơ',
    region: 'Miền Nam • Trung tâm Đồng bằng sông Cửu Long',
    center: [105.768, 10.032],
    zoom: 11.6,
    pitch: 50,
    bearing: -10,
    accentColor: '#059669',
    totalKm: '~220 km',
    summary:
      'Đầu mối đường sắt tốc độ cao TP.HCM – Cần Thơ (175 km) kết hợp 2 tuyến LRT đô thị sông nước nối Sân bay Cần Thơ, trung tâm Ninh Kiều, Ô Môn và Cái Răng.',
    lines: [
      {
        id: 'ct-lrt1',
        code: 'LRT Cần Thơ 1',
        name: 'Sân bay Cần Thơ – Ninh Kiều – Ga Cái Răng',
        status: 'planned',
        color: '#0284C7',
        lengthKm: '20,5 km',
        stationsCount: 14,
        corridor: 'Sân bay Quốc tế Cần Thơ → Võ Văn Kiệt → Mậu Thân → Bến Ninh Kiều → Cầu Quang Trung → Ga Cái Răng',
        note: 'Kết nối thẳng sân bay quốc tế, trung tâm Ninh Kiều và nhà ga đầu mối tuyến đường sắt TP.HCM – Cần Thơ.',
        stations: [
          { name: 'Ga Sân bay Cần Thơ', coord: [105.7125, 10.0855] },
          { name: 'Ga Bình Thủy', coord: [105.7485, 10.0625] },
          { name: 'Ga Ninh Kiều', coord: [105.7855, 10.0345] },
          { name: 'Ga Hưng Phú', coord: [105.7925, 10.0085] },
          { name: 'Ga Đầu mối Cái Răng', coord: [105.7585, 9.9855] }
        ]
      },
      {
        id: 'ct-lrt2',
        code: 'LRT Cần Thơ 2',
        name: 'Ô Môn – Trà Nóc – Trung tâm Cần Thơ',
        status: 'planned',
        color: '#7C3AED',
        lengthKm: '24,0 km',
        stationsCount: 13,
        corridor: 'Quận Ô Môn → QL91 → KCN Trà Nóc → Cách Mạng Tháng 8 → Ninh Kiều',
        note: 'Phục vụ lực lượng lao động khu công nghiệp Trà Nóc – Ô Môn dọc sông Hậu.',
        stations: [
          { name: 'Ga Ô Môn', coord: [105.6285, 10.1145] },
          { name: 'Ga KCN Trà Nóc', coord: [105.6985, 10.0955] },
          { name: 'Ga An Thới', coord: [105.7585, 10.0565] },
          { name: 'Ga Ninh Kiều', coord: [105.7855, 10.0345] }
        ]
      }
    ]
  },
  {
    id: 'phu-quoc',
    regionId: 'nam',
    name: 'Phú Quốc (Thành phố đảo)',
    shortName: 'Phú Quốc',
    region: 'Miền Nam • Thành phố đảo thông minh',
    center: [103.98, 10.22],
    zoom: 10.7,
    pitch: 48,
    bearing: -8,
    accentColor: '#0284C7',
    totalKm: '~50 km',
    summary:
      'Hệ thống tàu điện mặt đất LRT / Tramway và Monorail sinh thái không phát thải, nối Cảng hàng không quốc tế Phú Quốc với Dương Đông, Bắc Đảo và Nam Đảo An Thới.',
    lines: [
      {
        id: 'pq-lrt',
        code: 'LRT Phú Quốc',
        name: 'Dương Đông – Sân bay Quốc tế – An Thới',
        status: 'planned',
        color: '#0284C7',
        lengthKm: '28,0 km',
        stationsCount: 14,
        corridor: 'Phường Dương Đông → Trần Hưng Đạo → Sân bay Quốc tế Phú Quốc → Bãi Trường → Ga An Thới',
        note: 'Tuyến tàu điện xanh kết nối sân bay quốc tế với chuỗi khu nghỉ dưỡng ven biển Tây Nam đảo ngọc.',
        stations: [
          { name: 'Ga Dương Đông', coord: [103.9625, 10.2185] },
          { name: 'Ga Sân bay Phú Quốc', coord: [103.9915, 10.1695] },
          { name: 'Ga Bãi Trường', coord: [103.9885, 10.1225] },
          { name: 'Ga An Thới', coord: [104.0125, 10.0185] }
        ]
      },
      {
        id: 'pq-mono',
        code: 'Monorail Bắc Đảo',
        name: 'Dương Đông – Cửa Cạn – Bãi Dài',
        status: 'planned',
        color: '#7C3AED',
        lengthKm: '22,5 km',
        stationsCount: 10,
        corridor: 'Dương Đông → Ông Lang → Cửa Cạn → Bãi Dài – Gành Dầu',
        note: 'Tuyến tàu một ray ngắm cảnh trên cao kết nối các tổ hợp du lịch sinh thái Bắc Đảo.',
        stations: [
          { name: 'Ga Dương Đông', coord: [103.9625, 10.2185] },
          { name: 'Ga Ông Lang', coord: [103.9385, 10.2725] },
          { name: 'Ga Cửa Cạn', coord: [103.9185, 10.3085] },
          { name: 'Ga Bãi Dài', coord: [103.8585, 10.3385] }
        ]
      }
    ]
  }
];

// =========================================================================
// 7 TRỤC ĐƯỜNG SẮT TỐC ĐỘ CAO & LIÊN VÙNG TOÀN QUỐC (TỌA ĐỘ GPS THỰC TẾ)
// =========================================================================
export const INTERREGIONAL_BACKBONES = [
  {
    id: 'bb-north-south',
    name: 'Đường sắt tốc độ cao Bắc – Nam (1.541 km • 350 km/h)',
    color: '#D97706',
    coords: [
      [105.8458, 20.9235], // Ngọc Hồi - Hà Nội
      [105.915, 20.545], // Phủ Lý
      [105.975, 20.251], // Ninh Bình
      [105.7765, 19.8068], // Thanh Hóa
      [105.6755, 18.6785], // Vinh
      [105.905, 18.342], // Hà Tĩnh
      [106.345, 18.085], // Vũng Áng
      [106.622, 17.468], // Đồng Hới
      [107.095, 16.816], // Đông Hà
      [107.5755, 16.4585], // Huế
      [108.1995, 16.0545], // Đà Nẵng
      [108.474, 15.573], // Tam Kỳ
      [108.804, 15.121], // Quảng Ngãi
      [109.219, 13.782], // Quy Nhơn
      [109.308, 13.095], // Tuy Hòa
      [109.1885, 12.2485], // Nha Trang
      [108.9585, 11.5885], // Tháp Chàm
      [108.102, 10.928], // Phan Thiết
      [107.0685, 10.7765], // Long Thành
      [106.7465, 10.7935] // Thủ Thiêm - TP.HCM
    ]
  },
  {
    id: 'bb-lc-hn-hp',
    name: 'Trục Lào Cai – Hà Nội – Hải Phòng',
    color: '#0284C7',
    coords: [
      [103.975, 22.485], // Lào Cai
      [104.885, 21.716], // Yên Bái
      [105.402, 21.322], // Việt Trì
      [105.8412, 21.0245], // Hà Nội
      [106.314, 20.937], // Hải Dương
      [106.6915, 20.8548], // Hải Phòng
      [106.8955, 20.8085] // Cảng Lạch Huyện
    ]
  },
  {
    id: 'bb-hp-qn',
    name: 'Trục Hải Phòng – Hạ Long – Móng Cái',
    color: '#6366F1',
    coords: [
      [106.6915, 20.8548], // Hải Phòng
      [107.0485, 20.9585], // Hạ Long
      [107.4185, 21.1175], // Vân Đồn
      [107.966, 21.524] // Móng Cái
    ]
  },
  {
    id: 'bb-hn-ls',
    name: 'Trục Hà Nội – Bắc Ninh – Đồng Đăng (Lạng Sơn)',
    color: '#E11D48',
    coords: [
      [105.8412, 21.0245], // Hà Nội
      [106.0715, 21.1815], // Bắc Ninh
      [106.194, 21.273], // Bắc Giang
      [106.761, 21.853] // Lạng Sơn / Đồng Đăng
    ]
  },
  {
    id: 'bb-tay-nguyen',
    name: 'Trục Đà Nẵng – Tây Nguyên – Đông Nam Bộ',
    color: '#EA580C',
    coords: [
      [108.1995, 16.0545], // Đà Nẵng
      [108.001, 14.354], // Kon Tum
      [108.005, 13.983], // Pleiku
      [108.037, 12.666], // Buôn Ma Thuột
      [107.691, 12.004], // Gia Nghĩa
      [106.892, 11.535], // Đồng Xoài
      [106.8425, 10.9525] // Biên Hòa
    ]
  },
  {
    id: 'bb-dbscl',
    name: 'Trục TP.HCM – Cần Thơ – Cà Mau (ĐBSCL)',
    color: '#059669',
    coords: [
      [106.5885, 10.7085], // Ga Tân Kiên - TP.HCM
      [106.363, 10.36], // Mỹ Tho
      [105.972, 10.253], // Vĩnh Long
      [105.7585, 9.9855], // Ga Cái Răng - Cần Thơ
      [105.722, 9.294], // Bạc Liêu
      [105.152, 9.176] // Cà Mau
    ]
  }
];

// Quần đảo Hoàng Sa, Trường Sa & các đảo lớn thuộc chủ quyền Việt Nam
export const SOVEREIGN_ISLANDS_GPS = [
  {
    id: 'hoang-sa',
    label: 'QUẦN ĐẢO HOÀNG SA\n(TP. Đà Nẵng)',
    tier: 'archipelago',
    coord: [112.15, 16.52]
  },
  {
    id: 'truong-sa',
    label: 'QUẦN ĐẢO TRƯỜNG SA\n(Tỉnh Khánh Hòa)',
    tier: 'archipelago',
    coord: [114.25, 10.15]
  },
  {
    id: 'phu-quoc',
    label: 'Đảo Phú Quốc',
    tier: 'island',
    coord: [103.98, 10.22]
  },
  {
    id: 'con-dao',
    label: 'Côn Đảo',
    tier: 'island',
    coord: [106.61, 8.69]
  },
  {
    id: 'bach-long-vi',
    label: 'Đảo Bạch Long Vĩ',
    tier: 'island',
    coord: [107.73, 20.13]
  },
  {
    id: 'ly-son',
    label: 'Đảo Lý Sơn',
    tier: 'island',
    coord: [109.12, 15.38]
  },
  {
    id: 'phu-quy',
    label: 'Đảo Phú Quý',
    tier: 'island',
    coord: [108.94, 10.52]
  }
];
