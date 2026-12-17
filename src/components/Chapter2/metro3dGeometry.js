// =========================================================================
// TRUE 3D METRIC GEOJSON GEOMETRY BUILDER FOR MAPLIBRE GL FILL-EXTRUSION
// Sinh khối hình học 3D thực tế tính bằng mét trên tọa độ GPS:
// - Cầu cạn Metro 3D nổi cao 10-17m trên mặt phố
// - Trụ cầu bê tông 3D (0-10.5m) đỡ cầu cạn
// - Nhà ga Metro 3D 3 tầng (sảnh ga, mái vòm màu tuyến, chóp định vị)
// - Vùng bán kính TOD quanh ga (kiểu HouseZy)
// - Đoàn tàu Metro 3D gồm 3 toa khớp nối chạy nổi trên đỉnh cầu cạn (17-31m)
// - 12 tháp mốc 3D toàn quốc khi xem toàn cảnh Việt Nam
// =========================================================================

const METERS_PER_DEG_LAT = 111320;

function metersToDegOffset(lat, dxMeters, dyMeters) {
  const cosLat = Math.max(0.1, Math.cos((lat * Math.PI) / 180));
  return [dxMeters / (METERS_PER_DEG_LAT * cosLat), dyMeters / METERS_PER_DEG_LAT];
}

// Tạo đa giác tròn / lục giác / bát giác theo bán kính mét thực tế
export function buildRegularPolygon([lng, lat], radiusMeters, sides = 8) {
  const ring = [];
  for (let i = 0; i <= sides; i++) {
    const angle = (i / sides) * Math.PI * 2;
    const dx = Math.cos(angle) * radiusMeters;
    const dy = Math.sin(angle) * radiusMeters;
    const [dLng, dLat] = metersToDegOffset(lat, dx, dy);
    ring.push([lng + dLng, lat + dLat]);
  }
  return [ring];
}

// Tạo khối hộp chữ nhật 3D xoay đúng góc hướng đường phố (bearingDeg: độ theo chiều kim đồng hồ từ hướng Bắc)
export function buildOrientedBox([lng, lat], bearingDeg, halfLenM, halfWidM) {
  const rad = (bearingDeg * Math.PI) / 180;
  // Forward vector (North = +Y, East = +X)
  const fx = Math.sin(rad);
  const fy = Math.cos(rad);
  // Right vector
  const rx = Math.cos(rad);
  const ry = -Math.sin(rad);

  const corners = [
    [halfLenM, halfWidM],
    [halfLenM, -halfWidM],
    [-halfLenM, -halfWidM],
    [-halfLenM, halfWidM],
    [halfLenM, halfWidM]
  ];

  const ring = corners.map(([f, r]) => {
    const dx = fx * f + rx * r;
    const dy = fy * f + ry * r;
    const [dLng, dLat] = metersToDegOffset(lat, dx, dy);
    return [lng + dLng, lat + dLat];
  });

  return [ring];
}

// Tính độ dài mét thực tế của một tuyến GPS
export function computeMetricPolyline(coords) {
  const segMeters = [];
  let totalMeters = 0;
  for (let i = 0; i < coords.length - 1; i++) {
    const [lng1, lat1] = coords[i];
    const [lng2, lat2] = coords[i + 1];
    const avgLat = (lat1 + lat2) * 0.5;
    const dx = (lng2 - lng1) * METERS_PER_DEG_LAT * Math.cos((avgLat * Math.PI) / 180);
    const dy = (lat2 - lat1) * METERS_PER_DEG_LAT;
    const d = Math.hypot(dx, dy);
    segMeters.push(d);
    totalMeters += d;
  }
  return { segMeters, totalMeters: Math.max(totalMeters, 1) };
}

