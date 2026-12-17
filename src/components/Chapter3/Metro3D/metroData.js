// =========================================================================
// DỮ LIỆU GPS THỰC TẾ 100% & STORYBOARD: METRO JOURNEY ĐÀ NẴNG (MRT2 & LRT2)
// Kiến trúc: MapLibre GL JS (3D thật) + Three.js Custom Layer
// =========================================================================

export const COLORS = {
  ivory: '#EDEBDD',
  crimson: '#810100',
  crimsonDeep: '#630000',
  obsidian: '#1B1717',
  gold: '#D4AF37',
  goldBright: '#F5CA5C',
  mrtOrange: '#F97316',
  lrtPurple: '#9333EA'
};

// 9 Điểm trung chuyển chiến lược (10 nội dung TOD nguyên văn theo kịch bản)
export const STATION_NODES = {
  'vuong-thua-vu': {
    id: 'vuong-thua-vu',
    num: 1,
    code: 'VTV',
    name: 'Ngã ba Vương Thừa Vũ',
    shortName: 'Vương Thừa Vũ',
    line: 'MRT2',
    tier: 2,
    tierLabel: 'Trung chuyển Cấp 2 | Điểm đầu MRT2',
    corridor: 'Ngô Quyền × Vương Thừa Vũ, Ven biển Sơn Trà',
    coord: [108.23759, 16.08322],
    camZoom: 14.95,
    camPitch: 55,
    camBearing: -28,
    highlightRoads: [
      {
        name: 'Đường Vương Thừa Vũ (ra biển Sơn Trà)',
        coords: [
          [108.23759, 16.08322],
          [108.2418, 16.0827],
          [108.2455, 16.0822],
          [108.2488, 16.0818]
        ]
      },
      {
        name: 'Trục Ngô Quyền',
        coords: [
          [108.2405, 16.0895],
          [108.23759, 16.08322],
          [108.23053, 16.07287]
        ]
      }
    ],
    highlightLandmarks: [
      { name: 'Bán đảo Sơn Trà', coord: [108.2445, 16.0905] },
      { name: 'Biển Mân Thái – Sơn Trà', coord: [108.2492, 16.0818] },
      { name: 'Trục Ngô Quyền (Phía Đông)', coord: [108.2308, 16.0745] }
    ],
    bullets: [
      'Là điểm đầu tuyến MRT2, kết nối khu vực ven biển Sơn Trà với trục giao thông Ngô Quyền.',
      'Có tiềm năng phát triển đô thị dịch vụ, thương mại và kết nối giao thông công cộng khu vực phía Đông thành phố.'
    ]
  },
  'vo-van-kiet': {
    id: 'vo-van-kiet',
    num: 2,
    code: 'VVK',
    name: 'Giao Võ Văn Kiệt',
    shortName: 'Võ Văn Kiệt',
    line: 'MRT2',
    tier: 2,
    tierLabel: 'Trung chuyển Cấp 2 | Kết nối Cầu Rồng',
    corridor: 'Trục Võ Văn Kiệt × Ngô Quyền, Sông Hàn & Mỹ Khê',
    coord: [108.23435, 16.06138],
    // Góc nhìn rộng ôm trọn Ga Võ Văn Kiệt (đúng tâm ngã tư Ngô Quyền × Võ Văn Kiệt), Cầu Rồng 3D & Sông Hàn
    camCenter: [108.2322, 16.0614],
    camZoom: 14.9,
    camPitch: 55,
    camBearing: -86,
    highlightRoads: [
      {
        name: 'Đại lộ Võ Văn Kiệt – Cầu Rồng',
        coords: [
          [108.2225, 16.0609],
          [108.2275, 16.0611],
          [108.23435, 16.06138],
          [108.2402, 16.06236],
          [108.2472, 16.0635]
        ]
      },
      {
        name: 'Trục Ngô Quyền',
        coords: [
          [108.23053, 16.07287],
          [108.23435, 16.06138],
          [108.23887, 16.04637]
        ]
      }
    ],
    highlightLandmarks: [
      { name: 'Bãi biển Mỹ Khê', coord: [108.2475, 16.0642] },
      { name: 'Trung tâm Hải Châu (Bờ Tây)', coord: [108.2215, 16.0618] },
      { name: 'Nút giao Võ Văn Kiệt × Ngô Quyền', coord: [108.23435, 16.0630] }
    ],
    bullets: [
      'Nằm trên trục giao thông Võ Văn Kiệt, kết nối khu vực ven biển với trung tâm thành phố và cầu Rồng.',
      'Có tiềm năng hình thành các khu thương mại, dịch vụ và đô thị hỗn hợp quanh nhà ga.'
    ]
  },
  'ho-xuan-huong': {
    id: 'ho-xuan-huong',
    num: 3,
    code: 'HXH',
    name: 'Giao Hồ Xuân Hương',
    shortName: 'Hồ Xuân Hương',
    line: 'INTERCHANGE',
    tier: 1,
    tierLabel: 'Trung chuyển Cấp 1 | Giao cắt MRT2 & LRT2',
    corridor: 'Ngã ba Hồ Xuân Hương × Ngũ Hành Sơn, Ven biển Mỹ Khê',
    coord: [108.24290, 16.03825],
    camZoom: 14.9,
    camPitch: 55,
    camBearing: -48,
    highlightRoads: [
      {
        name: 'Đường Hồ Xuân Hương (ra biển Mỹ Khê)',
        coords: [
          [108.23808, 16.03582],
          [108.24290, 16.03825],
          [108.24854, 16.04073],
          [108.2518, 16.0418]
        ]
      },
      {
        name: 'Trục Ngũ Hành Sơn',
        coords: [
          [108.23887, 16.04637],
          [108.24290, 16.03825],
          [108.24683, 16.03060]
        ]
      },
      {
        name: 'Hành lang kết nối LRT2 (từ Sân bay)',
        coords: [
          [108.22858, 16.05003],
          [108.23449, 16.05089],
          [108.23887, 16.04637],
          [108.24290, 16.03825]
        ]
      }
    ],
    highlightLandmarks: [
      { name: 'Bãi biển Mỹ Khê – Ngũ Hành Sơn', coord: [108.2522, 16.0418] },
      { name: 'Nút chuyển tuyến MRT2 × LRT2', coord: [108.24290, 16.0400] },
      { name: 'Hướng Sân bay qua Cầu Trần Thị Lý', coord: [108.2330, 16.0496] }
    ],
    bullets: [
      'Là điểm giao cắt quan trọng giữa MRT2 và LRT2, tạo kết nối trực tiếp với tuyến đường sắt từ sân bay Đà Nẵng.',
      'Có vai trò thúc đẩy phát triển đô thị, du lịch và dịch vụ tại khu vực ven biển Ngũ Hành Sơn.'
    ],
    // Nội dung mục 10 nguyên văn khi hành khách đi từ tuyến LRT2 Sân bay Đà Nẵng
    lrtTitle: 'Điểm giao cắt Hồ Xuân Hương',
    lrtBullets: [
      'Là điểm kết nối giữa LRT2 và MRT2, cho phép hành khách chuyển tuyến từ sân bay đến các khu vực phía Nam Đà Nẵng và Hội An.',
      'Đóng vai trò đầu mối trung chuyển quan trọng, tăng cường tính liên kết của mạng lưới giao thông công cộng đô thị.'
    ]
  },
  'nam-cau-tien-son': {
    id: 'nam-cau-tien-son',
    num: 4,
    code: 'NTS',
    name: 'Khu dân cư Nam cầu Tiên Sơn',
    shortName: 'Nam cầu Tiên Sơn',
    line: 'MRT2',
    tier: 2,
    tierLabel: 'Trung chuyển Cấp 2 | Phát triển TOD',
    corridor: 'Trục Lê Văn Hiến, Ven sông Hàn & Cầu Tiên Sơn',
    coord: [108.24683, 16.03060],
    camZoom: 14.95,
    camPitch: 55,
    camBearing: -58,
    highlightRoads: [
      {
        name: 'Trục Lê Văn Hiến',
        coords: [
          [108.24165, 16.04054],
          [108.24683, 16.03060],
          [108.2512, 16.0220]
        ]
      },
      {
        name: 'Trục Cầu Tiên Sơn – Ven sông Hàn',
        coords: [
          [108.2330, 16.0368],
          [108.2392, 16.0342],
          [108.2436, 16.0320],
          [108.24683, 16.03060]
        ]
      },
      {
        name: 'Đường Chương Dương ven sông Hàn',
        coords: [
          [108.2385, 16.0355],
          [108.2395, 16.0285],
          [108.2412, 16.0220]
        ]
      }
    ],
    highlightLandmarks: [
      { name: 'Cầu Tiên Sơn (Sông Hàn)', coord: [108.2355, 16.0362] },
      { name: 'Khu dân cư Nam cầu Tiên Sơn', coord: [108.2415, 16.0278] },
      { name: 'Trục cảnh quan ven sông Hàn', coord: [108.2395, 16.0245] }
    ],
    bullets: [
      'Phục vụ khu dân cư Nam cầu Tiên Sơn và các khu vực đô thị lân cận, đồng thời kết nối với trục giao thông ven sông Hàn.',
      'Có tiềm năng phát triển khu đô thị TOD, kết hợp nhà ở, thương mại và các tiện ích công cộng.'
    ]
  },
  'minh-mang': {
    id: 'minh-mang',
    num: 5,
    code: 'MM',
    name: 'Giao Minh Mạng',
    shortName: 'Minh Mạng',
    line: 'MRT2',
    tier: 2,
    tierLabel: 'Trung chuyển Cấp 2 | Phát triển TOD',
    corridor: 'Lê Văn Hiến × Minh Mạng, Danh thắng Ngũ Hành Sơn',
    coord: [108.25404, 16.01575],
    camZoom: 14.95,
    camPitch: 55,
    camBearing: 28,
    highlightRoads: [
      {
        name: 'Đường Minh Mạng (Cầu Minh Mạng → Biển)',
        coords: [
          [108.24551, 16.01177],
          [108.2498, 16.0138],
          [108.25404, 16.01575],
          [108.2588, 16.0179],
          [108.2632, 16.0198]
        ]
      },
      {
        name: 'Trục Lê Văn Hiến',
        coords: [
          [108.2505, 16.0225],
          [108.25404, 16.01575],
          [108.25928, 16.00559]
        ]
      }
    ],
    highlightLandmarks: [
      { name: 'Danh thắng Ngũ Hành Sơn', coord: [108.2625, 16.0035] },
      { name: 'Bãi biển Non Nước', coord: [108.2640, 16.0195] },
      { name: 'Cầu Minh Mạng (KĐT Hòa Xuân)', coord: [108.2455, 16.0118] }
    ],
    bullets: [
      'Kết nối khu vực Minh Mạng với tuyến MRT2, tạo điều kiện thuận lợi cho việc di chuyển giữa các khu dân cư và trung tâm thành phố.',
      'Định hướng phát triển các khu đô thị mới, thương mại và dịch vụ dọc hành lang giao thông.'
    ]
  },
  'nam-ky-khoi-nghia': {
    id: 'nam-ky-khoi-nghia',
    num: 6,
    code: 'NKKN',
    name: 'Giao Nam Kỳ Khởi Nghĩa',
    shortName: 'Nam Kỳ Khởi Nghĩa',
    line: 'MRT2',
    tier: 2,
    tierLabel: 'Trung chuyển Cấp 2 | Phía Nam Đà Nẵng',
    corridor: 'Trần Đại Nghĩa × Nam Kỳ Khởi Nghĩa, Phía Nam Đà Nẵng',
    coord: [108.25477, 15.97799],
    camZoom: 14.85,
    camPitch: 54,
    camBearing: -22,
    highlightRoads: [
      {
        name: 'Đại lộ Nam Kỳ Khởi Nghĩa (Kết nối QL1 – Biển)',
        coords: [
          [108.24608, 15.97783],
          [108.25477, 15.97799],
          [108.26395, 15.97799],
          [108.2715, 15.9781]
        ]
      },
      {
        name: 'Trục Trần Đại Nghĩa',
        coords: [
          [108.25965, 15.99655],
          [108.25477, 15.97799],
          [108.2546, 15.9620]
        ]
      }
    ],
    highlightLandmarks: [
      { name: 'Khu đô thị phía Nam Đà Nẵng', coord: [108.2470, 15.9825] },
      { name: 'Khu Đô thị Đại học Đà Nẵng', coord: [108.2515, 15.9720] },
      { name: 'Sông Cổ Cò – Ven biển Non Nước', coord: [108.2680, 15.9810] }
    ],
    bullets: [
      'Là điểm trung chuyển phục vụ khu vực Nam Kỳ Khởi Nghĩa và các khu đô thị lân cận thuộc phía Nam Đà Nẵng.',
      'Có tiềm năng hình thành các cụm đô thị, thương mại và dịch vụ gắn với hệ thống giao thông công cộng.'
    ]
  },
  'dien-ban-ql1': {
    id: 'dien-ban-ql1',
    num: 7,
    code: 'ĐB',
    name: 'Đường quy hoạch nối Quốc lộ 1 – biển (Điện Bàn)',
    shortName: 'Điện Bàn (QL1 – Biển)',
    line: 'MRT2',
    tier: 2,
    tierLabel: 'Trung chuyển Cấp 2 | Kết nối liên vùng',
    corridor: 'Trục ĐT607 × Đường quy hoạch nối QL1 ra biển Điện Bàn',
    coord: [108.26540, 15.91715],
    camZoom: 14.8,
    camPitch: 54,
    camBearing: 24,
    highlightRoads: [
      {
        name: 'Đường quy hoạch nối QL1 – Biển Điện Bàn',
        coords: [
          [108.2510, 15.9125],
          [108.2585, 15.9150],
          [108.26540, 15.91715],
          [108.2780, 15.9215],
          [108.2950, 15.9275]
        ]
      },
      {
        name: 'Trục ĐT607 (Đà Nẵng – Hội An)',
        coords: [
          [108.25663, 15.92861],
          [108.26540, 15.91715],
          [108.27339, 15.90700]
        ]
      }
    ],
    highlightLandmarks: [
      { name: 'Hướng kết nối Quốc lộ 1A', coord: [108.2525, 15.9130] },
      { name: 'Khu ven biển Điện Dương – Điện Bàn', coord: [108.2950, 15.9285] },
      { name: 'Hành lang đô thị mới ĐT607', coord: [108.2720, 15.9110] }
    ],
    bullets: [
      'Kết nối MRT2 với trục giao thông từ Quốc lộ 1 ra khu vực ven biển Điện Bàn, mở rộng khả năng tiếp cận giữa các khu vực.',
      'Có tiềm năng phát triển các khu đô thị mới, dịch vụ du lịch và thương mại dọc hành lang kết nối.'
    ]
  },
  'hoi-an': {
    id: 'hoi-an',
    num: 8,
    code: 'HA',
    name: 'Hội An',
    shortName: 'Hội An (Depot)',
    line: 'MRT2',
    tier: 2,
    tierLabel: 'Ga cuối giai đoạn đầu | Kề Depot MRT2',
    corridor: 'Đô thị du lịch Hội An, định hướng kết nối về Chu Lai',
    coord: [108.32670, 15.87990],
    camZoom: 14.75,
    camPitch: 54,
    camBearing: -32,
    highlightRoads: [
      {
        name: 'Trục Nguyễn Tất Thành (ĐT607)',
        coords: [
          [108.3160, 15.8895],
          [108.32565, 15.88430],
          [108.32670, 15.87990]
        ]
      },
      {
        name: 'Đường Lý Thường Kiệt – Phố cổ Hội An',
        coords: [
          [108.32670, 15.87990],
          [108.3285, 15.8772],
          [108.3340, 15.8778]
        ]
      },
      {
        name: 'Hướng mở rộng kết nối Chu Lai',
        coords: [
          [108.32670, 15.87990],
          [108.3378, 15.8698],
          [108.3465, 15.8610]
        ]
      }
    ],
    highlightLandmarks: [
      { name: 'Phố cổ Hội An (Sông Hoài)', coord: [108.3285, 15.8768] },
      { name: 'Khu Depot MRT2 gần Hội An', coord: [108.3228, 15.8888] },
      { name: 'Định hướng nối tiếp đi Chu Lai', coord: [108.3420, 15.8655] }
    ],
    bullets: [
      'Là điểm cuối của tuyến MRT2 trong giai đoạn đầu, kết nối Đà Nẵng với đô thị du lịch Hội An.',
      'Góp phần thúc đẩy du lịch liên vùng, phát triển dịch vụ và hình thành các khu đô thị gắn với giao thông công cộng; định hướng tiếp tục kết nối về Chu Lai trong tương lai.'
    ]
  },
  'san-bay-da-nang': {
    id: 'san-bay-da-nang',
    num: 9,
    code: 'DAD',
    name: 'Sân bay quốc tế Đà Nẵng',
    shortName: 'Sân bay Đà Nẵng',
    line: 'LRT2',
    tier: 1,
    tierLabel: 'Trung chuyển Cấp 1 | Điểm đầu LRT2',
    corridor: 'Cảng hàng không quốc tế Đà Nẵng, Tuyến LRT2 (>7 km)',
    coord: [108.20200, 16.05537],
    camZoom: 14.85,
    camPitch: 55,
    camBearing: 62,
    highlightRoads: [
      {
        name: 'Đường Duy Tân (Trục LRT2 ra Cầu Trần Thị Lý)',
        coords: [
          [108.20200, 16.05537],
          [108.20468, 16.05060],
          [108.21283, 16.04823],
          [108.22052, 16.04925],
          [108.22858, 16.05003]
        ]
      },
      {
        name: 'Đại lộ Nguyễn Văn Linh (kết nối Trung tâm & Cầu Rồng)',
        coords: [
          [108.20200, 16.05537],
          [108.2125, 16.0604],
          [108.2225, 16.0609]
        ]
      }
    ],
    highlightLandmarks: [
      { name: 'Cảng hàng không quốc tế Đà Nẵng (Nhà ga T1/T2)', coord: [108.2015, 16.0532] },
      { name: 'Đại lộ Nguyễn Văn Linh → Trung tâm', coord: [108.2130, 16.0612] },
      { name: 'Hướng Cầu Trần Thị Lý → Biển Mỹ Khê', coord: [108.2235, 16.0502] }
    ],
    bullets: [
      'Là điểm đầu tuyến LRT2, kết nối sân bay với hệ thống đường sắt đô thị và các khu vực phía Nam thành phố.',
      'Tạo điều kiện thuận lợi cho hành khách di chuyển giữa sân bay, trung tâm thành phố và khu vực ven biển.'
    ]
  }
};

