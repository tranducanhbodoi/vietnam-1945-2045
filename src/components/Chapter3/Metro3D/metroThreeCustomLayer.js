import * as THREE from 'three';
import * as maplibregl from 'maplibre-gl';
import {
  ALL_STATIONS,
  COLORS,
  COMBINED_HXH_METERS,
  DEPOT_HOI_AN_COORD,
  DRAGON_BRIDGE_COORD,
  LRT2_BEACH_SPUR,
  LRT2_SAMPLER,
  MRT2_HXH_PROGRESS,
  MRT2_SAMPLER,
  STATION_NODES,
  TRAN_THI_LY_BRIDGE_COORD,
  bearingDegrees,
  getRouteSampler
} from './metroData';

// Gốc tọa độ Mercator đặt tại trung tâm hành lang Đà Nẵng - Hội An
const ORIGIN_LNG_LAT = [108.255, 16.0];
const RAIL_ALT_MRT = 18.0; // Cầu cạn MRT2 cao 18m nổi bật rõ nét
const RAIL_ALT_LRT = 15.6;

// Bảng màu bão hòa cao cấp đồng bộ E-magazine
const HERO_COLORS = {
  crimson: '#A30000',
  crimsonDeep: '#6B0000',
  gold: '#FBBF24',
  goldHot: '#FEF08A',
  cockpit: '#09090B',
  windowGlow: '#FDE68A',
  viaductDark: '#27272A',
  viaductPier: '#1D1D21',
  mrtLed: '#FF6B00',
  lrtLed: '#A855F7'
};

// =========================================================================
// CANVASTEXTURE CAO CẤP: PHẢN CHIẾU STUDIO SKY, CỬA SỔ TÀU & ÁNH SÁNG MỀM
// =========================================================================

// Môi trường phản chiếu Studio Golden-Hour (làm kim loại, kính vòm & sơn bóng bắt sáng rực rỡ)
function createStudioEnvTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  // Nền trời hoàng hôn kiến trúc từ thiên đỉnh xanh trầm -> đường chân trời vàng ấm -> mặt đất tối
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0.0, '#1B3152');
  grad.addColorStop(0.28, '#4E6B8F');
  grad.addColorStop(0.47, '#FFE6B8');
  grad.addColorStop(0.52, '#FFF5DC');
  grad.addColorStop(0.58, '#4D3B32');
  grad.addColorStop(1.0, '#181617');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 128);

  // Điểm sáng mặt trời mềm phản chiếu lên kính lái, mái vòm & thân tàu bóng
  const sun = ctx.createRadialGradient(184, 52, 2, 184, 52, 34);
  sun.addColorStop(0, 'rgba(255,255,245,1)');
  sun.addColorStop(0.35, 'rgba(255,232,175,0.75)');
  sun.addColorStop(1, 'rgba(255,210,140,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(140, 15, 90, 80);

  // Dải sáng phụ tạo highlight sắc nét trên vòm kính & ray thép
  const rim = ctx.createRadialGradient(64, 48, 2, 64, 48, 28);
  rim.addColorStop(0, 'rgba(186,230,253,0.85)');
  rim.addColorStop(1, 'rgba(186,230,253,0)');
  ctx.fillStyle = rim;
  ctx.fillRect(30, 15, 70, 68);

  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Họa tiết dải cửa sổ khoang hành khách tàu Metro (chia ô cửa sáng đèn ấm & khoang cửa lên xuống)
function createTrainWindowTextures() {
  const w = 512;
  const h = 64;
  const diffCanvas = document.createElement('canvas');
  diffCanvas.width = w;
  diffCanvas.height = h;
  const ctx = diffCanvas.getContext('2d');

  const emCanvas = document.createElement('canvas');
  emCanvas.width = w;
  emCanvas.height = h;
  const ectx = emCanvas.getContext('2d');

  // Khung kính đen bóng chạy liên tục
  ctx.fillStyle = '#0B0C10';
  ctx.fillRect(0, 0, w, h);
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, w, h);

  // Vẽ 8 ô cửa sổ bo góc sáng đèn vàng ấm có chiều sâu trần/sàn khoang tàu
  const panes = 8;
  const margin = 10;
  const slotW = (w - margin * 2) / panes;
  for (let i = 0; i < panes; i++) {
    const x = margin + i * slotW + 5;
    const pw = slotW - 10;
    const isDoor = i === 2 || i === 5;

    const winGrad = ctx.createLinearGradient(0, 8, 0, h - 8);
    if (isDoor) {
      winGrad.addColorStop(0, '#FFF6D6');
      winGrad.addColorStop(0.5, '#FCD34D');
      winGrad.addColorStop(1, '#B45309');
    } else {
      winGrad.addColorStop(0, '#FFFBEB');
      winGrad.addColorStop(0.45, '#FDE68A');
      winGrad.addColorStop(1, '#D97706');
    }

    ctx.fillStyle = winGrad;
    ctx.fillRect(x, 8, pw, h - 16);

    // Dải đèn trần nội thất sáng rõ trên emissiveMap
    const emGrad = ectx.createLinearGradient(0, 8, 0, h - 8);
    emGrad.addColorStop(0, '#FFFBEB');
    emGrad.addColorStop(0.55, '#FDE68A');
    emGrad.addColorStop(1, '#92400E');
    ectx.fillStyle = emGrad;
    ectx.fillRect(x, 8, pw, h - 16);

    // Đường phản chiếu xiên nhẹ trên mặt kính
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.beginPath();
    ctx.moveTo(x + 4, 8);
    ctx.lineTo(x + 14, 8);
    ctx.lineTo(x + 6, h - 8);
    ctx.lineTo(x, h - 8);
    ctx.closePath();
    ctx.fill();
  }

  const map = new THREE.CanvasTexture(diffCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const emissiveMap = new THREE.CanvasTexture(emCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  return { map, emissiveMap };
}

// Bóng mềm hình tròn (Ambient Occlusion) đặt dưới chân tòa nhà & tán cây để tăng chiều sâu 3D
function createSoftShadowTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 4, 32, 32, 30);
  g.addColorStop(0.0, 'rgba(0,0,0,0.48)');
  g.addColorStop(0.55, 'rgba(0,0,0,0.22)');
  g.addColorStop(1.0, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

// Gradient dọc mượt cho cột sáng Beacon tại tâm nhà ga
function createBeaconAlphaTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, 'rgba(255,255,255,0)');
  grad.addColorStop(0.52, 'rgba(255,255,255,0.26)');
  grad.addColorStop(0.86, 'rgba(255,255,255,0.8)');
  grad.addColorStop(1, 'rgba(255,255,255,1)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 256);
  return new THREE.CanvasTexture(canvas);
}

// Gradient mềm cho 2 chùm đèn pha LED trắng (mờ dần tự nhiên không lộ cạnh nón cứng)
function createHeadlightBeamAlphaTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  // Đỉnh chóp ở trên (gần đèn pha) sáng rõ -> mở rộng xuống đáy mờ dần về 0
  grad.addColorStop(0.0, 'rgba(255,255,255,0.95)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.45)');
  grad.addColorStop(0.75, 'rgba(255,255,255,0.12)');
  grad.addColorStop(1.0, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 128);
  return new THREE.CanvasTexture(canvas);
}

// =========================================================================
// HÌNH HỌC CẦU CẠN 3D DẦM BÊ TÔNG DÀY DẶN CÓ LAN CAN 2 BÊN (CHUẨN CCW)
// =========================================================================

function buildViaductWithParapetsGeometry(points, width, height) {
  const n = points.length;
  if (n < 2) return new THREE.BufferGeometry();

  const hw = width * 0.5;
  const parapetW = 1.25;
  const parapetH = 1.45;

  const positions = [];
  const normals = [];
  const indices = [];

  const up = new THREE.Vector3(0, 1, 0);
  const tangent = new THREE.Vector3();
  const side = new THREE.Vector3();

  const rings = [];
  for (let i = 0; i < n; i++) {
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(n - 1, i + 1)];
    tangent.subVectors(next, prev).normalize();
    side.crossVectors(up, tangent).normalize();
    if (side.lengthSq() < 0.001) side.set(1, 0, 0);

    const p = points[i];
    const mk = (offsetSide, offsetY) =>
      new THREE.Vector3(
        p.x + side.x * offsetSide,
        p.y + offsetY,
        p.z + side.z * offsetSide
      );

    rings.push({
      sx: side.x,
      sz: side.z,
      lBot: mk(-hw, -height),
      lTopOuter: mk(-hw, parapetH),
      lTopInner: mk(-hw + parapetW, parapetH),
      lDeck: mk(-hw + parapetW, 0),
      rDeck: mk(hw - parapetW, 0),
      rTopInner: mk(hw - parapetW, parapetH),
      rTopOuter: mk(hw, parapetH),
      rBot: mk(hw, -height)
    });
  }

  const addQuad = (a, b, c, d, nx, ny, nz) => {
    const base = positions.length / 3;
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, d.x, d.y, d.z);
    for (let k = 0; k < 4; k++) normals.push(nx, ny, nz);
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };

  for (let i = 0; i < n - 1; i++) {
    const A = rings[i];
    const B = rings[i + 1];
    const sx = A.sx;
    const sz = A.sz;

    addQuad(A.lBot, B.lBot, B.lTopOuter, A.lTopOuter, -sx, 0, -sz);
    addQuad(A.lTopOuter, B.lTopOuter, B.lTopInner, A.lTopInner, 0, 1, 0);
    addQuad(A.lTopInner, B.lTopInner, B.lDeck, A.lDeck, sx, 0, sz);
    addQuad(A.lDeck, B.lDeck, B.rDeck, A.rDeck, 0, 1, 0);
    addQuad(A.rDeck, B.rDeck, B.rTopInner, A.rTopInner, -sx, 0, -sz);
    addQuad(A.rTopInner, B.rTopInner, B.rTopOuter, A.rTopOuter, 0, 1, 0);
    addQuad(A.rTopOuter, B.rTopOuter, B.rBot, A.rBot, sx, 0, sz);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setIndex(indices);
  return geo;
}

function buildOffsetCurvePoints(points, sideOffset, yOffset) {
  const up = new THREE.Vector3(0, 1, 0);
  const tangent = new THREE.Vector3();
  const side = new THREE.Vector3();
  return points.map((p, i) => {
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(points.length - 1, i + 1)];
    tangent.subVectors(next, prev).normalize();
    side.crossVectors(up, tangent).normalize();
    if (side.lengthSq() < 0.001) side.set(1, 0, 0);
    return new THREE.Vector3(
      p.x + side.x * sideOffset,
      p.y + yOffset,
      p.z + side.z * sideOffset
    );
  });
}

// =========================================================================
// ĐOÀN TÀU METRO 3D KHÍ ĐỘNG HỌC (MŨI VUỐT CONG EXTRUDE + KÍNH PHẢN CHIẾU + PANTOGRAPH)
// =========================================================================

function createBulletNoseGeometry(width) {
  // Mặt cắt dọc mũi tàu Shinkansen: u = tiến về trước (+Z), v = cao độ (+Y)
  const shape = new THREE.Shape();
  shape.moveTo(0, 1.0);
  shape.lineTo(4.75, 1.08);
  shape.quadraticCurveTo(5.45, 1.38, 5.15, 2.02);
  shape.quadraticCurveTo(3.95, 3.25, 2.25, 4.18);
  shape.quadraticCurveTo(1.15, 4.55, 0, 4.58);
  shape.closePath();

  const depth = width * 0.88;
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.28,
    bevelSize: 0.16,
    bevelSegments: 3,
    curveSegments: 10
  });
  geo.translate(0, 0, -depth * 0.5);
  // Xoay -90 độ quanh trục Y để +u thành +Z (hướng về trước) và depth trải dọc trục X
  geo.rotateY(-Math.PI / 2);
  return geo;
}

function createWindshieldGeometry(width) {
  const shape = new THREE.Shape();
  shape.moveTo(0.85, 2.52);
  shape.lineTo(3.82, 2.38);
  shape.quadraticCurveTo(3.05, 3.42, 1.68, 4.05);
  shape.lineTo(0.85, 4.08);
  shape.closePath();

  const depth = width * 0.82;
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.16,
    bevelSize: 0.08,
    bevelSegments: 2,
    curveSegments: 8
  });
  geo.translate(0, 0, -depth * 0.5);
  geo.rotateY(-Math.PI / 2);
  return geo;
}