// Lấy tọa độ GPS & góc hướng tại vị trí khoảng cách `distMeters` dọc tuyến
export function sampleMetricPolyline(coords, metrics, distMeters, dir = 1) {
  const target = Math.max(0, Math.min(metrics.totalMeters, distMeters));
  let acc = 0;
  for (let i = 0; i < metrics.segMeters.length; i++) {
    const segLen = metrics.segMeters[i];
    if (acc + segLen >= target || i === metrics.segMeters.length - 1) {
      const t = segLen > 0 ? (target - acc) / segLen : 0;
      const [lng1, lat1] = coords[i];
      const [lng2, lat2] = coords[i + 1];
      const lng = lng1 + (lng2 - lng1) * t;
      const lat = lat1 + (lat2 - lat1) * t;
      const avgLat = (lat1 + lat2) * 0.5;
      const dx =
        (lng2 - lng1) *
        Math.cos((avgLat * Math.PI) / 180) *
        (dir >= 0 ? 1 : -1);
      const dy = (lat2 - lat1) * (dir >= 0 ? 1 : -1);
      const bearing = (Math.atan2(dx, dy) * 180) / Math.PI;
      return { coord: [lng, lat], bearing };
    }
    acc += segLen;
  }
  return { coord: coords[0], bearing: 0 };
}

// Tạo dải đa giác cầu cạn 3D (width = 2 * halfWidthMeters) bám chính xác từng khúc cua đường phố
export function buildViaductRibbonPolygon(coords, halfWidthMeters = 13) {
  if (coords.length < 2) return null;
  const leftSide = [];
  const rightSide = [];

  for (let i = 0; i < coords.length; i++) {
    const [lng, lat] = coords[i];
    const cosLat = Math.max(0.1, Math.cos((lat * Math.PI) / 180));

    let vx = 0;
    let vy = 0;

    if (i > 0) {
      const dx = (lng - coords[i - 1][0]) * cosLat;
      const dy = lat - coords[i - 1][1];
      const len = Math.hypot(dx, dy) || 1;
      vx += dx / len;
      vy += dy / len;
    }
    if (i < coords.length - 1) {
      const dx = (coords[i + 1][0] - lng) * cosLat;
      const dy = coords[i + 1][1] - lat;
      const len = Math.hypot(dx, dy) || 1;
      vx += dx / len;
      vy += dy / len;
    }

    const vLen = Math.hypot(vx, vy) || 1;
    vx /= vLen;
    vy /= vLen;

    // Perpendicular right vector in meters
    const rx = vy;
    const ry = -vx;

    const [rDLng, rDLat] = metersToDegOffset(
      lat,
      rx * halfWidthMeters,
      ry * halfWidthMeters
    );
    rightSide.push([lng + rDLng, lat + rDLat]);
    leftSide.push([lng - rDLng, lat - rDLat]);
  }

  const ring = [...leftSide, ...rightSide.reverse(), leftSide[0]];
  return [ring];
}