export const ALL_STATIONS = Object.values(STATION_NODES);

// Tọa độ công trình biểu tượng 3D & Depot
export const DRAGON_BRIDGE_COORD = [108.2275, 16.0611]; // Cầu Rồng (Sông Hàn, hướng Đông-Tây nối Bạch Đằng – Võ Văn Kiệt)
export const TRAN_THI_LY_BRIDGE_COORD = [108.2292, 16.0499]; // Cầu Trần Thị Lý (Tháp dây văng cánh buồm nghiêng 12° trên tuyến LRT2)
export const DEPOT_HOI_AN_COORD = [108.3228, 15.8878];  // Khu Depot đặt gần Hội An

// Các điểm GPS bám CHÍNH XÁC 100% tim đại lộ thật (OpenStreetMap):
// MRT2 (Cam, >17 km): Ngô Quyền → Ngũ Hành Sơn → Lê Văn Hiến → Trần Đại Nghĩa → ĐT607 → Nguyễn Tất Thành → Hội An
export const MRT2_WAYPOINTS = [
  [108.23759, 16.08322], // 1. Ngã ba Vương Thừa Vũ × Ngô Quyền (đúng tâm nút giao)
  [108.23420, 16.07920], // Ngô Quyền
  [108.23088, 16.07602], // Ngô Quyền
  [108.23053, 16.07287], // Ngô Quyền × Phạm Văn Đồng
  [108.23234, 16.06766], // Ngô Quyền
  [108.23435, 16.06138], // 2. Giao Võ Văn Kiệt × Ngô Quyền (đúng tâm ngã tư)
  [108.23620, 16.05580], // Ngô Quyền
  [108.23887, 16.04637], // Ngũ Hành Sơn
  [108.24165, 16.04054], // Ngũ Hành Sơn
  [108.24290, 16.03825], // 3. Giao Hồ Xuân Hương × Ngũ Hành Sơn (đúng tâm ngã tư giao cắt MRT2 & LRT2)
  [108.24485, 16.03440], // Ngũ Hành Sơn – Lê Văn Hiến
  [108.24683, 16.03060], // 4. Khu dân cư Nam cầu Tiên Sơn (trục Lê Văn Hiến)
  [108.25050, 16.02310], // Lê Văn Hiến
  [108.25404, 16.01575], // 5. Giao Minh Mạng × Lê Văn Hiến (đúng tâm ngã tư)
  [108.25680, 16.01050], // Lê Văn Hiến
  [108.25928, 16.00559], // Lê Văn Hiến (Ngũ Hành Sơn)
  [108.25965, 15.99655], // Lê Văn Hiến → Trần Đại Nghĩa
  [108.25720, 15.98750], // Trần Đại Nghĩa
  [108.25477, 15.97799], // 6. Giao Nam Kỳ Khởi Nghĩa × Trần Đại Nghĩa (đúng tâm nút giao)
  [108.25465, 15.95605], // Trần Hưng Đạo (ĐT607)
  [108.25451, 15.93340], // Trần Thủ Độ (ĐT607)
  [108.25663, 15.92861], // ĐT607 (Điện Bàn)
  [108.26540, 15.91715], // 7. Đường quy hoạch nối QL1 – biển (Điện Bàn, trục ĐT607)
  [108.27339, 15.90700], // ĐT607 hướng Hội An
  [108.28360, 15.90403], // ĐT607
  [108.29621, 15.90035], // Nguyễn Tất Thành (cửa ngõ Hội An)
  [108.31100, 15.89230], // Nguyễn Tất Thành
  [108.32565, 15.88430], // Gần Depot Hội An
  [108.32670, 15.87990]  // 8. Hội An (Depot)
];