function createHeroMetroCarMesh(isLead, isTail, isMiddle, sharedMats, noseGeo, windshieldGeo) {
  const group = new THREE.Group();
  const len = 23.0;
  const w = 4.6;
  const h = 4.6;

  // Khung gầm khí động học & 2 cụm giá chuyển hướng (bogie) có bánh thép
  const chassis = new THREE.Mesh(
    new THREE.BoxGeometry(w * 0.92, 0.96, len * 0.96),
    sharedMats.cockpit
  );
  chassis.position.y = 0.65;
  group.add(chassis);

  const bogieGeo = new THREE.BoxGeometry(w * 0.84, 0.72, 3.8);
  [-6.8, 6.8].forEach((bz) => {
    const bogie = new THREE.Mesh(bogieGeo, sharedMats.viaductPier);
    bogie.position.set(0, 0.36, bz);
    group.add(bogie);
  });

  // Thân chính đỏ cờ bóng ánh kim #A30000
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(w, h * 0.68, len * 0.96),
    sharedMats.crimson
  );
  body.position.y = 2.55;
  group.add(body);

  // Dải cửa sổ khoang hành khách với CanvasTexture từng ô kính sáng đèn vàng ấm
  const windowBand = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.14, 1.4, len * 0.88),
    sharedMats.trainWindow
  );
  windowBand.position.y = 3.0;
  group.add(windowBand);

  // Dải viền vàng kim sáng #FBBF24 chạy dọc eo tàu + đường chỉ viền mái
  const goldStripe = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.2, 0.42, len * 0.98),
    sharedMats.gold
  );
  goldStripe.position.y = 1.88;
  group.add(goldStripe);

  const goldTopTrim = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.14, 0.22, len * 0.96),
    sharedMats.gold
  );
  goldTopTrim.position.y = 3.92;
  group.add(goldTopTrim);

  // Mái bo khí động học màu ngà kem cong vòm lên trên (+Y)
  const roof = new THREE.Mesh(
    new THREE.CylinderGeometry(w * 0.48, w * 0.5, len * 0.94, 12, 1, false, -Math.PI * 0.5, Math.PI),
    sharedMats.ivoryRoof
  );
  roof.rotation.x = -Math.PI / 2;
  roof.position.y = 4.02;
  roof.scale.set(1, 1, 0.28);
  group.add(roof);

  const ac1 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.54, 0.42, 4.6), sharedMats.cockpit);
  ac1.position.set(0, 4.68, 5.2);
  group.add(ac1);

  const ac2 = ac1.clone();
  ac2.position.z = -5.2;
  group.add(ac2);

  // Bộ cần tiếp điện (Pantograph) gấp chữ Z trên nóc toa giữa
  if (isMiddle) {
    const pantoGroup = new THREE.Group();
    pantoGroup.position.set(0, 4.72, 0);
    const arm1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 2.4), sharedMats.gold);
    arm1.position.set(0, 0.42, 0.6);
    arm1.rotation.x = -0.38;
    pantoGroup.add(arm1);

    const arm2 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 2.4), sharedMats.gold);
    arm2.position.set(0, 1.05, 0.6);
    arm2.rotation.x = 0.38;
    pantoGroup.add(arm2);

    const collector = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 0.32), sharedMats.railSteel);
    collector.position.set(0, 1.48, -0.35);
    pantoGroup.add(collector);
    group.add(pantoGroup);
  }

  // Đầu tàu vuốt cong khí động học (ExtrudeGeometry mượt mà)
  const addNose = (dir) => {
    const noseGroup = new THREE.Group();
    noseGroup.position.z = dir * (len * 0.47);
    if (dir < 0) noseGroup.rotation.y = Math.PI;

    const sculptedNose = new THREE.Mesh(noseGeo, sharedMats.crimson);
    noseGroup.add(sculptedNose);

    const curvedGlass = new THREE.Mesh(windshieldGeo, sharedMats.cockpit);
    noseGroup.add(curvedGlass);

    // Mũi cản vàng kim #FBBF24
    const splitter = new THREE.Mesh(
      new THREE.BoxGeometry(w * 0.88, 0.38, 1.6),
      sharedMats.gold
    );
    splitter.position.set(0, 1.16, 4.42);
    noseGroup.add(splitter);

    // Dải LED biển hiển thị tuyến sáng vàng phía trên kính lái
    const destDisplay = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.26, 0.25),
      sharedMats.stationFloorGlow
    );
    destDisplay.position.set(0, 4.02, 1.72);
    destDisplay.rotation.x = -0.35;
    noseGroup.add(destDisplay);

    const lampMat = dir > 0 ? sharedMats.headlight : sharedMats.taillight;
    const lampL = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.42, 0.48), lampMat);
    lampL.position.set(-1.38, 1.66, 4.92);
    noseGroup.add(lampL);

    const lampR = lampL.clone();
    lampR.position.x = 1.38;
    noseGroup.add(lampR);

    // 2 chùm đèn pha LED trắng mờ dần mềm mại rọi dọc đường ray (+Z)
    if (dir > 0) {
      const beamGeo = new THREE.ConeGeometry(4.4, 32, 16, 1, true);
      beamGeo.translate(0, -16, 0);
      beamGeo.rotateX(-Math.PI / 2);

      const beamL = new THREE.Mesh(beamGeo, sharedMats.headlightBeam);
      beamL.position.set(-1.38, 1.62, 5.05);
      beamL.rotation.x = 0.05;
      noseGroup.add(beamL);

      const beamR = new THREE.Mesh(beamGeo, sharedMats.headlightBeam);
      beamR.position.set(1.38, 1.62, 5.05);
      beamR.rotation.x = 0.05;
      noseGroup.add(beamR);
    }

    group.add(noseGroup);
  };

  if (isLead) addNose(1);
  if (isTail) addNose(-1);

  if (!isTail) {
    const coupler = new THREE.Mesh(
      new THREE.BoxGeometry(w * 0.72, h * 0.62, 2.4),
      sharedMats.cockpit
    );
    coupler.position.set(0, 2.48, -len * 0.51);
    group.add(coupler);
  }

  group.traverse((obj) => {
    obj.frustumCulled = false;
  });
  return group;
}

// =========================================================================
// NHÀ GA 3D PHÓNG LỚN 2.2x: MÁI VÒM KÍNH PHẢN CHIẾU + CỔNG VÀNG + ĐÈN TRẦN/SÀN
// =========================================================================

function createGrandStationMesh(station, bearingDeg, sharedMats) {
  const group = new THREE.Group();
  const isInterchange = station.line === 'INTERCHANGE';
  const isLrt = station.line === 'LRT2';

  const stationLen = isInterchange ? 152 : 114;
  const stationW = isInterchange ? 48 : 38;
  const railY = isLrt ? RAIL_ALT_LRT : RAIL_ALT_MRT;

  // Đổ bóng mềm chân nhà ga giúp công trình bám chắc xuống nền bản đồ
  const groundShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(stationW * 1.18, stationLen * 1.06),
    sharedMats.groundShadow
  );
  groundShadow.rotation.x = -Math.PI / 2;
  groundShadow.position.y = 0.5;
  group.add(groundShadow);

  // Sàn chờ bê tông kiến trúc
  const platform = new THREE.Mesh(
    new THREE.BoxGeometry(stationW, 3.2, stationLen),
    sharedMats.viaductDark
  );
  platform.position.y = railY - 1.2;
  group.add(platform);

  // Dải đèn LED sàn ke ga phát sáng rực rỡ
  const floorLightGeo = new THREE.BoxGeometry(2.3, 0.45, stationLen * 0.92);
  const floorLightL = new THREE.Mesh(floorLightGeo, sharedMats.stationFloorGlow);
  floorLightL.position.set(-stationW * 0.36, railY + 0.65, 0);
  group.add(floorLightL);

  const floorLightR = floorLightL.clone();
  floorLightR.position.x = stationW * 0.36;
  group.add(floorLightR);

  // Thành lan can nhà ga đỏ cờ #A30000 + viền vàng kim #FBBF24
  const trimL = new THREE.Mesh(
    new THREE.BoxGeometry(1.45, 2.3, stationLen + 1.0),
    sharedMats.crimson
  );
  trimL.position.set(-stationW * 0.5, railY + 1.25, 0);
  group.add(trimL);

  const trimR = trimL.clone();
  trimR.position.x = stationW * 0.5;
  group.add(trimR);

  const goldEdgeL = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.8, stationLen + 1.5),
    sharedMats.gold
  );
  goldEdgeL.position.set(-stationW * 0.5 - 0.48, railY + 2.5, 0);
  group.add(goldEdgeL);

  const goldEdgeR = goldEdgeL.clone();
  goldEdgeR.position.x = stationW * 0.5 + 0.48;
  group.add(goldEdgeR);

  // Mái vòm kính cong phản chiếu bầu trời
  const canopyRadius = stationW * 0.56;
  const canopyScaleY = 0.84;
  const canopyGeo = new THREE.CylinderGeometry(
    canopyRadius,
    canopyRadius,
    stationLen * 0.9,
    24,
    1,
    true,
    -Math.PI * 0.42,
    Math.PI * 0.84
  );
  canopyGeo.rotateX(Math.PI / 2);
  const canopy = new THREE.Mesh(canopyGeo, sharedMats.glassCanopy);
  canopy.position.y = railY + 6.2;
  canopy.scale.set(1, canopyScaleY, 1);
  group.add(canopy);

  // Khung sườn vòm thép đỏ cờ + dải đèn trần LED ấm bên trong mái vòm
  const ribCount = isInterchange ? 9 : 7;
  const ribGeo = new THREE.TorusGeometry(canopyRadius + 0.24, 1.08, 8, 24, Math.PI * 0.84);
  for (let i = 0; i < ribCount; i++) {
    const z = -stationLen * 0.43 + (i / (ribCount - 1)) * (stationLen * 0.86);
    const rib = new THREE.Mesh(ribGeo, sharedMats.crimson);
    rib.position.set(0, railY + 6.25, z);
    rib.rotation.z = Math.PI * 0.08;
    rib.scale.set(1, canopyScaleY, 1);
    group.add(rib);
  }

  // Thanh đèn LED trần chiếu sáng nội thất vòm ga
  const ceilingLight = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.55, stationLen * 0.86),
    sharedMats.stationFloorGlow
  );
  ceilingLight.position.set(0, railY + 5.1 + canopyRadius * canopyScaleY, 0);
  group.add(ceilingLight);

  // Hai cổng vòm đầu ga nẹp vàng kim #FBBF24 bắt sáng rực rỡ
  const endArchGeo = new THREE.TorusGeometry(canopyRadius + 0.55, 0.82, 8, 24, Math.PI * 0.84);
  [-stationLen * 0.45, stationLen * 0.45].forEach((zPos) => {
    const arch = new THREE.Mesh(endArchGeo, sharedMats.gold);
    arch.position.set(0, railY + 6.25, zPos);
    arch.rotation.z = Math.PI * 0.08;
    arch.scale.set(1, canopyScaleY, 1);
    group.add(arch);
  });

  // Sống mái vàng kim
  const ridge = new THREE.Mesh(
    new THREE.BoxGeometry(2.0, 1.1, stationLen * 0.92),
    sharedMats.gold
  );
  ridge.position.set(0, railY + 6.3 + canopyRadius * canopyScaleY, 0);
  group.add(ridge);

  // Hệ cột nâng đỡ có cổ cột viền vàng
  const pillarGeo = new THREE.BoxGeometry(7.2, railY - 1.5, 10.5);
  const collarGeo = new THREE.BoxGeometry(7.8, 1.0, 11.1);
  [-stationLen * 0.34, stationLen * 0.34].forEach((zPos) => {
    const pillar = new THREE.Mesh(pillarGeo, sharedMats.viaductPier);
    pillar.position.set(0, (railY - 1.5) * 0.5, zPos);
    group.add(pillar);

    const collar = new THREE.Mesh(collarGeo, sharedMats.gold);
    collar.position.set(0, railY - 2.6, zPos);
    group.add(collar);
  });

  group.rotation.y = Math.PI - (bearingDeg * Math.PI) / 180;
  group.traverse((obj) => {
    obj.frustumCulled = false;
  });
  return group;
}