// Sinh toàn bộ tập dữ liệu GeoJSON 2D + 3D Extrusion cho 12 cụm đô thị & 6 trục liên vùng
export function buildFull3DMetroGeoData(
  cities,
  backbones,
  sovereignIslands
) {
  const lineFeatures = [];
  const viaduct3DFeatures = [];
  const pier3DFeatures = [];
  const stationFeatures = [];
  const station3DBodyFeatures = [];
  const station3DRoofFeatures = [];
  const station3DSpireFeatures = [];
  const todZoneFeatures = [];
  const cityHubFeatures = [];
  const cityBeacon3DFeatures = [];
  const backboneFeatures = [];
  const trainTracks = [];

  for (const city of cities) {
    const isMega = city.id === 'ha-noi' || city.id === 'ho-chi-minh';

    cityHubFeatures.push({
      type: 'Feature',
      properties: {
        id: city.id,
        name: city.shortName,
        fullName: city.name,
        regionId: city.regionId,
        color: city.accentColor,
        linesCount: city.lines.length,
        label: `${city.shortName} (${city.lines.length} tuyến)`
      },
      geometry: { type: 'Point', coordinates: city.center }
    });

    // Tháp mốc 3D toàn quốc (hiển thị hoành tráng khi nhìn toàn cảnh Việt Nam zoom 4.5..10.2)
    cityBeacon3DFeatures.push({
      type: 'Feature',
      properties: {
        id: city.id,
        regionId: city.regionId,
        color: city.accentColor,
        height: isMega ? 52000 : 32000
      },
      geometry: {
        type: 'Polygon',
        coordinates: buildRegularPolygon(city.center, isMega ? 8500 : 6200, 6)
      }
    });

    for (const line of city.lines) {
      const coords = line.stations.map((s) => s.coord);
      const metrics = computeMetricPolyline(coords);

      // 1. 2D/3D LineString layer (sắc nét ở mọi mức zoom)
      lineFeatures.push({
        type: 'Feature',
        properties: {
          id: line.id,
          cityId: city.id,
          cityName: city.shortName,
          regionId: city.regionId,
          code: line.code,
          name: line.name,
          status: line.status,
          color: line.color,
          lengthKm: line.lengthKm,
          corridor: line.corridor
        },
        geometry: { type: 'LineString', coordinates: coords }
      });

      // 2. Cầu cạn 3D nổi cao 10m -> 17m trên mặt phố thật
      const ribbon = buildViaductRibbonPolygon(
        coords,
        line.status === 'operating' ? 14 : 11
      );
      if (ribbon) {
        viaduct3DFeatures.push({
          type: 'Feature',
          properties: {
            id: line.id,
            cityId: city.id,
            regionId: city.regionId,
            status: line.status,
            color: line.color,
            base: 10,
            height: line.status === 'operating' ? 17.5 : 15.5
          },
          geometry: { type: 'Polygon', coordinates: ribbon }
        });
      }

      // 3. Trụ cầu cạn bê tông 3D (0m -> 10.5m) đặt cách đều dọc cầu cạn
      const pierStep = Math.max(320, metrics.totalMeters / 42);
      for (let d = pierStep * 0.5; d < metrics.totalMeters; d += pierStep) {
        const { coord } = sampleMetricPolyline(coords, metrics, d, 1);
        pier3DFeatures.push({
          type: 'Feature',
          properties: {
            lineId: line.id,
            cityId: city.id,
            regionId: city.regionId,
            status: line.status
          },
          geometry: {
            type: 'Polygon',
            coordinates: buildRegularPolygon(coord, 6.5, 6)
          }
        });
      }

      // 4. Nhà ga Metro 3D (Sảnh ga + Mái vòm màu tuyến + Chóp định vị + Vòng bán kính TOD 360m)
      line.stations.forEach((st, idx) => {
        // Tính góc hướng tuyến đi qua nhà ga để xoay khối nhà ga khớp đúng lòng đường!
        const prev = coords[Math.max(0, idx - 1)];
        const next = coords[Math.min(coords.length - 1, idx + 1)];
        const cosLat = Math.cos((st.coord[1] * Math.PI) / 180);
        const bearing =
          (Math.atan2((next[0] - prev[0]) * cosLat, next[1] - prev[1]) * 180) /
          Math.PI;

        const baseProps = {
          id: `${line.id}-st-${idx}`,
          lineId: line.id,
          cityId: city.id,
          regionId: city.regionId,
          status: line.status,
          lineCode: line.code,
          lineName: line.name,
          name: st.name,
          color: line.color
        };

        stationFeatures.push({
          type: 'Feature',
          properties: baseProps,
          geometry: { type: 'Point', coordinates: st.coord }
        });

        // Vùng phát triển đô thị quanh ga (TOD 340m)
        todZoneFeatures.push({
          type: 'Feature',
          properties: baseProps,
          geometry: {
            type: 'Polygon',
            coordinates: buildRegularPolygon(st.coord, 340, 20)
          }
        });

        // Thân sảnh ga 3D trên cao (8m -> 22m, màu trắng gốm)
        station3DBodyFeatures.push({
          type: 'Feature',
          properties: { ...baseProps, base: 7, height: 22 },
          geometry: {
            type: 'Polygon',
            coordinates: buildOrientedBox(st.coord, bearing, 68, 25)
          }
        });

        // Mái vòm 3D màu tuyến (22m -> 29m)
        station3DRoofFeatures.push({
          type: 'Feature',
          properties: { ...baseProps, base: 22, height: 29.5 },
          geometry: {
            type: 'Polygon',
            coordinates: buildOrientedBox(st.coord, bearing, 62, 18)
          }
        });

        // Chóp nhận diện nhà ga 3D (29.5m -> 46m)
        station3DSpireFeatures.push({
          type: 'Feature',
          properties: { ...baseProps, base: 29.5, height: 46 },
          geometry: {
            type: 'Polygon',
            coordinates: buildOrientedBox(st.coord, bearing, 12, 12)
          }
        });
      });

      // 5. Định nghĩa đoàn tàu 3D chạy dọc tuyến
      trainTracks.push({
        id: line.id,
        cityId: city.id,
        regionId: city.regionId,
        status: line.status,
        color: line.color,
        isBackbone: false,
        coords,
        metrics,
        dist: metrics.totalMeters * (0.15 + Math.random() * 0.65),
        dir: Math.random() > 0.5 ? 1 : -1,
        // Tốc độ mô phỏng dễ quan sát trên đường phố (~1.4 km/s ở tỷ lệ trực quan)
        speedMetersPerSec:
          Math.max(450, metrics.totalMeters * (line.status === 'operating' ? 0.08 : 0.055))
      });
    }
  }

  for (const bb of backbones) {
    const metrics = computeMetricPolyline(bb.coords);
    backboneFeatures.push({
      type: 'Feature',
      properties: { id: bb.id, name: bb.name, color: bb.color },
      geometry: { type: 'LineString', coordinates: bb.coords }
    });
    trainTracks.push({
      id: bb.id,
      cityId: null,
      regionId: 'all',
      status: 'backbone',
      color: bb.color,
      isBackbone: true,
      coords: bb.coords,
      metrics,
      dist: metrics.totalMeters * 0.2,
      dir: 1,
      speedMetersPerSec: metrics.totalMeters * (bb.id === 'bb-north-south' ? 0.025 : 0.055)
    });
  }

  const islandsFC = {
    type: 'FeatureCollection',
    features: sovereignIslands.map((isl) => ({
      type: 'Feature',
      properties: { id: isl.id, label: isl.label, tier: isl.tier || 'archipelago' },
      geometry: { type: 'Point', coordinates: isl.coord }
    }))
  };

  return {
    linesFC: { type: 'FeatureCollection', features: lineFeatures },
    viaduct3DFC: { type: 'FeatureCollection', features: viaduct3DFeatures },
    pier3DFC: { type: 'FeatureCollection', features: pier3DFeatures },
    stationsFC: { type: 'FeatureCollection', features: stationFeatures },
    station3DBodyFC: { type: 'FeatureCollection', features: station3DBodyFeatures },
    station3DRoofFC: { type: 'FeatureCollection', features: station3DRoofFeatures },
    station3DSpireFC: { type: 'FeatureCollection', features: station3DSpireFeatures },
    todZoneFC: { type: 'FeatureCollection', features: todZoneFeatures },
    cityHubsFC: { type: 'FeatureCollection', features: cityHubFeatures },
    cityBeacon3DFC: { type: 'FeatureCollection', features: cityBeacon3DFeatures },
    backbonesFC: { type: 'FeatureCollection', features: backboneFeatures },
    islandsFC,
    trainTracks
  };
}