// LRT2 (Tím, >7 km): Sân bay Đà Nẵng (Nhà ga T1/T2) → Duy Tân → Cầu Trần Thị Lý → Ngũ Hành Sơn → Hồ Xuân Hương
export const LRT2_WAYPOINTS = [
  [108.20200, 16.05537], // 9. Sân bay quốc tế Đà Nẵng (trước sảnh Nhà ga hành khách)
  [108.20468, 16.05060], // Đường Duy Tân
  [108.21283, 16.04823], // Duy Tân
  [108.22052, 16.04925], // Nút giao 2/9 – Đầu cầu phía Tây
  [108.22858, 16.05003], // Vượt Sông Hàn qua Cầu Trần Thị Lý
  [108.23449, 16.05089], // Bờ Đông Cầu Trần Thị Lý
  [108.23699, 16.05258], // Kết nối trục Ngô Quyền – Ngũ Hành Sơn
  [108.23887, 16.04637], // Trục Ngũ Hành Sơn
  [108.24165, 16.04054], // Trục Ngũ Hành Sơn
  [108.24290, 16.03825]  // 10. Điểm giao cắt Hồ Xuân Hương × Ngũ Hành Sơn (đúng tâm ngã tư)
];

// Nhánh nối LRT2 ra sát Bãi biển Mỹ Khê (hoàn thiện hành lang Sân bay – Mỹ Khê >7 km)
export const LRT2_BEACH_SPUR = [
  [108.24290, 16.03825],
  [108.24854, 16.04073],
  [108.25180, 16.04180]
];