// =========================================================================
// CẦU RỒNG 3D (5 NHỊP THÉP VÀNG KIM + DÂY TREO + ĐẦU RỒNG ÁNH LỬA HƯỚNG BIỂN)
// =========================================================================

function createDragonBridgeMesh(sharedMats) {
  const group = new THREE.Group();
  const bridgeLen = 660;
  const deckW = 36;
  const deckY = 13.5;

  const deck = new THREE.Mesh(new THREE.BoxGeometry(bridgeLen, 3.8, deckW), sharedMats.viaductDark);
  deck.position.y = deckY;
  group.add(deck);

  const asphalt = new THREE.Mesh(
    new THREE.BoxGeometry(bridgeLen - 4, 0.5, deckW - 4),
    sharedMats.cockpit
  );
  asphalt.position.y = deckY + 2.05;
  group.add(asphalt);

  const ledGeo = new THREE.BoxGeometry(bridgeLen, 1.25, 1.5);
  const ledN = new THREE.Mesh(ledGeo, sharedMats.dragonLed);
  ledN.position.set(0, deckY + 1.85, -deckW * 0.5);
  group.add(ledN);

  const ledS = ledN.clone();
  ledS.position.z = deckW * 0.5;
  group.add(ledS);

  const pierGeo = new THREE.BoxGeometry(11.5, deckY + 2, deckW * 0.78);
  for (let i = 0; i < 6; i++) {
    const x = -bridgeLen * 0.42 + (i / 5) * (bridgeLen * 0.84);
    const pier = new THREE.Mesh(pierGeo, sharedMats.viaductPier);
    pier.position.set(x, (deckY + 2) * 0.5 - 2, 0);
    group.add(pier);
  }

  const wavePtsCenter = [];
  const wavePtsLeft = [];
  const wavePtsRight = [];
  const samples = 96;
  const archSpan = bridgeLen * 0.84;

  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = -archSpan * 0.5 + t * archSpan;
    const envelope = Math.sin(t * Math.PI);
    const wave = Math.abs(Math.sin(t * Math.PI * 5));
    const y = deckY + 3.8 + wave * (16 + envelope * 22);
    const zSway = Math.sin(t * Math.PI * 5) * 2.4;
    wavePtsCenter.push(new THREE.Vector3(x, y + 1.8, zSway));
    wavePtsLeft.push(new THREE.Vector3(x, y, zSway - 2.9));
    wavePtsRight.push(new THREE.Vector3(x, y, zSway + 2.9));
  }

  group.add(
    new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wavePtsCenter), 96, 1.9, 8, false),
      sharedMats.dragonGold
    ),
    new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wavePtsLeft), 96, 1.38, 7, false),
      sharedMats.dragonGold
    ),
    new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wavePtsRight), 96, 1.38, 7, false),
      sharedMats.dragonGold
    )
  );

  // Dây treo thép thẳng đứng nối 5 nhịp vòm thân rồng xuống mặt cầu
  const ringGeo = new THREE.TorusGeometry(3.15, 0.54, 6, 10);
  const suspenderGeo = new THREE.CylinderGeometry(0.32, 0.32, 1, 5);
  for (let i = 4; i < samples - 3; i += 4) {
    const p = wavePtsCenter[i];
    const ring = new THREE.Mesh(ringGeo, sharedMats.dragonGold);
    ring.position.set(p.x, p.y - 0.8, p.z);
    ring.rotation.y = Math.PI / 2;
    group.add(ring);

    const dropH = p.y - (deckY + 2.0);
    if (dropH > 5) {
      const cable = new THREE.Mesh(suspenderGeo, sharedMats.railSteel);
      cable.position.set(p.x, deckY + 2.0 + dropH * 0.5, p.z);
      cable.scale.set(1, dropH, 1);
      group.add(cable);
    }
  }

  // Đầu Rồng vàng kim bờ Đông + vầng sáng lửa rồng uy phong
  const headGroup = new THREE.Group();
  headGroup.position.set(archSpan * 0.5 + 8, deckY + 17.0, 0);

  const neck = new THREE.Mesh(new THREE.BoxGeometry(17.5, 8.2, 8.8), sharedMats.dragonGold);
  neck.position.set(-7, -3.5, 0);
  neck.rotation.z = 0.42;
  headGroup.add(neck);

  const skull = new THREE.Mesh(new THREE.BoxGeometry(18.8, 8.5, 11.4), sharedMats.dragonGold);
  skull.position.set(5, 2.5, 0);
  headGroup.add(skull);

  const snout = new THREE.Mesh(new THREE.BoxGeometry(12.2, 5.2, 8.8), sharedMats.dragonGold);
  snout.position.set(16.8, 1.2, 0);
  headGroup.add(snout);

  const jaw = new THREE.Mesh(new THREE.BoxGeometry(13.0, 3.4, 8.0), sharedMats.dragonGold);
  jaw.position.set(13.8, -3.5, 0);
  jaw.rotation.z = -0.2;
  headGroup.add(jaw);

  const hornGeo = new THREE.ConeGeometry(2.1, 15.5, 6);
  const hornL = new THREE.Mesh(hornGeo, sharedMats.dragonGold);
  hornL.position.set(1, 10.4, -3.9);
  hornL.rotation.z = 0.65;
  headGroup.add(hornL);

  const hornR = hornL.clone();
  hornR.position.z = 3.9;
  headGroup.add(hornR);

  // Mào rồng vươn dọc sống cổ
  const crestGeo = new THREE.ConeGeometry(1.5, 9.5, 5);
  [-5, 0, 5].forEach((cx, idx) => {
    const sp = new THREE.Mesh(crestGeo, sharedMats.dragonGold);
    sp.position.set(cx, 7.2 + idx * 0.4, 0);
    sp.rotation.z = 0.52;
    headGroup.add(sp);
  });

  // Đôi mắt đỏ rực & ngọc lửa ấm trong miệng rồng
  const eyeGeo = new THREE.SphereGeometry(1.5, 8, 8);
  const eyeL = new THREE.Mesh(eyeGeo, sharedMats.crimsonGlow);
  eyeL.position.set(10.2, 4.1, -5.7);
  headGroup.add(eyeL);

  const eyeR = eyeL.clone();
  eyeR.position.z = 5.7;
  headGroup.add(eyeR);

  const mouthGlow = new THREE.Mesh(
    new THREE.SphereGeometry(3.2, 12, 12),
    sharedMats.dragonFireGlow
  );
  mouthGlow.position.set(19.5, -1.0, 0);
  headGroup.add(mouthGlow);

  group.add(headGroup);

  const tail = new THREE.Mesh(new THREE.ConeGeometry(6.2, 20.5, 6), sharedMats.dragonGold);
  tail.position.set(-archSpan * 0.5 - 6, deckY + 10.0, 0);
  tail.rotation.z = 0.55;
  group.add(tail);

  group.rotation.y = -0.12;
  group.traverse((obj) => {
    obj.frustumCulled = false;
  });
  return group;
}

// =========================================================================
// CẦU TRẦN THỊ LÝ 3D: THÁP DÂY VĂNG CÁNH BUỒM NGHIÊNG 12° (TRÊN HÀNH LANG LRT2)
// =========================================================================

function createTranThiLyBridgeMesh(sharedMats) {
  const group = new THREE.Group();
  const bridgeLen = 620;
  const deckW = 34;
  const deckY = 10.6;

  // Mặt cầu bắc qua Sông Hàn (nằm gọn dưới cao độ cầu cạn LRT2 15.6m)
  const deck = new THREE.Mesh(new THREE.BoxGeometry(bridgeLen, 3.0, deckW), sharedMats.viaductDark);
  deck.position.y = deckY;
  group.add(deck);

  const ledGeo = new THREE.BoxGeometry(bridgeLen, 0.9, 1.2);
  const ledN = new THREE.Mesh(ledGeo, sharedMats.lrtGlowLed);
  ledN.position.set(0, deckY + 1.5, -deckW * 0.5);
  group.add(ledN);

  const ledS = ledN.clone();
  ledS.position.z = deckW * 0.5;
  group.add(ledS);

  // Trụ tháp chữ Y ngược nghiêng 12° cao 145m biểu tượng cánh buồm ra khơi
  const towerBaseX = -45;
  const topPoint = new THREE.Vector3(towerBaseX - 30, 145, 0);
  const leftFoot = new THREE.Vector3(towerBaseX, 0, -24);
  const rightFoot = new THREE.Vector3(towerBaseX, 0, 24);
  const joinPoint = new THREE.Vector3(towerBaseX - 18, 84, 0);

  const addBeam = (pA, pB, rBot, rTop, mat) => {
    const dir = new THREE.Vector3().subVectors(pB, pA);
    const len = dir.length();
    const mid = new THREE.Vector3().addVectors(pA, pB).multiplyScalar(0.5);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, len, 10), mat);
    mesh.position.copy(mid);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    group.add(mesh);
  };

  // Hai chân tháp mở rộng để tuyến LRT2 lướt xuyên qua giữa vòm tháp
  addBeam(leftFoot, joinPoint, 4.6, 3.6, sharedMats.ivoryRoof);
  addBeam(rightFoot, joinPoint, 4.6, 3.6, sharedMats.ivoryRoof);
  // Thân đỉnh tháp nghiêng cánh buồm + chóp vàng kim
  addBeam(joinPoint, topPoint, 4.2, 2.2, sharedMats.ivoryRoof);
  addBeam(
    new THREE.Vector3(topPoint.x, topPoint.y - 12, 0),
    new THREE.Vector3(topPoint.x - 3, topPoint.y + 8, 0),
    2.4,
    0.8,
    sharedMats.gold
  );

  // 24 dây văng thép sáng quạt rộng hai bên bờ Sông Hàn
  const cableAnchorsEast = [18, 48, 82, 118, 156, 194, 232, 268];
  const cableAnchorsWest = [-105, -145, -185, -225];
  cableAnchorsEast.forEach((ax, idx) => {
    const anchorTop = new THREE.Vector3().lerpVectors(joinPoint, topPoint, 0.28 + idx * 0.09);
    addBeam(anchorTop, new THREE.Vector3(ax, deckY + 1.5, -deckW * 0.44), 0.34, 0.34, sharedMats.railSteel);
    addBeam(anchorTop, new THREE.Vector3(ax, deckY + 1.5, deckW * 0.44), 0.34, 0.34, sharedMats.railSteel);
  });
  cableAnchorsWest.forEach((ax, idx) => {
    const anchorTop = new THREE.Vector3().lerpVectors(joinPoint, topPoint, 0.45 + idx * 0.16);
    addBeam(anchorTop, new THREE.Vector3(ax, deckY + 1.5, -deckW * 0.44), 0.38, 0.38, sharedMats.gold);
    addBeam(anchorTop, new THREE.Vector3(ax, deckY + 1.5, deckW * 0.44), 0.38, 0.38, sharedMats.gold);
  });

  group.rotation.y = -0.04;
  group.traverse((obj) => {
    obj.frustumCulled = false;
  });
  return group;
}

// =========================================================================
// KHU DEPOT HỘI AN 3D
// =========================================================================

function createDepotMesh(sharedMats) {
  const group = new THREE.Group();
  const pad = new THREE.Mesh(new THREE.BoxGeometry(148, 1.8, 102), sharedMats.viaductPier);
  pad.position.y = 0.9;
  group.add(pad);

  for (let i = -1; i <= 1; i++) {
    const hall = new THREE.Mesh(new THREE.BoxGeometry(110, 14, 24), sharedMats.viaductDark);
    hall.position.set(0, 8.2, i * 29);
    group.add(hall);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(114, 2.2, 25.6), sharedMats.crimson);
    roof.position.set(0, 15.8, i * 29);
    group.add(roof);

    const trim = new THREE.Mesh(new THREE.BoxGeometry(115, 0.95, 1.0), sharedMats.gold);
    trim.position.set(0, 14.6, i * 29 + 12.8);
    group.add(trim);
  }

  group.rotation.y = 0.72;
  group.traverse((obj) => {
    obj.frustumCulled = false;
  });
  return group;
}

// =========================================================================
// NHÀ GA SÂN BAY QUỐC TẾ ĐÀ NẴNG 3D (MÁI CONG CÁNH CHIM + ĐÀI KHÔNG LƯU + MÁY BAY)
// =========================================================================