// Sinh các khối 3D của đoàn tàu 3 toa khớp nối đang chạy nổi trên đỉnh cầu cạn (17.5m -> 31m)
export function buildAnimated3DTrainFeatures(trainTracks, state, currentZoom) {
  const bodyFeatures = [];
  const crownFeatures = [];
  const markerPoints = [];

  for (const tr of trainTracks) {
    if (tr.isBackbone) {
      // Ẩn tàu liên vùng khi người dùng đang cô lập xem riêng 1 tuyến metro
      if (!state.showBackbone || state.selectedLineId) continue;
      // Trên trục quốc gia khi nhìn toàn quốc: dùng điểm icon đầu tàu sắc nét
      const { coord, bearing } = sampleMetricPolyline(
        tr.coords,
        tr.metrics,
        tr.dist,
        tr.dir
      );
      markerPoints.push({
        type: 'Feature',
        properties: { id: tr.id, bearing },
        geometry: { type: 'Point', coordinates: coord }
      });
      continue;
    }

    if (state.statusFilter !== 'all' && tr.status !== state.statusFilter) continue;
    if (state.regionFilter !== 'all' && tr.regionId !== state.regionFilter) continue;
    if (state.selectedLineId && state.selectedLineId !== tr.id) continue;

    // Khi zoom xa (toàn quốc), chỉ hiển thị icon tàu ở các tuyến đang khai thác để bản đồ thoáng
    if (currentZoom < 10.6) {
      if (tr.status === 'operating') {
        const { coord, bearing } = sampleMetricPolyline(
          tr.coords,
          tr.metrics,
          tr.dist,
          tr.dir
        );
        markerPoints.push({
          type: 'Feature',
          properties: { id: tr.id, bearing },
          geometry: { type: 'Point', coordinates: coord }
        });
      }
      continue;
    }

    // Khi zoom vào đô thị (>= 10.6): RENDER ĐOÀN TÀU 3D KHỐI NỔI 3 TOA KHỚP NỐI THỰC SỰ TRÊN CẦU CẠN!
    // Tự co giãn chiều dài toa theo zoom để luôn rõ nét ở cả zoom 11 lẫn zoom 16
    const scaleFactor = currentZoom < 12.2 ? 1.85 : currentZoom < 13.8 ? 1.25 : 0.85;
    const carHalfLen = 36 * scaleFactor; // ~72m (zoom 13) -> ~61m (zoom 15)
    const carHalfWid = 10.5 * scaleFactor;
    const carGap = 86 * scaleFactor;

    for (let c = 0; c < 3; c++) {
      const carDist = tr.dist - c * carGap * tr.dir;
      if (carDist < 0 || carDist > tr.metrics.totalMeters) continue;

      const { coord, bearing } = sampleMetricPolyline(
        tr.coords,
        tr.metrics,
        carDist,
        tr.dir
      );

      // Thân toa tàu 3D màu trắng gốm nổi trên cầu cạn (17.5m -> 28m)
      bodyFeatures.push({
        type: 'Feature',
        properties: {
          id: `${tr.id}-c${c}`,
          color: c === 0 ? '#FFFDF5' : '#F3F1E8',
          base: 17.5,
          height: 28
        },
        geometry: {
          type: 'Polygon',
          coordinates: buildOrientedBox(coord, bearing, carHalfLen, carHalfWid)
        }
      });

      // Nóc tàu 3D mang màu tuyến đặc trưng (28m -> 32m)
      crownFeatures.push({
        type: 'Feature',
        properties: {
          id: `${tr.id}-r${c}`,
          color: c === 0 ? '#F5B82E' : tr.color,
          base: 28,
          height: 32.5
        },
        geometry: {
          type: 'Polygon',
          coordinates: buildOrientedBox(
            coord,
            bearing,
            carHalfLen * 0.92,
            carHalfWid * 0.72
          )
        }
      });
    }
  }

  return {
    train3DBodyFC: { type: 'FeatureCollection', features: bodyFeatures },
    train3DCrownFC: { type: 'FeatureCollection', features: crownFeatures },
    trainMarkersFC: { type: 'FeatureCollection', features: markerPoints }
  };
}