// Nhánh dẫn vào Depot Hội An & tuyến định hướng mở rộng đi Chu Lai
export const DEPOT_SPUR_WAYPOINTS = [
  [108.32565, 15.88430],
  [108.3228, 15.8878]
];

export const CHU_LAI_EXTENSION = [
  [108.32670, 15.87990],
  [108.3378, 15.8698],
  [108.3510, 15.8565]
];

// 2 lộ trình trải nghiệm chuẩn Storyboard
export const JOURNEY_ROUTES = {
  mrt2: {
    id: 'mrt2',
    label: 'MRT2 Cam (>17 km)',
    shortTitle: 'Vương Thừa Vũ → Hội An',
    badge: 'Lộ trình 1: Tuyến MRT2 (Màu Cam, >17 km)',
    description:
      'Xuất phát từ Ngã ba Vương Thừa Vũ, chạy dọc trục Ngô Quyền – Ngũ Hành Sơn – Lê Văn Hiến – Trần Đại Nghĩa – ĐT607 qua 8 điểm TOD đến Hội An (Depot).',
    lengthLabel: '>17 km',
    accentColor: COLORS.mrtOrange,
    stops: [
      { stationId: 'vuong-thua-vu', segment: 'mrt2' },
      { stationId: 'vo-van-kiet', segment: 'mrt2' },
      { stationId: 'ho-xuan-huong', segment: 'mrt2' },
      { stationId: 'nam-cau-tien-son', segment: 'mrt2' },
      { stationId: 'minh-mang', segment: 'mrt2' },
      { stationId: 'nam-ky-khoi-nghia', segment: 'mrt2' },
      { stationId: 'dien-ban-ql1', segment: 'mrt2' },
      { stationId: 'hoi-an', segment: 'mrt2' }
    ]
  },
  lrt2_mrt2: {
    id: 'lrt2_mrt2',
    label: 'LRT2 → MRT2 (Tím >7 km)',
    shortTitle: 'Sân bay → Hồ Xuân Hương → Hội An',
    badge: 'Lộ trình 2: LRT2 (Tím >7 km) nhập MRT2 (Cam)',
    description:
      'Xuất phát từ Sân bay quốc tế Đà Nẵng theo đường màu Tím qua cầu Trần Thị Lý, nhập vào MRT2 tại Hồ Xuân Hương rồi đi về Hội An (Depot).',
    lengthLabel: '>7 km + 13 km',
    accentColor: COLORS.lrtPurple,
    stops: [
      { stationId: 'san-bay-da-nang', segment: 'lrt2' },
      { stationId: 'ho-xuan-huong', segment: 'lrt2', useLrtContext: true },
      { stationId: 'nam-cau-tien-son', segment: 'mrt2' },
      { stationId: 'minh-mang', segment: 'mrt2' },
      { stationId: 'nam-ky-khoi-nghia', segment: 'mrt2' },
      { stationId: 'dien-ban-ql1', segment: 'mrt2' },
      { stationId: 'hoi-an', segment: 'mrt2' }
    ]
  }
};