function createAirportTerminalMesh(sharedMats) {
  const group = new THREE.Group();

  // Sân đỗ bê tông + bóng mềm chân công trình
  const apron = new THREE.Mesh(new THREE.BoxGeometry(190, 0.8, 120), sharedMats.viaductPier);
  apron.position.y = 0.4;
  group.add(apron);

  // Thân nhà ga kính hiện đại + mái vòm cong cánh chim biểu tượng Sân bay Đà Nẵng
  const hall = new THREE.Mesh(new THREE.BoxGeometry(132, 13, 38), sharedMats.todGlass);
  hall.position.set(0, 7.2, -16);
  group.add(hall);

  const roofArchGeo = new THREE.CylinderGeometry(
    24,
    24,
    140,
    18,
    1,
    false,
    -Math.PI * 0.42,
    Math.PI * 0.84
  );
  roofArchGeo.rotateX(-Math.PI / 2);
  roofArchGeo.rotateY(Math.PI / 2);
  const roofArch = new THREE.Mesh(roofArchGeo, sharedMats.ivoryRoof);
  roofArch.position.set(0, 12.6, -16);
  roofArch.scale.set(1, 0.32, 1);
  group.add(roofArch);

  // Dải viền vàng kim dọc mặt tiền sảnh nhà ga
  const fascia = new THREE.Mesh(new THREE.BoxGeometry(136, 1.1, 1.2), sharedMats.gold);
  fascia.position.set(0, 14.2, 3.2);
  group.add(fascia);

  // 3 ống lồng dẫn khách ra sân đỗ
  [-38, 0, 38].forEach((bx) => {
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(5.5, 4.2, 22), sharedMats.todConcrete);
    bridge.position.set(bx, 6.2, 13);
    group.add(bridge);
  });

  // Đài kiểm soát không lưu vươn cao (ATC Tower)
  const atcShaft = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 4.8, 42, 12), sharedMats.ivoryRoof);
  atcShaft.position.set(-76, 21.5, -24);
  group.add(atcShaft);

  const atcCab = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 5.4, 7.5, 12), sharedMats.todGlass);
  atcCab.position.set(-76, 44.5, -24);
  group.add(atcCab);

  const atcRoof = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 7.2, 1.8, 12), sharedMats.crimson);
  atcRoof.position.set(-76, 49.0, -24);
  group.add(atcRoof);

  // 2 mô hình máy bay thương mại 3D đỗ ngay trước ống lồng
  const createJet = (x, z, rotY) => {
    const jet = new THREE.Group();
    const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 1.9, 34, 10), sharedMats.ivoryRoof);
    fuselage.rotation.x = Math.PI / 2;
    fuselage.position.y = 4.2;
    jet.add(fuselage);

    const nose = new THREE.Mesh(new THREE.ConeGeometry(2.1, 6, 10), sharedMats.ivoryRoof);
    nose.rotation.x = Math.PI / 2;
    nose.position.set(0, 4.2, 20);
    jet.add(nose);

    const wing = new THREE.Mesh(new THREE.BoxGeometry(32, 0.7, 5.5), sharedMats.todPenthouse);
    wing.position.set(0, 3.8, 1.5);
    jet.add(wing);

    const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.7, 7.5, 5.2), sharedMats.crimson);
    tailFin.position.set(0, 8.2, -14.5);
    jet.add(tailFin);

    const hStab = new THREE.Mesh(new THREE.BoxGeometry(11, 0.5, 3.0), sharedMats.todPenthouse);
    hStab.position.set(0, 4.8, -14.8);
    jet.add(hStab);

    jet.position.set(x, 0, z);
    jet.rotation.y = rotY;
    return jet;
  };

  group.add(createJet(-32, 36, 0.25));
  group.add(createJet(34, 38, -0.22));

  group.rotation.y = 0.08;
  group.traverse((obj) => {
    obj.frustumCulled = false;
  });
  return group;
}

// =========================================================================
// CỤM PHỐ CỔ HỘI AN & DẢI ĐÈN LỒNG ĐỎ 3D TẠI GA CUỐI
// =========================================================================

function createHoiAnHeritageMesh(sharedMats) {
  const group = new THREE.Group();
  const houses = [
    { x: -34, z: -12, w: 18, d: 14, h: 10, rot: 0.06 },
    { x: -12, z: -14, w: 16, d: 13, h: 9.5, rot: -0.04 },
    { x: 10, z: -12, w: 20, d: 14, h: 11, rot: 0.05 },
    { x: 32, z: -10, w: 17, d: 13, h: 9.8, rot: -0.05 },
    { x: -24, z: 16, w: 17, d: 13, h: 9.2, rot: 0.03 },
    { x: 0, z: 18, w: 19, d: 14, h: 10.5, rot: -0.02 },
    { x: 24, z: 16, w: 16, d: 13, h: 9.5, rot: 0.04 }
  ];

  const roofGeo = new THREE.ConeGeometry(0.76, 1, 4);
  roofGeo.rotateY(Math.PI / 4);

  houses.forEach((b) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h * 0.72, b.d), sharedMats.hoiAnWall);
    wall.position.set(b.x, b.h * 0.36, b.z);
    wall.rotation.y = b.rot;
    group.add(wall);

    const roof = new THREE.Mesh(roofGeo, sharedMats.hoiAnRoof);
    roof.position.set(b.x, b.h * 0.72 + b.h * 0.24, b.z);
    roof.rotation.y = b.rot;
    roof.scale.set(b.w * 1.1, b.h * 0.48, b.d * 1.1);
    group.add(roof);
  });

  // Dải đèn lồng đỏ - vàng phát sáng giăng ngang tuyến phố đi bộ Hội An
  const lanternGeo = new THREE.SphereGeometry(1.5, 10, 10);
  for (let i = -3; i <= 3; i++) {
    const lantern = new THREE.Mesh(
      lanternGeo,
      i % 2 === 0 ? sharedMats.crimsonGlow : sharedMats.stationFloorGlow
    );
    lantern.position.set(i * 11, 10.5 - Math.abs(i) * 0.35, 2.5);
    group.add(lantern);
  }

  group.rotation.y = 0.28;
  group.traverse((obj) => {
    obj.frustumCulled = false;
  });
  return group;
}

// =========================================================================
// DU THUYỀN SÔNG HÀN 3D PHÁT SÁNG LƯỚT NHẸ GIỮA CẦU RỒNG & CẦU TRẦN THỊ LÝ
// =========================================================================

function createRiverCruiseBoatMesh(sharedMats) {
  const group = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.BoxGeometry(6.5, 2.2, 22), sharedMats.cockpit);
  hull.position.y = 1.1;
  group.add(hull);

  const bow = new THREE.Mesh(new THREE.ConeGeometry(3.8, 7.5, 4), sharedMats.cockpit);
  bow.rotation.x = Math.PI / 2;
  bow.rotation.y = Math.PI / 4;
  bow.position.set(0, 1.3, 14.2);
  group.add(bow);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.6, 13.5), sharedMats.ivoryRoof);
  cabin.position.set(0, 3.3, -0.5);
  group.add(cabin);

  const deckGlow = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.7, 14.2), sharedMats.stationFloorGlow);
  deckGlow.position.set(0, 3.5, -0.5);
  group.add(deckGlow);

  const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.45, 14.0), sharedMats.gold);
  roofTrim.position.set(0, 4.8, -0.5);
  group.add(roofTrim);

  group.traverse((obj) => {
    obj.frustumCulled = false;
  });
  return group;
}

// =========================================================================
// CỤM TÒA NHÀ KIẾN TRÚC TOD GIẬT TẦNG (PODIUM + TOWER + BĂNG KÍNH NGANG + PENTHOUSE)
// & CÂY XANH CÔNG VIÊN 3D TỐI GIẢN VEN SÔNG HÀN / QUẢNG TRƯỜNG GA
// =========================================================================

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getHanRiverCenterLng(lat) {
  if (lat >= 16.061) {
    const t = (lat - 16.061) / 0.027;
    return 108.2275 - t * 0.0022;
  }
  if (lat >= 16.048) {
    const t = (16.061 - lat) / 0.013;
    return 108.2275 + t * 0.0018;
  }
  const t = Math.max(0, (16.048 - lat) / 0.022);
  return 108.2293 + t * 0.0068;
}

function getCoastlineMaxLng(lat) {
  const pts = [
    [16.090, 108.2465],
    [16.062, 108.2458],
    [16.040, 108.2490],
    [16.013, 108.2585],
    [15.978, 108.2710]
  ];
  for (let i = 0; i < pts.length - 1; i++) {
    const [latA, lngA] = pts[i];
    const [latB, lngB] = pts[i + 1];
    if (lat <= latA && lat >= latB) {
      const t = (latA - lat) / (latA - latB);
      return lngA + (lngB - lngA) * t;
    }
  }
  return 108.246;
}

// Kiểm tra hành lang an toàn tuyệt đối (chừa >= 56m hai bên tim cầu cạn & tránh trục đường lớn, sông Hàn, biển)
function isSafeForTodPlacement(lng, lat, localPos, trackPointsLocal, stationLocals, minTrackDist = 56) {
  // 1. Tránh biển Đông
  if (lng > getCoastlineMaxLng(lat)) return false;

  // 2. Tránh lòng Sông Hàn
  if (lat > 16.020 && lat < 16.094) {
    const riverLng = getHanRiverCenterLng(lat);
    if (Math.abs(lng - riverLng) < 0.0048) return false;
  }

  // 3. Tránh các trục đại lộ ngang lớn tại 5 ga trọng điểm (Võ Văn Kiệt, Hồ Xuân Hương, Minh Mạng, Vương Thừa Vũ, Tiên Sơn)
  if (Math.abs(lat - 16.06138) < 0.00056 && lng > 108.228 && lng < 108.247) return false;
  if (Math.abs(lat - 16.03825) < 0.00048 && lng > 108.235 && lng < 108.252) return false;
  if (Math.abs(lat - 16.01575) < 0.00048 && lng > 108.244 && lng < 108.263) return false;
  if (Math.abs(lat - 16.08322) < 0.00044 && lng > 108.232 && lng < 108.248) return false;
  if (Math.abs(lat - 16.03060) < 0.00046 && lng > 108.233 && lng < 108.248) return false;

  // 4. Tránh đè lên nhà ga (chừa không gian quảng trường ga >= 112m)
  for (let i = 0; i < stationLocals.length; i++) {
    const dx = localPos.x - stationLocals[i].x;
    const dz = localPos.z - stationLocals[i].z;
    if (dx * dx + dz * dz < 112 * 112) return false;
  }

  // 5. Chừa hành lang an toàn hai bên tim tuyến cầu cạn (>= 56m)
  const minTrackSq = minTrackDist * minTrackDist;
  for (let i = 0; i < trackPointsLocal.length; i++) {
    const tp = trackPointsLocal[i];
    const dx = localPos.x - tp.x;
    const dz = localPos.z - tp.z;
    if (dx * dx + dz * dz < minTrackSq) return false;
  }

  return true;
}