// Góc nhìn toàn cảnh bao trọn Đà Nẵng – Hội An
export const OVERVIEW_CAMERA = {
  center: [108.262, 15.982],
  zoom: 12.0,
  pitch: 58,
  bearing: -25
};

// =========================================================================
// TIỆN ÍCH ĐỊA LÝ: NỘI SUY ĐƯỜNG CONG MƯỢT, KHOẢNG CÁCH & GÓC HƯỚNG (BEARING)
// =========================================================================

export function haversineMeters(a, b) {
  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(b[1] - a[1]);
  const dLng = toRad(b[0] - a[0]);
  const lat1 = toRad(a[1]);
  const lat2 = toRad(b[1]);
  const s =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 2 * R * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}

export function bearingDegrees(a, b) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const toDeg = (rad) => (rad * 180) / Math.PI;
  const lat1 = toRad(a[1]);
  const lat2 = toRad(b[1]);
  const dLng = toRad(b[0] - a[0]);
  const y = Math.sin(dLng) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

// Làm mượt đường GPS bằng Catmull-Rom tinh tế (giữ nguyên mọi waypoint góc đường để không cắt vào sông/nhà)
export function densifySmoothPath(coords, stepsPerSeg = 6) {
  if (coords.length < 2) return coords;
  const out = [];
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[Math.max(0, i - 1)];
    const p1 = coords[i];
    const p2 = coords[i + 1];
    const p3 = coords[Math.min(coords.length - 1, i + 2)];
    for (let s = 0; s < stepsPerSeg; s++) {
      const t = s / stepsPerSeg;
      const t2 = t * t;
      const t3 = t2 * t;
      // Tension nhẹ (0.28) để ôm cua đường phố mượt nhưng không bị văng khỏi trục đường
      const m1x = 0.28 * (p2[0] - p0[0]);
      const m1y = 0.28 * (p2[1] - p0[1]);
      const m2x = 0.28 * (p3[0] - p1[0]);
      const m2y = 0.28 * (p3[1] - p1[1]);
      const h00 = 2 * t3 - 3 * t2 + 1;
      const h10 = t3 - 2 * t2 + t;
      const h01 = -2 * t3 + 3 * t2;
      const h11 = t3 - t2;
      out.push([
        h00 * p1[0] + h10 * m1x + h01 * p2[0] + h11 * m2x,
        h00 * p1[1] + h10 * m1y + h01 * p2[1] + h11 * m2y
      ]);
    }
  }
  out.push(coords[coords.length - 1]);
  return out;
}

export function buildPathSampler(rawCoords, stepsPerSeg = 6) {
  const coords = densifySmoothPath(rawCoords, stepsPerSeg);
  const cum = [0];
  for (let i = 1; i < coords.length; i++) {
    cum.push(cum[i - 1] + haversineMeters(coords[i - 1], coords[i]));
  }
  const totalMeters = cum[cum.length - 1] || 1;

  function sampleAtMeters(dist) {
    const d = Math.max(0, Math.min(totalMeters, dist));
    let lo = 0;
    let hi = cum.length - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (cum[mid] <= d) lo = mid;
      else hi = mid;
    }
    const segLen = Math.max(0.0001, cum[lo + 1] - cum[lo]);
    const frac = (d - cum[lo]) / segLen;
    const a = coords[lo];
    const b = coords[lo + 1];
    return {
      coord: [a[0] + (b[0] - a[0]) * frac, a[1] + (b[1] - a[1]) * frac],
      bearing: bearingDegrees(a, b),
      progress: d / totalMeters
    };
  }

  function findClosestMeters(targetCoord) {
    let bestIdx = 0;
    let bestD = Infinity;
    for (let i = 0; i < coords.length; i++) {
      const d = haversineMeters(coords[i], targetCoord);
      if (d < bestD) {
        bestD = d;
        bestIdx = i;
      }
    }
    return cum[bestIdx];
  }

  return { coords, cum, totalMeters, sampleAtMeters, findClosestMeters };
}