function addTodArchitecturalMassingAndParks(
  scene,
  lngLatToLocal,
  trackPointsLocal,
  stationLocals,
  sharedMats
) {
  const rand = mulberry32(2030);
  const todSpecs = [
    { id: 'vuong-thua-vu', count: 10, minH: 26, maxH: 54 },
    { id: 'vo-van-kiet', count: 14, minH: 34, maxH: 76 },
    { id: 'ho-xuan-huong', count: 14, minH: 32, maxH: 72 },
    { id: 'nam-cau-tien-son', count: 10, minH: 24, maxH: 52 },
    { id: 'minh-mang', count: 10, minH: 22, maxH: 48 }
  ];

  const buildings = [];
  const placedXZ = [];

  todSpecs.forEach((spec) => {
    const st = STATION_NODES[spec.id];
    if (!st) return;
    const [stLng, stLat] = st.coord;
    const stLocal = lngLatToLocal(st.coord, 0);
    const latRad = (stLat * Math.PI) / 180;
    const mPerDegLat = 111320;
    const mPerDegLng = 111320 * Math.cos(latRad);

    let added = 0;
    let attempts = 0;
    while (added < spec.count && attempts < spec.count * 18) {
      attempts++;
      // Rải gọn đúng trong bán kính 120m-250m quanh nhà ga
      const angle = rand() * Math.PI * 2;
      const distM = 122 + rand() * 126;
      const lng = stLng + (Math.cos(angle) * distM) / mPerDegLng;
      const lat = stLat + (Math.sin(angle) * distM) / mPerDegLat;
      const pos = lngLatToLocal([lng, lat], 0);

      // Kiểm tra khoảng cách thực tế so với ga chủ
      const dSt = Math.hypot(pos.x - stLocal.x, pos.z - stLocal.z);
      if (dSt < 120 || dSt > 250) continue;

      if (!isSafeForTodPlacement(lng, lat, pos, trackPointsLocal, stationLocals, 58)) continue;

      let tooClose = false;
      for (let j = 0; j < placedXZ.length; j++) {
        const dx = pos.x - placedXZ[j][0];
        const dz = pos.z - placedXZ[j][1];
        if (dx * dx + dz * dz < 42 * 42) {
          tooClose = true;
          break;
        }
      }
      if (tooClose) continue;

      placedXZ.push([pos.x, pos.z]);

      const podW = 20 + rand() * 10;
      const podD = 18 + rand() * 9;
      const podH = 7.5 + rand() * 3.5;
      const towerH = spec.minH + Math.pow(rand(), 1.15) * (spec.maxH - spec.minH);
      const towerW = podW * (0.64 + rand() * 0.12);
      const towerD = podD * (0.64 + rand() * 0.12);
      const pentH = 4.2 + rand() * 2.8;
      // Canh hướng tòa nhà thẳng hàng theo ô phố đô thị
      const rot = (Math.floor(rand() * 4) * Math.PI) / 2 + (rand() - 0.5) * 0.12;

      buildings.push({
        x: pos.x,
        z: pos.z,
        rot,
        podW,
        podD,
        podH,
        towerW,
        towerD,
        towerH,
        pentH
      });
      added++;
    }
  });

  // Đếm tổng số băng kính ngang (horizontal glass bands) cho toàn bộ tòa nhà
  const glassBands = [];
  buildings.forEach((b) => {
    // 1 băng kính thương mại ở khối đế podium
    glassBands.push({
      x: b.x,
      y: b.podH * 0.55,
      z: b.z,
      w: b.podW + 0.35,
      h: b.podH * 0.42,
      d: b.podD + 0.35,
      rot: b.rot
    });
    // Các băng kính ngang đều đặn dọc thân tháp giật tầng (mỗi 4.6m 1 tầng)
    const floorStep = 4.6;
    const bandH = 2.15;
    for (let fy = b.podH + 2.4; fy < b.podH + b.towerH - 2.0; fy += floorStep) {
      glassBands.push({
        x: b.x,
        y: fy,
        z: b.z,
        w: b.towerW + 0.32,
        h: bandH,
        d: b.towerD + 0.32,
        rot: b.rot
      });
    }
  });

  const dummy = new THREE.Object3D();
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const shadowPlane = new THREE.PlaneGeometry(1, 1);
  shadowPlane.rotateX(-Math.PI / 2);

  if (buildings.length > 0) {
    const podiumInst = new THREE.InstancedMesh(unitBox, sharedMats.todConcrete, buildings.length);
    const towerInst = new THREE.InstancedMesh(unitBox, sharedMats.todConcrete, buildings.length);
    const pentInst = new THREE.InstancedMesh(unitBox, sharedMats.todPenthouse, buildings.length);
    const gardenInst = new THREE.InstancedMesh(unitBox, sharedMats.treeCanopy, buildings.length);
    const crownRimInst = new THREE.InstancedMesh(unitBox, sharedMats.gold, buildings.length);
    const bldgShadowInst = new THREE.InstancedMesh(shadowPlane, sharedMats.softShadow, buildings.length);
    const glassInst = new THREE.InstancedMesh(unitBox, sharedMats.todGlass, glassBands.length);

    [podiumInst, towerInst, pentInst, gardenInst, crownRimInst, bldgShadowInst, glassInst].forEach((m) => {
      m.frustumCulled = false;
    });

    // Sắc độ kiến trúc tinh tế thay đổi nhẹ giữa từng tòa nhà (không còn đơn điệu giống hệt nhau)
    const concreteTints = [
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#F5EFE5'),
      new THREE.Color('#ECEAE6'),
      new THREE.Color('#F7F1E3')
    ];

    buildings.forEach((b, i) => {
      const tint = concreteTints[i % concreteTints.length];

      // 0. Bóng mềm AO dưới chân tòa nhà giúp bám chắc vào mặt đất
      dummy.position.set(b.x, 0.35, b.z);
      dummy.rotation.set(0, b.rot, 0);
      dummy.scale.set(b.podW * 1.48, 1, b.podD * 1.48);
      dummy.updateMatrix();
      bldgShadowInst.setMatrixAt(i, dummy.matrix);

      // 1. Khối đế thương mại (Podium)
      dummy.position.set(b.x, b.podH * 0.5, b.z);
      dummy.rotation.set(0, b.rot, 0);
      dummy.scale.set(b.podW, b.podH, b.podD);
      dummy.updateMatrix();
      podiumInst.setMatrixAt(i, dummy.matrix);
      podiumInst.setColorAt(i, tint);

      // 1b. Sân vườn xanh nhiệt đới trên mái khối đế Podium
      dummy.position.set(b.x, b.podH + 0.35, b.z);
      dummy.scale.set(b.podW * 0.92, 0.7, b.podD * 0.92);
      dummy.updateMatrix();
      gardenInst.setMatrixAt(i, dummy.matrix);

      // 2. Thân tháp thu nhỏ giật tầng (Stepped Tower)
      dummy.position.set(b.x, b.podH + b.towerH * 0.5, b.z);
      dummy.scale.set(b.towerW, b.towerH, b.towerD);
      dummy.updateMatrix();
      towerInst.setMatrixAt(i, dummy.matrix);
      towerInst.setColorAt(i, tint);

      // 3. Khối kỹ thuật / Mái kính Penthouse trên đỉnh
      dummy.position.set(b.x, b.podH + b.towerH + b.pentH * 0.5, b.z);
      dummy.scale.set(b.towerW * 0.62, b.pentH, b.towerD * 0.62);
      dummy.updateMatrix();
      pentInst.setMatrixAt(i, dummy.matrix);

      // 4. Viền vương miện vàng kim mảnh trên đỉnh các tòa tháp cao tầng (>= 44m)
      if (b.towerH >= 44) {
        dummy.position.set(b.x, b.podH + b.towerH + 0.4, b.z);
        dummy.scale.set(b.towerW + 0.5, 0.75, b.towerD + 0.5);
      } else {
        dummy.position.set(b.x, -50, b.z);
        dummy.scale.set(0.01, 0.01, 0.01);
      }
      dummy.updateMatrix();
      crownRimInst.setMatrixAt(i, dummy.matrix);
    });

    glassBands.forEach((g, i) => {
      dummy.position.set(g.x, g.y, g.z);
      dummy.rotation.set(0, g.rot, 0);
      dummy.scale.set(g.w, g.h, g.d);
      dummy.updateMatrix();
      glassInst.setMatrixAt(i, dummy.matrix);
    });

    podiumInst.instanceMatrix.needsUpdate = true;
    towerInst.instanceMatrix.needsUpdate = true;
    pentInst.instanceMatrix.needsUpdate = true;
    gardenInst.instanceMatrix.needsUpdate = true;
    crownRimInst.instanceMatrix.needsUpdate = true;
    bldgShadowInst.instanceMatrix.needsUpdate = true;
    glassInst.instanceMatrix.needsUpdate = true;
    if (podiumInst.instanceColor) podiumInst.instanceColor.needsUpdate = true;
    if (towerInst.instanceColor) towerInst.instanceColor.needsUpdate = true;
    scene.add(bldgShadowInst, podiumInst, gardenInst, towerInst, pentInst, crownRimInst, glassInst);
  }

  // =========================================================================
  // CỤM CÂY XANH CÔNG VIÊN 3D TỐI GIẢN (#6E8562) DỌC BỜ SÔNG HÀN & QUẢNG TRƯỜNG GA
  // =========================================================================
  const trees = [];
  const addTreeIfSafe = (lng, lat, minTrack = 28) => {
    const pos = lngLatToLocal([lng, lat], 0);
    // Không đặt cây xuống sông hoặc đè lên cầu cạn
    if (lat > 16.020 && lat < 16.094) {
      const rLng = getHanRiverCenterLng(lat);
      if (Math.abs(lng - rLng) < 0.0042) return;
    }
    const minSq = minTrack * minTrack;
    for (let i = 0; i < trackPointsLocal.length; i += 2) {
      const dx = pos.x - trackPointsLocal[i].x;
      const dz = pos.z - trackPointsLocal[i].z;
      if (dx * dx + dz * dz < minSq) return;
    }
    trees.push({
      x: pos.x,
      z: pos.z,
      r: 4.5 + rand() * 3.8,
      h: 7.5 + rand() * 5.2
    });
  };

  // 1. Dải cây công viên dọc bờ Đông & bờ Tây Sông Hàn (Trần Hưng Đạo & Bạch Đằng)
  for (let lat = 16.026; lat <= 16.082; lat += 0.0014) {
    // Chừa vị trí 3 cây cầu lớn qua sông
    if (Math.abs(lat - 16.0611) < 0.0014 || Math.abs(lat - 16.0499) < 0.0014 || Math.abs(lat - 16.0385) < 0.0012) {
      continue;
    }
    const rLng = getHanRiverCenterLng(lat);
    // Bờ Đông (Trần Hưng Đạo)
    addTreeIfSafe(rLng + 0.0049 + (rand() - 0.5) * 0.0005, lat + (rand() - 0.5) * 0.0004, 24);
    // Bờ Tây (Bạch Đằng)
    addTreeIfSafe(rLng - 0.0049 + (rand() - 0.5) * 0.0005, lat + (rand() - 0.5) * 0.0004, 24);
  }

  // 2. Cụm cây xanh tiểu cảnh quanh quảng trường 5 nhà ga lớn
  todSpecs.forEach((spec) => {
    const st = STATION_NODES[spec.id];
    if (!st) return;
    const [stLng, stLat] = st.coord;
    const latRad = (stLat * Math.PI) / 180;
    const mPerDegLat = 111320;
    const mPerDegLng = 111320 * Math.cos(latRad);

    for (let k = 0; k < 28; k++) {
      const ang = rand() * Math.PI * 2;
      const dM = 58 + rand() * 145;
      const lng = stLng + (Math.cos(ang) * dM) / mPerDegLng;
      const lat = stLat + (Math.sin(ang) * dM) / mPerDegLat;
      // Tránh đại lộ ngang lớn tại ga
      if (Math.abs(lat - stLat) < 0.00038) continue;
      addTreeIfSafe(lng, lat, 32);
    }
  });

  if (trees.length > 0) {
    const trunkGeo = new THREE.CylinderGeometry(0.55, 0.85, 1, 6);
    const canopyGeo = new THREE.IcosahedronGeometry(1, 2);
    const trunkInst = new THREE.InstancedMesh(trunkGeo, sharedMats.treeTrunk, trees.length);
    const canopyMainInst = new THREE.InstancedMesh(canopyGeo, sharedMats.treeCanopy, trees.length);
    const canopySubInst = new THREE.InstancedMesh(canopyGeo, sharedMats.treeCanopy, trees.length);
    const treeShadowInst = new THREE.InstancedMesh(shadowPlane, sharedMats.softShadow, trees.length);

    [trunkInst, canopyMainInst, canopySubInst, treeShadowInst].forEach((m) => {
      m.frustumCulled = false;
    });

    const leafTints = [
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#DDE8D5'),
      new THREE.Color('#CBD9C2'),
      new THREE.Color('#E8F0E2')
    ];

    trees.forEach((tr, i) => {
      const trunkH = tr.h * 0.45;
      const tint = leafTints[i % leafTints.length];

      // Bóng mềm dưới tán cây
      dummy.position.set(tr.x, 0.3, tr.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(tr.r * 2.4, 1, tr.r * 2.4);
      dummy.updateMatrix();
      treeShadowInst.setMatrixAt(i, dummy.matrix);

      // Thân cây
      dummy.position.set(tr.x, trunkH * 0.5, tr.z);
      dummy.scale.set(1, trunkH, 1);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(i, dummy.matrix);

      // Tán chính tròn mềm
      dummy.position.set(tr.x, trunkH + tr.r * 0.55, tr.z);
      dummy.scale.set(tr.r, tr.r * 0.78, tr.r);
      dummy.updateMatrix();
      canopyMainInst.setMatrixAt(i, dummy.matrix);
      canopyMainInst.setColorAt(i, tint);

      // Tán phụ lệch nhẹ tạo dáng cây hữu cơ tự nhiên
      const offAng = (i * 2.399) % (Math.PI * 2);
      dummy.position.set(
        tr.x + Math.cos(offAng) * tr.r * 0.45,
        trunkH + tr.r * 0.38,
        tr.z + Math.sin(offAng) * tr.r * 0.45
      );
      dummy.scale.set(tr.r * 0.68, tr.r * 0.58, tr.r * 0.68);
      dummy.updateMatrix();
      canopySubInst.setMatrixAt(i, dummy.matrix);
      canopySubInst.setColorAt(i, leafTints[(i + 1) % leafTints.length]);
    });

    trunkInst.instanceMatrix.needsUpdate = true;
    canopyMainInst.instanceMatrix.needsUpdate = true;
    canopySubInst.instanceMatrix.needsUpdate = true;
    treeShadowInst.instanceMatrix.needsUpdate = true;
    if (canopyMainInst.instanceColor) canopyMainInst.instanceColor.needsUpdate = true;
    if (canopySubInst.instanceColor) canopySubInst.instanceColor.needsUpdate = true;
    scene.add(treeShadowInst, trunkInst, canopyMainInst, canopySubInst);
  }

  // =========================================================================
  // HÀNG CỘT ĐÈN ĐI BỘ PHÁT SÁNG ẤM DỌC HAI BỜ SÔNG HÀN (BẠCH ĐẰNG & TRẦN HƯNG ĐẠO)
  // =========================================================================
  const lamps = [];
  for (let lat = 16.030; lat <= 16.078; lat += 0.0022) {
    if (Math.abs(lat - 16.0611) < 0.0014 || Math.abs(lat - 16.0499) < 0.0014) continue;
    const rLng = getHanRiverCenterLng(lat);
    lamps.push(lngLatToLocal([rLng + 0.0044, lat], 0));
    lamps.push(lngLatToLocal([rLng - 0.0044, lat], 0));
  }
  if (lamps.length > 0) {
    const postGeo = new THREE.CylinderGeometry(0.28, 0.42, 8.5, 5);
    const bulbGeo = new THREE.SphereGeometry(1.15, 8, 8);
    const postInst = new THREE.InstancedMesh(postGeo, sharedMats.viaductPier, lamps.length);
    const bulbInst = new THREE.InstancedMesh(bulbGeo, sharedMats.stationFloorGlow, lamps.length);
    postInst.frustumCulled = false;
    bulbInst.frustumCulled = false;

    lamps.forEach((lp, i) => {
      dummy.position.set(lp.x, 4.25, lp.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      postInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(lp.x, 8.9, lp.z);
      dummy.updateMatrix();
      bulbInst.setMatrixAt(i, dummy.matrix);
    });
    postInst.instanceMatrix.needsUpdate = true;
    bulbInst.instanceMatrix.needsUpdate = true;
    scene.add(postInst, bulbInst);
  }
}

// =========================================================================
// FACTORY: MAPLIBRE GL CUSTOM 3D LAYER - STUDIO PBR EDITION
// =========================================================================

export function createMetroThreeCustomLayer(runtimeRef) {
  const originMerc = maplibregl.MercatorCoordinate.fromLngLat(ORIGIN_LNG_LAT, 0);
  const meterScale = originMerc.meterInMercatorCoordinateUnits();

  // Ma trận chuẩn MapLibre Mercator (Left-handed) -> Three.js (Right-handed) với scale Y âm
  const rotX90 = new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(1, 0, 0), Math.PI / 2);
  const worldMatrix = new THREE.Matrix4()
    .makeTranslation(originMerc.x, originMerc.y, originMerc.z)
    .scale(new THREE.Vector3(meterScale, -meterScale, meterScale))
    .multiply(rotX90);

  const lngLatToLocal = (lngLat, altMeters = 0) => {
    const mc = maplibregl.MercatorCoordinate.fromLngLat(lngLat, 0);
    return new THREE.Vector3(
      (mc.x - originMerc.x) / meterScale,
      altMeters,
      (mc.y - originMerc.y) / meterScale
    );
  };

  let renderer = null;
  let scene = null;
  let camera = null;
  let mapInstance = null;

  let trainCars = [];
  let mrtGlowTubes = [];
  let lrtGlowTubes = [];
  let mrtGlowMaxIndices = 0;
  let lrtGlowMaxIndices = 0;

  let radarGroup = null;
  let radarRings = [];
  let beaconMesh = null;

  // Các yếu tố 3D sống động (Du thuyền Sông Hàn + Xung ánh sáng chạy dọc tuyến LED)
  let riverBoats = [];
  let pulseOrbs = [];

  let hemiLight = null;
  let sunLight = null;
  let sharedMats = null;
  let lastThemeApplied = null;
  let initialized = false;

  const tempProj = new THREE.Matrix4();

  return {
    id: 'danang-metro-3d-layer',
    type: 'custom',
    renderingMode: '3d',

    onAdd(map, gl) {
      mapInstance = map;
      if (initialized && renderer && scene) {
        // Đổi style: giữ nguyên toàn bộ mô hình 3D đã dựng
        lastThemeApplied = null;
        map.triggerRepaint();
        return;
      }

      camera = new THREE.Camera();
      scene = new THREE.Scene();

      // Môi trường phản chiếu Studio Sky/Sunset cho toàn bộ vật liệu PBR (kim loại, sơn bóng, kính vòm)
      const studioEnv = createStudioEnvTexture();
      scene.environment = studioEnv;

      // Hệ ánh sáng 3 điểm studio (mặt trời xiên + rim xanh bầu trời + bounce ấm)
      hemiLight = new THREE.HemisphereLight('#FFF8EC', '#27272A', 1.15);
      scene.add(hemiLight);

      sunLight = new THREE.DirectionalLight('#FFF3DC', 1.95);
      sunLight.position.set(520, 560, -340);
      scene.add(sunLight);

      const rimLight = new THREE.DirectionalLight('#7DD3FC', 0.85);
      rimLight.position.set(-460, 340, 420);
      scene.add(rimLight);

      const winTex = createTrainWindowTextures();
      const beaconAlpha = createBeaconAlphaTexture();
      const beamAlpha = createHeadlightBeamAlphaTexture();
      const softShadowTex = createSoftShadowTexture();

      sharedMats = {
        viaductDark: new THREE.MeshStandardMaterial({
          color: HERO_COLORS.viaductDark,
          roughness: 0.56,
          metalness: 0.22
        }),
        viaductPier: new THREE.MeshStandardMaterial({
          color: HERO_COLORS.viaductPier,
          roughness: 0.68,
          metalness: 0.18
        }),
        sleeperConcrete: new THREE.MeshStandardMaterial({
          color: '#3F3F46',
          roughness: 0.78,
          metalness: 0.08
        }),
        railSteel: new THREE.MeshStandardMaterial({
          color: '#E2E8F0',
          roughness: 0.18,
          metalness: 0.92
        }),
        // Thân tàu Đỏ cờ bóng ánh kim có clearcoat phản chiếu bầu trời
        crimson: new THREE.MeshPhysicalMaterial({
          color: HERO_COLORS.crimson,
          roughness: 0.18,
          metalness: 0.42,
          clearcoat: 0.9,
          clearcoatRoughness: 0.12,
          emissive: '#4D0000',
          emissiveIntensity: 0.28
        }),
        crimsonGlow: new THREE.MeshStandardMaterial({
          color: '#FF3B30',
          emissive: '#FF3B30',
          emissiveIntensity: 1.8,
          roughness: 0.2
        }),
        dragonFireGlow: new THREE.MeshBasicMaterial({
          color: '#FF922B',
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        }),
        // Viền Vàng kim ánh gương #FBBF24
        gold: new THREE.MeshPhysicalMaterial({
          color: HERO_COLORS.gold,
          roughness: 0.16,
          metalness: 0.85,
          clearcoat: 0.6,
          emissive: '#9A6B06',
          emissiveIntensity: 0.42
        }),
        dragonGold: new THREE.MeshPhysicalMaterial({
          color: '#FBBF24',
          roughness: 0.16,
          metalness: 0.84,
          clearcoat: 0.65,
          emissive: '#B47808',
          emissiveIntensity: 0.78
        }),
        dragonLed: new THREE.MeshBasicMaterial({
          color: '#FEF08A'
        }),
        // Kính lái đen bóng phản chiếu như gương #09090B
        cockpit: new THREE.MeshPhysicalMaterial({
          color: HERO_COLORS.cockpit,
          roughness: 0.06,
          metalness: 0.88,
          clearcoat: 1.0,
          clearcoatRoughness: 0.06
        }),
        ivoryRoof: new THREE.MeshStandardMaterial({
          color: COLORS.ivory,
          roughness: 0.26,
          metalness: 0.2
        }),
        // Cửa sổ khoang tàu có CanvasTexture từng ô kính sáng đèn vàng ấm
        trainWindow: new THREE.MeshStandardMaterial({
          map: winTex.map,
          emissive: '#FDE68A',
          emissiveMap: winTex.emissiveMap,
          emissiveIntensity: 1.55,
          roughness: 0.14,
          metalness: 0.35
        }),
        headlight: new THREE.MeshBasicMaterial({ color: '#FFFFFF' }),
        taillight: new THREE.MeshBasicMaterial({ color: '#FF2A2A' }),
        headlightBeam: new THREE.MeshBasicMaterial({
          color: '#FFFBEB',
          alphaMap: beamAlpha,
          transparent: true,
          opacity: 0.56,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide
        }),
        glassCanopy: new THREE.MeshPhysicalMaterial({
          color: '#BAE6FD',
          roughness: 0.08,
          metalness: 0.18,
          clearcoat: 1.0,
          clearcoatRoughness: 0.06,
          transparent: true,
          opacity: 0.62,
          side: THREE.DoubleSide
        }),
        stationFloorGlow: new THREE.MeshBasicMaterial({
          color: '#FEF08A'
        }),
        groundShadow: new THREE.MeshBasicMaterial({
          color: '#000000',
          transparent: true,
          opacity: 0.34,
          depthWrite: false
        }),
        mrtBaseLed: new THREE.MeshBasicMaterial({
          color: HERO_COLORS.mrtLed,
          transparent: true,
          opacity: 0.62
        }),
        mrtGlowLed: new THREE.MeshBasicMaterial({
          color: '#FF7E1F'
        }),
        mrtAuraLed: new THREE.MeshBasicMaterial({
          color: HERO_COLORS.mrtLed,
          transparent: true,
          opacity: 0.48,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        }),
        lrtBaseLed: new THREE.MeshBasicMaterial({
          color: HERO_COLORS.lrtLed,
          transparent: true,
          opacity: 0.65
        }),
        lrtGlowLed: new THREE.MeshBasicMaterial({
          color: '#C084FC'
        }),
        lrtAuraLed: new THREE.MeshBasicMaterial({
          color: HERO_COLORS.lrtLed,
          transparent: true,
          opacity: 0.5,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        }),
        beaconMat: new THREE.MeshBasicMaterial({
          color: '#FDE68A',
          alphaMap: beaconAlpha,
          transparent: true,
          opacity: 0.7,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide
        }),
        // Vật liệu sa bàn kiến trúc TOD (tường bê tông trắng kem #F4F1EA + băng kính ngang #5B768A + cây xanh olive #6E8562)
        todConcrete: new THREE.MeshStandardMaterial({
          color: '#F4F1EA',
          roughness: 0.6,
          metalness: 0.04
        }),
        todGlass: new THREE.MeshPhysicalMaterial({
          color: '#5B768A',
          roughness: 0.15,
          metalness: 0.6,
          clearcoat: 0.65,
          emissive: '#FDE68A',
          emissiveIntensity: 0.22
        }),
        todPenthouse: new THREE.MeshStandardMaterial({
          color: '#DFDBD2',
          roughness: 0.42,
          metalness: 0.25
        }),
        treeTrunk: new THREE.MeshStandardMaterial({
          color: '#574B42',
          roughness: 0.9,
          metalness: 0.0
        }),
        treeCanopy: new THREE.MeshStandardMaterial({
          color: '#6E8562',
          roughness: 0.84,
          metalness: 0.0
        }),
        softShadow: new THREE.MeshBasicMaterial({
          map: softShadowTex,
          transparent: true,
          opacity: 0.72,
          depthWrite: false
        }),
        hoiAnWall: new THREE.MeshStandardMaterial({
          color: '#E3B958',
          roughness: 0.72,
          metalness: 0.05
        }),
        hoiAnRoof: new THREE.MeshStandardMaterial({
          color: '#A1432C',
          roughness: 0.76,
          metalness: 0.06
        }),
        pulseOrbMrt: new THREE.MeshBasicMaterial({
          color: '#FFF3C4',
          transparent: true,
          opacity: 0.92,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        }),
        pulseOrbLrt: new THREE.MeshBasicMaterial({
          color: '#E9D5FF',
          transparent: true,
          opacity: 0.92,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      };

      // 1. CẦU CẠN 3D CAO 18M + TÀ VẸT BÊ TÔNG + 2 THANH RAY THÉP + DẢI LED RỰC
      const mrtPts3D = MRT2_SAMPLER.coords.map((c) => lngLatToLocal(c, RAIL_ALT_MRT));
      const lrtPts3D = LRT2_SAMPLER.coords.map((c) => lngLatToLocal(c, RAIL_ALT_LRT));
      const beachPts3D = LRT2_BEACH_SPUR.map((c) => lngLatToLocal(c, RAIL_ALT_LRT));

      const mrtDeckMesh = new THREE.Mesh(
        buildViaductWithParapetsGeometry(mrtPts3D, 19.6, 3.6),
        sharedMats.viaductDark
      );
      mrtDeckMesh.frustumCulled = false;
      scene.add(mrtDeckMesh);

      const lrtDeckMesh = new THREE.Mesh(
        buildViaductWithParapetsGeometry(lrtPts3D, 17.4, 3.2),
        sharedMats.viaductDark
      );
      lrtDeckMesh.frustumCulled = false;
      scene.add(lrtDeckMesh);

      const beachDeckMesh = new THREE.Mesh(
        buildViaductWithParapetsGeometry(beachPts3D, 15.2, 2.8),
        sharedMats.viaductDark
      );
      beachDeckMesh.frustumCulled = false;
      scene.add(beachDeckMesh);

      // 2 thanh ray thép sáng phản chiếu dọc lòng cầu cạn
      [-3.5, 3.5].forEach((railOff) => {
        const mrtRailCurve = new THREE.CatmullRomCurve3(
          buildOffsetCurvePoints(mrtPts3D, railOff, 0.42)
        );
        const mrtRail = new THREE.Mesh(
          new THREE.TubeGeometry(mrtRailCurve, 220, 0.36, 5, false),
          sharedMats.railSteel
        );
        mrtRail.frustumCulled = false;
        scene.add(mrtRail);

        const lrtRailCurve = new THREE.CatmullRomCurve3(
          buildOffsetCurvePoints(lrtPts3D, railOff * 0.85, 0.42)
        );
        const lrtRail = new THREE.Mesh(
          new THREE.TubeGeometry(lrtRailCurve, 110, 0.34, 5, false),
          sharedMats.railSteel
        );
        lrtRail.frustumCulled = false;
        scene.add(lrtRail);
      });

      // Tà vẹt bê tông (cross-ties) dọc ray bằng 1 draw call GPU InstancedMesh
      const sleeperSamples = [];
      for (let d = 14; d < MRT2_SAMPLER.totalMeters - 10; d += 14) {
        const s = MRT2_SAMPLER.sampleAtMeters(d);
        sleeperSamples.push({ coord: s.coord, bearing: s.bearing, alt: RAIL_ALT_MRT + 0.16, w: 10.6 });
      }
      for (let d = 14; d < LRT2_SAMPLER.totalMeters - 10; d += 14) {
        const s = LRT2_SAMPLER.sampleAtMeters(d);
        sleeperSamples.push({ coord: s.coord, bearing: s.bearing, alt: RAIL_ALT_LRT + 0.16, w: 9.2 });
      }
      const sleeperGeo = new THREE.BoxGeometry(1, 0.28, 1.35);
      const sleeperInst = new THREE.InstancedMesh(
        sleeperGeo,
        sharedMats.sleeperConcrete,
        sleeperSamples.length
      );
      sleeperInst.frustumCulled = false;
      const dummy = new THREE.Object3D();
      sleeperSamples.forEach((sl, idx) => {
        const pos = lngLatToLocal(sl.coord, sl.alt);
        dummy.position.set(pos.x, pos.y, pos.z);
        dummy.rotation.set(0, Math.PI - (sl.bearing * Math.PI) / 180, 0);
        dummy.scale.set(sl.w, 1, 1);
        dummy.updateMatrix();
        sleeperInst.setMatrixAt(idx, dummy.matrix);
      });
      sleeperInst.instanceMatrix.needsUpdate = true;
      scene.add(sleeperInst);

      // 2 dải LED thành cầu cạn rực sáng #FF6B00 cho MRT2
      mrtGlowTubes = [];
      [-9.5, 9.5].forEach((offset) => {
        const curve = new THREE.CatmullRomCurve3(buildOffsetCurvePoints(mrtPts3D, offset, 1.85));
        const baseMesh = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 240, 1.15, 6, false),
          sharedMats.mrtBaseLed
        );
        baseMesh.frustumCulled = false;
        scene.add(baseMesh);

        const glowGeo = new THREE.TubeGeometry(curve, 240, 1.75, 6, false);
        mrtGlowMaxIndices = glowGeo.index ? glowGeo.index.count : 0;
        glowGeo.setDrawRange(0, 0);
        const glowMesh = new THREE.Mesh(glowGeo, sharedMats.mrtGlowLed);
        glowMesh.frustumCulled = false;
        scene.add(glowMesh);
        mrtGlowTubes.push(glowMesh);

        const auraGeo = new THREE.TubeGeometry(curve, 240, 2.95, 6, false);
        auraGeo.setDrawRange(0, 0);
        const auraMesh = new THREE.Mesh(auraGeo, sharedMats.mrtAuraLed);
        auraMesh.frustumCulled = false;
        scene.add(auraMesh);
        mrtGlowTubes.push(auraMesh);
      });

      // 2 dải LED thành cầu cạn rực sáng #A855F7 cho LRT2
      lrtGlowTubes = [];
      [-8.4, 8.4].forEach((offset) => {
        const curve = new THREE.CatmullRomCurve3(buildOffsetCurvePoints(lrtPts3D, offset, 1.75));
        const baseMesh = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 120, 1.08, 6, false),
          sharedMats.lrtBaseLed
        );
        baseMesh.frustumCulled = false;
        scene.add(baseMesh);

        const glowGeo = new THREE.TubeGeometry(curve, 120, 1.65, 6, false);
        lrtGlowMaxIndices = glowGeo.index ? glowGeo.index.count : 0;
        glowGeo.setDrawRange(0, 0);
        const glowMesh = new THREE.Mesh(glowGeo, sharedMats.lrtGlowLed);
        glowMesh.frustumCulled = false;
        scene.add(glowMesh);
        lrtGlowTubes.push(glowMesh);

        const auraGeo = new THREE.TubeGeometry(curve, 120, 2.8, 6, false);
        auraGeo.setDrawRange(0, 0);
        const auraMesh = new THREE.Mesh(auraGeo, sharedMats.lrtAuraLed);
        auraMesh.frustumCulled = false;
        scene.add(auraMesh);
        lrtGlowTubes.push(auraMesh);
      });

      // Trụ đỡ chữ T cầu cạn bằng GPU InstancedMesh
      const pierSamples = [];
      for (let d = 80; d < MRT2_SAMPLER.totalMeters - 60; d += 125) {
        const s = MRT2_SAMPLER.sampleAtMeters(d);
        pierSamples.push({ coord: s.coord, bearing: s.bearing, alt: RAIL_ALT_MRT - 3.3 });
      }
      for (let d = 75; d < LRT2_SAMPLER.totalMeters - 60; d += 125) {
        const s = LRT2_SAMPLER.sampleAtMeters(d);
        pierSamples.push({ coord: s.coord, bearing: s.bearing, alt: RAIL_ALT_LRT - 2.9 });
      }

      const shaftGeo = new THREE.BoxGeometry(5.6, 1, 5.6);
      const capGeo = new THREE.BoxGeometry(18.6, 2.8, 6.2);
      const shaftInst = new THREE.InstancedMesh(shaftGeo, sharedMats.viaductPier, pierSamples.length);
      const capInst = new THREE.InstancedMesh(capGeo, sharedMats.viaductDark, pierSamples.length);
      shaftInst.frustumCulled = false;
      capInst.frustumCulled = false;

      pierSamples.forEach((p, idx) => {
        const pos = lngLatToLocal(p.coord, 0);
        const yaw = Math.PI - (p.bearing * Math.PI) / 180;

        dummy.position.set(pos.x, p.alt * 0.5, pos.z);
        dummy.rotation.set(0, yaw, 0);
        dummy.scale.set(1, p.alt, 1);
        dummy.updateMatrix();
        shaftInst.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(pos.x, p.alt - 0.3, pos.z);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        capInst.setMatrixAt(idx, dummy.matrix);
      });
      shaftInst.instanceMatrix.needsUpdate = true;
      capInst.instanceMatrix.needsUpdate = true;
      scene.add(shaftInst, capInst);

      // 2. 9 NHÀ GA 3D PHÓNG LỚN 2.2x
      const stationLocals = [];
      ALL_STATIONS.forEach((st) => {
        const sampler = st.line === 'LRT2' ? LRT2_SAMPLER : MRT2_SAMPLER;
        const dist = sampler.findClosestMeters(st.coord);
        const ahead = sampler.sampleAtMeters(Math.min(sampler.totalMeters, dist + 30));
        const behind = sampler.sampleAtMeters(Math.max(0, dist - 30));
        const stBearing = bearingDegrees(behind.coord, ahead.coord);

        const stMesh = createGrandStationMesh(st, stBearing, sharedMats);
        const pos = lngLatToLocal(st.coord, 0);
        stationLocals.push(pos);
        stMesh.position.set(pos.x, 0, pos.z);
        scene.add(stMesh);
      });

      // 3. CÔNG TRÌNH BIỂU TƯỢNG: CẦU RỒNG 3D, CẦU TRẦN THỊ LÝ 3D & DEPOT HỘI AN 3D
      const dragonBridge = createDragonBridgeMesh(sharedMats);
      const dbPos = lngLatToLocal(DRAGON_BRIDGE_COORD, 0);
      dragonBridge.position.set(dbPos.x, 0, dbPos.z);
      scene.add(dragonBridge);

      const ttlBridge = createTranThiLyBridgeMesh(sharedMats);
      const ttlPos = lngLatToLocal(TRAN_THI_LY_BRIDGE_COORD, 0);
      ttlBridge.position.set(ttlPos.x, 0, ttlPos.z);
      scene.add(ttlBridge);

      const depotMesh = createDepotMesh(sharedMats);
      const depotPos = lngLatToLocal(DEPOT_HOI_AN_COORD, 0);
      depotMesh.position.set(depotPos.x, 0, depotPos.z);
      scene.add(depotMesh);

      // 3.2. NHÀ GA SÂN BAY QUỐC TẾ ĐÀ NẴNG 3D (Đài không lưu + 2 máy bay) & PHỐ CỔ HỘI AN 3D
      const airportTerminal = createAirportTerminalMesh(sharedMats);
      const aptPos = lngLatToLocal([108.2001, 16.0540], 0);
      airportTerminal.position.set(aptPos.x, 0, aptPos.z);
      scene.add(airportTerminal);

      const hoiAnHeritage = createHoiAnHeritageMesh(sharedMats);
      const haPos = lngLatToLocal([108.3294, 15.8772], 0);
      hoiAnHeritage.position.set(haPos.x, 0, haPos.z);
      scene.add(hoiAnHeritage);

      // 3.3. DU THUYỀN SÔNG HÀN 3D PHÁT SÁNG LƯỚT NHẸ GIỮA CẦU RỒNG & CẦU TRẦN THỊ LÝ
      riverBoats = [
        { mesh: createRiverCruiseBoatMesh(sharedMats), phase: 0.15, dir: 1, laneOffset: -0.0012 },
        { mesh: createRiverCruiseBoatMesh(sharedMats), phase: 0.65, dir: -1, laneOffset: 0.0012 }
      ];
      riverBoats.forEach((b) => scene.add(b.mesh));

      // 3.4. CÁC XUNG ÁNH SÁNG NĂNG LƯỢNG LƯỚT DỌC DẢI LED TUYẾN MRT2 & LRT2
      pulseOrbs = [];
      const orbGeo = new THREE.SphereGeometry(3.4, 10, 10);
      for (let i = 0; i < 6; i++) {
        const isLrtOrb = i >= 4;
        const orb = new THREE.Mesh(
          orbGeo,
          isLrtOrb ? sharedMats.pulseOrbLrt : sharedMats.pulseOrbMrt
        );
        orb.scale.set(1.0, 0.55, 2.2);
        orb.frustumCulled = false;
        scene.add(orb);
        pulseOrbs.push({ mesh: orb, line: isLrtOrb ? 'lrt2' : 'mrt2', offset: (i % 4) / 4 });
      }

      // 3.5. CỤM TÒA NHÀ KIẾN TRÚC TOD GIẬT TẦNG & CÂY XANH CÔNG VIÊN 3D TỐI GIẢN
      addTodArchitecturalMassingAndParks(
        scene,
        lngLatToLocal,
        [...mrtPts3D, ...lrtPts3D, ...beachPts3D],
        stationLocals,
        sharedMats
      );

      // 4. HIỆU ỨNG RADAR 3D MƯỢT MÀ + CỘT SÁNG BEACON TÂM NHÀ GA
      radarGroup = new THREE.Group();
      radarRings = [];
      const ringSpecs = [
        { phaseOffset: 0.0, color: HERO_COLORS.gold },
        { phaseOffset: 0.33, color: HERO_COLORS.crimson },
        { phaseOffset: 0.66, color: HERO_COLORS.goldHot }
      ];
      const pulseRingGeo = new THREE.RingGeometry(0.96, 1.0, 64);
      pulseRingGeo.rotateX(-Math.PI / 2);

      ringSpecs.forEach((spec) => {
        const mat = new THREE.MeshBasicMaterial({
          color: spec.color,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide
        });
        const mesh = new THREE.Mesh(pulseRingGeo, mat);
        mesh.position.y = 3.2;
        mesh.frustumCulled = false;
        radarGroup.add(mesh);
        radarRings.push({ mesh, mat, phaseOffset: spec.phaseOffset });
      });

      const beaconGeo = new THREE.CylinderGeometry(0.25, 1.15, 92, 14, 1, true);
      beaconMesh = new THREE.Mesh(beaconGeo, sharedMats.beaconMat);
      beaconMesh.position.y = 92 * 0.5 + 2.0;
      beaconMesh.frustumCulled = false;
      radarGroup.add(beaconMesh);

      const coreRingGeo = new THREE.RingGeometry(18, 24, 44);
      coreRingGeo.rotateX(-Math.PI / 2);
      const coreRing = new THREE.Mesh(
        coreRingGeo,
        new THREE.MeshBasicMaterial({
          color: HERO_COLORS.gold,
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide
        })
      );
      coreRing.position.y = 3.4;
      coreRing.frustumCulled = false;
      radarGroup.add(coreRing);

      radarGroup.visible = false;
      scene.add(radarGroup);

      // 5. ĐOÀN TÀU METRO 3D KHÍ ĐỘNG HỌC (3 TOA NỐI KHỚP + MŨI VUỐT CONG + PANTOGRAPH)
      const noseGeo = createBulletNoseGeometry(4.6);
      const windshieldGeo = createWindshieldGeometry(4.6);
      trainCars = [
        createHeroMetroCarMesh(true, false, false, sharedMats, noseGeo, windshieldGeo),
        createHeroMetroCarMesh(false, false, true, sharedMats, noseGeo, windshieldGeo),
        createHeroMetroCarMesh(false, true, false, sharedMats, noseGeo, windshieldGeo)
      ];
      trainCars.forEach((car) => scene.add(car));

      renderer = new THREE.WebGLRenderer({
        canvas: map.getCanvas(),
        context: gl,
        antialias: true
      });
      renderer.autoClear = false;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      initialized = true;
    },

    render(gl, args) {
      if (!renderer || !scene || !camera || !mapInstance) return;

      const rt = runtimeRef.current;

      if (sharedMats && lastThemeApplied !== rt.mapStyle) {
        lastThemeApplied = rt.mapStyle;
        const isDay = rt.mapStyle === 'day';
        const isNight = rt.mapStyle === 'night';

        hemiLight.intensity = isDay ? 1.05 : 1.15;
        sunLight.intensity = isDay ? 1.72 : 1.98;
        sharedMats.trainWindow.emissiveIntensity = isDay ? 0.95 : 1.55;
        sharedMats.headlightBeam.opacity = isDay ? 0.24 : 0.56;
        sharedMats.dragonGold.emissiveIntensity = isDay ? 0.42 : 0.78;

        // Tòa nhà kiến trúc TOD: Đêm 3D phát sáng băng kính vàng ấm #FDE68A (0.45), Ngày 3D sáng trong
        sharedMats.todConcrete.color.set(isNight ? '#C9C3BA' : '#F4F1EA');
        sharedMats.todGlass.emissiveIntensity = isNight ? 0.45 : isDay ? 0.03 : 0.22;
        sharedMats.todPenthouse.color.set(isNight ? '#8A847C' : '#DFDBD2');
        sharedMats.treeCanopy.color.set(isNight ? '#4F6346' : '#6E8562');
      }

      const sampler = getRouteSampler(rt.routeId);
      const zoom = mapInstance.getZoom();
      const zoomBoost = Math.max(1.0, Math.min(1.5, Math.pow(2, (16.5 - zoom) * 0.18)));
      const trainScale = 2.65 * zoomBoost;
      const carSpacing = 24.4 * trainScale;

      const showTrain = rt.mode !== 'overview';
      trainCars.forEach((car, idx) => {
        car.visible = showTrain;
        if (!showTrain) return;
        const d = Math.max(0, rt.distanceMeters - idx * carSpacing);
        const sample = sampler.sampleAtMeters(d);
        const isOnLrt = rt.routeId === 'lrt2_mrt2' && d < COMBINED_HXH_METERS;
        const railAlt = isOnLrt ? RAIL_ALT_LRT : RAIL_ALT_MRT;
        const pos = lngLatToLocal(sample.coord, railAlt + 0.6);

        car.position.set(pos.x, pos.y, pos.z);
        car.rotation.set(0, Math.PI - (sample.bearing * Math.PI) / 180, 0);
        car.scale.setScalar(trainScale);
      });

      const setRange = (tubes, start, count) => {
        for (let i = 0; i < tubes.length; i++) {
          tubes[i].geometry.setDrawRange(start, count);
        }
      };

      if (mrtGlowTubes.length > 0 && lrtGlowTubes.length > 0) {
        if (rt.mode === 'overview' || rt.mode === 'finished') {
          setRange(mrtGlowTubes, 0, mrtGlowMaxIndices);
          setRange(lrtGlowTubes, 0, lrtGlowMaxIndices);
        } else if (rt.routeId === 'mrt2') {
          const frac = Math.max(0, Math.min(1, rt.distanceMeters / MRT2_SAMPLER.totalMeters));
          const count = Math.floor((frac * mrtGlowMaxIndices) / 3) * 3;
          setRange(mrtGlowTubes, 0, count);
          setRange(lrtGlowTubes, 0, 0);
        } else {
          const lrtFrac = Math.max(0, Math.min(1, rt.distanceMeters / COMBINED_HXH_METERS));
          const lrtCount = Math.floor((lrtFrac * lrtGlowMaxIndices) / 3) * 3;
          setRange(lrtGlowTubes, 0, lrtCount);

          if (rt.distanceMeters > COMBINED_HXH_METERS) {
            const afterHxh = rt.distanceMeters - COMBINED_HXH_METERS;
            const mrtStartMeters = MRT2_HXH_PROGRESS * MRT2_SAMPLER.totalMeters;
            const mrtEndFrac = Math.min(
              1,
              (mrtStartMeters + afterHxh) / MRT2_SAMPLER.totalMeters
            );
            const startIdx = Math.floor((MRT2_HXH_PROGRESS * mrtGlowMaxIndices) / 3) * 3;
            const endIdx = Math.floor((mrtEndFrac * mrtGlowMaxIndices) / 3) * 3;
            setRange(mrtGlowTubes, startIdx, Math.max(0, endIdx - startIdx));
          } else {
            setRange(mrtGlowTubes, 0, 0);
          }
        }
      }

      const radarActive =
        rt.mode === 'stopped' && rt.activeStationId && STATION_NODES[rt.activeStationId];
      if (radarGroup) {
        if (radarActive) {
          const st = STATION_NODES[rt.activeStationId];
          const pos = lngLatToLocal(st.coord, 0);
          radarGroup.position.set(pos.x, 0, pos.z);
          radarGroup.visible = true;

          const cycleSec = 2.8;
          const tNow = (performance.now() * 0.001) / cycleSec;
          for (let i = 0; i < radarRings.length; i++) {
            const r = radarRings[i];
            const phase = (tNow + r.phaseOffset) % 1;
            const eased = 1 - Math.pow(1 - phase, 2.2);
            const radius = 38 + eased * 240;
            r.mesh.scale.set(radius, 1, radius);
            r.mat.opacity = 0.72 * Math.pow(1 - phase, 1.55);
          }

          if (beaconMesh) {
            sharedMats.beaconMat.opacity = 0.28 + 0.1 * Math.sin(performance.now() * 0.003);
          }
        } else {
          radarGroup.visible = false;
        }
      }

      // Hiệu ứng sống động: Du thuyền lướt trên Sông Hàn & Xung ánh sáng chạy dọc đường ray 3D
      const secNow = performance.now() * 0.001;
      if (riverBoats.length > 0) {
        const latMin = 16.0518;
        const latMax = 16.0710;
        riverBoats.forEach((b) => {
          const cycle = (secNow * 0.018 + b.phase) % 1;
          // Lướt êm xuôi/ngược theo dòng Sông Hàn
          const lat = b.dir > 0 ? latMin + cycle * (latMax - latMin) : latMax - cycle * (latMax - latMin);
          const lng = getHanRiverCenterLng(lat) + b.laneOffset;
          const pos = lngLatToLocal([lng, lat], 0.4);
          b.mesh.position.set(pos.x, pos.y, pos.z);
          b.mesh.rotation.y = b.dir > 0 ? Math.PI : 0;
        });
      }

      if (pulseOrbs.length > 0) {
        pulseOrbs.forEach((p) => {
          const smp = p.line === 'lrt2' ? LRT2_SAMPLER : MRT2_SAMPLER;
          const speed = p.line === 'lrt2' ? 0.095 : 0.055;
          const frac = (secNow * speed + p.offset) % 1;
          const sample = smp.sampleAtMeters(frac * smp.totalMeters);
          const alt = p.line === 'lrt2' ? RAIL_ALT_LRT + 1.85 : RAIL_ALT_MRT + 1.95;
          const pos = lngLatToLocal(sample.coord, alt);
          p.mesh.position.set(pos.x, pos.y, pos.z);
          p.mesh.rotation.y = Math.PI - (sample.bearing * Math.PI) / 180;
        });
      }

      const matrixArray =
        args?.defaultProjectionData?.mainMatrix || args?.modelViewProjectionMatrix || args;
      tempProj.fromArray(matrixArray);
      camera.projectionMatrix.copy(tempProj).multiply(worldMatrix);

      renderer.resetState();
      renderer.render(scene, camera);

      if ((rt.mode === 'running' && !rt.paused) || radarActive) {
        mapInstance.triggerRepaint();
      }
    },

    onRemove() {
      // Giữ nguyên renderer & scene khi MapLibre đổi style để tái sử dụng liền mạch
    },

    destroy() {
      if (scene) {
        scene.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
        });
      }
      if (renderer) {
        renderer.dispose();
        renderer = null;
      }
      scene = null;
      camera = null;
      mapInstance = null;
      initialized = false;
    }
  };
}