// Xây dựng đường chạy hợp nhất cho 2 lộ trình (MRT2 thuần & LRT2 nhập MRT2 tại Hồ Xuân Hương)
export const MRT2_SAMPLER = buildPathSampler(MRT2_WAYPOINTS, 6);
export const LRT2_SAMPLER = buildPathSampler(LRT2_WAYPOINTS, 6);

// Đường chạy kết hợp LRT2 → MRT2 (từ Sân bay → Hồ Xuân Hương → Hội An)
const HXH_MRT_INDEX = MRT2_WAYPOINTS.findIndex(
  ([lng, lat]) => Math.abs(lng - 108.24290) < 0.0005 && Math.abs(lat - 16.03825) < 0.0005
);
export const COMBINED_LRT_MRT_WAYPOINTS = [
  ...LRT2_WAYPOINTS,
  ...MRT2_WAYPOINTS.slice(HXH_MRT_INDEX + 1)
];
export const COMBINED_SAMPLER = buildPathSampler(COMBINED_LRT_MRT_WAYPOINTS, 6);

export const MRT2_HXH_PROGRESS =
  MRT2_SAMPLER.findClosestMeters(STATION_NODES['ho-xuan-huong'].coord) / MRT2_SAMPLER.totalMeters;
export const COMBINED_HXH_METERS = COMBINED_SAMPLER.findClosestMeters(
  STATION_NODES['ho-xuan-huong'].coord
);

export function getRouteSampler(routeId) {
  return routeId === 'lrt2_mrt2' ? COMBINED_SAMPLER : MRT2_SAMPLER;
}

export function getStopMeters(routeId) {
  const route = JOURNEY_ROUTES[routeId];
  const sampler = getRouteSampler(routeId);
  return route.stops.map((s) => sampler.findClosestMeters(STATION_NODES[s.stationId].coord));
}

// Tạo đa giác hình tròn (GeoJSON) trên mặt đất để làm vòng tròn TOD phát sáng quanh nhà ga
export function createGeoCircle(centerLngLat, radiusMeters, steps = 48) {
  const [lng, lat] = centerLngLat;
  const latRad = (lat * Math.PI) / 180;
  const dLat = radiusMeters / 111320;
  const dLng = radiusMeters / (111320 * Math.cos(latRad));
  const ring = [];
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    ring.push([lng + Math.cos(a) * dLng, lat + Math.sin(a) * dLat]);
  }
  return {
    type: 'Feature',
    geometry: { type: 'Polygon', coordinates: [ring] }
  };
}
