import * as THREE from 'three';
import * as maplibregl from 'maplibre-gl';

// =========================================================================
// MAPLIBRE GL v6 + THREE.JS HIGH-DEFINITION 3D ARCHITECTURAL METRO LAYER
// Dựng mô hình 3D sắc nét chuẩn kiến trúc đô thị:
// - Cầu cạn bê tông cong mượt (Catmull-Rom) + lan can LED màu tuyến + ray thép kép + khung cổng điện khí hóa
// - Hàng trụ cầu chữ T đứng từ mặt phố lên đỡ cầu cạn với đường gờ sắc nét
// - Nhà ga mái vòm kính cong 3D + 5 khung vòm thép màu tuyến + sảnh thang cuốn mặt đất + vòng định vị nổi
// - Đoàn tàu Metro 3 toa mũi khí động học, cửa sổ hành khách phân ô phát sáng, kính lái & đèn pha LED 60fps
// =========================================================================

const VIADUCT_ELEVATION = 36; // Độ cao kiến trúc nổi bật rõ nét trên phố phường

function disableFrustumCulling(obj) {
  obj.frustumCulled = false;
  obj.traverse((child) => {
    child.frustumCulled = false;
  });
}

function disposeObject3D(root) {
  root.traverse((obj) => {
    if (obj.geometry) {
      obj.geometry.dispose();
    }
    if (obj.material) {
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => m.dispose());
      } else {
        obj.material.dispose();
      }
    }
  });
}

// Thêm viền cạnh kiến trúc mảnh để khối 3D cực sắc nét từ mọi góc nhìn
function addCrispEdges(mesh, colorHex = 0x161922, opacity = 0.42) {
  const edgeGeo = new THREE.EdgesGeometry(mesh.geometry, 28);
  const edgeMat = new THREE.LineBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity
  });
  const lines = new THREE.LineSegments(edgeGeo, edgeMat);
  mesh.add(lines);
  return lines;
}

// Dựng dải mặt cắt 3D mượt chạy dọc đường cong Catmull-Rom (cầu cạn, ray thép, dải LED)
function buildCurvedRibbonGeometry(points, tangents, profile2D) {
  const ringCount = points.length;
  const segCount = profile2D.length;
  const positions = [];
  const uvs = [];
  const indices = [];

  let accumDist = 0;
  for (let i = 0; i < ringCount; i++) {
    const p = points[i];
    const t = tangents[i];
    if (i > 0) accumDist += p.distanceTo(points[i - 1]);

    const tx = t.x;
    const tz = t.z;
    const len = Math.hypot(tx, tz) || 1;
    const nx = tx / len;
    const nz = tz / len;
    const rx = -nz;
    const rz = nx;

    for (let j = 0; j < segCount; j++) {
      const [rightOff, yOff] = profile2D[j];
      positions.push(p.x + rx * rightOff, yOff, p.z + rz * rightOff);
      uvs.push(j / segCount, accumDist * 0.02);
    }
  }

  for (let i = 0; i < ringCount - 1; i++) {
    const rowA = i * segCount;
    const rowB = (i + 1) * segCount;
    for (let j = 0; j < segCount; j++) {
      const nextJ = (j + 1) % segCount;
      const a = rowA + j;
      const b = rowB + j;
      const c = rowB + nextJ;
      const d = rowA + nextJ;
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// Tạo mô hình 3D Nhà ga Metro mái vòm kính kiến trúc sắc nét
function createStationModel(lineColorHex, isDark, isHighlighted) {
  const group = new THREE.Group();
  const accentColor = new THREE.Color(lineColorHex);

  const concreteMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0xe4dfd6 : 0xfbf9f4,
    roughness: 0.38,
    metalness: 0.14
  });

  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: 0x161a24,
    roughness: 0.28,
    metalness: 0.68
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: isHighlighted ? (isDark ? 0.95 : 0.48) : 0.28,
    roughness: 0.24,
    metalness: 0.35
  });

  const glassMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x8ce2ff : 0xbcecff,
    emissive: isDark ? 0x1b4e6e : 0x3b8ab8,
    emissiveIntensity: isDark ? 0.52 : 0.24,
    roughness: 0.08,
    metalness: 0.72,
    transparent: true,
    opacity: 0.76,
    side: THREE.DoubleSide
  });

  const warmGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfff8dc,
    emissive: 0xffd066,
    emissiveIntensity: isDark ? 1.25 : 0.85,
    roughness: 0.18
  });

  const len = 78;
  const wid = 32;

  // 1. Sàn chờ & sảnh nhà ga nổi có viền cạnh kiến trúc
  const deckSlab = new THREE.Mesh(new THREE.BoxGeometry(wid, 5.2, len), concreteMat);
  deckSlab.position.set(0, -1.2, 0);
  addCrispEdges(deckSlab, 0x1a1e28, isDark ? 0.35 : 0.45);
  group.add(deckSlab);

  // Dải viền màu tuyến phát sáng chạy dọc 2 bên hông sảnh ga
  const fasciaL = new THREE.Mesh(new THREE.BoxGeometry(2.1, 3.6, len + 2), accentMat);
  fasciaL.position.set(-wid / 2 - 0.35, 0.3, 0);
  const fasciaR = fasciaL.clone();
  fasciaR.position.x = wid / 2 + 0.35;
  group.add(fasciaL, fasciaR);

  // 2. Lõi sảnh hành khách phát sáng vàng ấm + khung cửa kính phân ô sắc nét
  const concourseCore = new THREE.Mesh(
    new THREE.BoxGeometry(wid * 0.74, 7.2, len * 0.84),
    warmGlowMat
  );
  concourseCore.position.set(0, 4.8, 0);
  group.add(concourseCore);

  // Khung cột thép đen chia nhịp cửa sổ 2 bên hông sảnh
  const mullionGeo = new THREE.BoxGeometry(1.5, 8.2, 1.8);
  for (let i = -3; i <= 3; i++) {
    const mL = new THREE.Mesh(mullionGeo, darkSteelMat);
    mL.position.set(-wid * 0.43, 5.1, i * (len * 0.125));
    const mR = mL.clone();
    mR.position.x = wid * 0.43;
    group.add(mL, mR);
  }

  // Thanh ngang trên/dưới cửa kính hông sảnh
  const sillL = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.4, len * 0.88), darkSteelMat);
  sillL.position.set(-wid * 0.43, 8.8, 0);
  const sillR = sillL.clone();
  sillR.position.x = wid * 0.43;
  group.add(sillL, sillR);

  // 3. Mái vòm kính cong kiến trúc (Barrel Vault hướng lên +Y, dọc trục Z)
  const roofRadius = wid * 0.56;
  const roofGeo = new THREE.CylinderGeometry(
    roofRadius,
    roofRadius,
    len * 0.96,
    20,
    1,
    true,
    -Math.PI * 0.44,
    Math.PI * 0.88
  );
  roofGeo.rotateX(-Math.PI / 2);
  const glassCanopy = new THREE.Mesh(roofGeo, glassMat);
  glassCanopy.position.set(0, 5.2, 0);
  group.add(glassCanopy);

  // 4. 5 khung vòm sườn thép màu tuyến + viền thép tối ở 2 đầu mái vòm
  const ribGeo = new THREE.TorusGeometry(roofRadius + 0.6, 1.55, 10, 26, Math.PI * 0.88);
  ribGeo.rotateZ(Math.PI * 0.06);
  for (let i = -2; i <= 2; i++) {
    const rib = new THREE.Mesh(ribGeo, i === -2 || i === 2 ? darkSteelMat : accentMat);
    rib.position.set(0, 5.2, i * (len * 0.22));
    group.add(rib);
  }

  // Sống mái phát sáng chạy dọc đỉnh vòm
  const ridgeBar = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.6, len * 0.98), accentMat);
  ridgeBar.position.set(0, 5.2 + roofRadius + 0.8, 0);
  addCrispEdges(ridgeBar, 0x161a24, 0.35);
  group.add(ridgeBar);

  // 5. Biểu tượng vòng sáng + tinh thể định vị nổi sắc nét phía trên nhà ga
  const beaconGroup = new THREE.Group();
  beaconGroup.position.set(0, 5.2 + roofRadius + 15, 0);

  const haloGeo = new THREE.TorusGeometry(10.5, 1.6, 12, 32);
  haloGeo.rotateX(Math.PI / 2);
  const halo = new THREE.Mesh(haloGeo, accentMat);
  beaconGroup.add(halo);

  const crystalMat = new THREE.MeshStandardMaterial({
    color: 0xffdf7a,
    emissive: 0xf5b82e,
    emissiveIntensity: isDark ? 1.25 : 0.8,
    roughness: 0.12,
    metalness: 0.65
  });
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(6.4, 0), crystalMat);
  crystal.scale.set(0.85, 1.5, 0.85);
  crystal.position.y = 4.2;
  addCrispEdges(crystal, 0x7c2d12, 0.55);
  beaconGroup.add(crystal);

  group.add(beaconGroup);
  disableFrustumCulling(group);

  return { group, beaconGroup };
}

// Tạo mô hình 3D 1 toa tàu Metro hiện đại với cửa sổ phân ô sắc nét, viền cạnh rõ & mũi khí động học
function createTrainCarMesh(lineColorHex, carType, isDark) {
  const car = new THREE.Group();
  const accentColor = new THREE.Color(lineColorHex);

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0xfdfcf8,
    roughness: 0.18,
    metalness: 0.32
  });

  const liveryMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: isDark ? 0.82 : 0.42,
    roughness: 0.22,
    metalness: 0.42
  });

  const roofMat = new THREE.MeshStandardMaterial({
    color: 0xd5d2ca,
    roughness: 0.32,
    metalness: 0.48
  });

  const glassDarkMat = new THREE.MeshStandardMaterial({
    color: 0x0b1220,
    roughness: 0.06,
    metalness: 0.88
  });

  const windowGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfff3c4,
    emissive: 0xffcb52,
    emissiveIntensity: isDark ? 1.45 : 0.85,
    roughness: 0.12
  });

  const bogieMat = new THREE.MeshStandardMaterial({
    color: 0x1b1e27,
    roughness: 0.65,
    metalness: 0.45
  });

  const carLen = 42;
  const carWid = 13.4;
  const carH = 11.8;

  // Khung gầm & cụm bánh xe bogie nổi rõ
  const chassis = new THREE.Mesh(
    new THREE.BoxGeometry(carWid * 0.84, 2.8, carLen * 0.9),
    bogieMat
  );
  chassis.position.set(0, 1.6, 0);
  car.add(chassis);

  // Thân chính màu trắng ngọc trai + viền cạnh sắc nét
  const bodyLen = carType === 'middle' ? carLen : carLen * 0.78;
  const bodyZOffset =
    carType === 'front' ? -carLen * 0.11 : carType === 'rear' ? carLen * 0.11 : 0;

  const mainBody = new THREE.Mesh(
    new THREE.BoxGeometry(carWid, carH, bodyLen),
    bodyMat
  );
  mainBody.position.set(0, 2.9 + carH / 2, bodyZOffset);
  addCrispEdges(mainBody, 0x1f2430, isDark ? 0.3 : 0.42);
  car.add(mainBody);

  // Nóc bo tròn khí động học hướng lên +Y
  const roofCurve = new THREE.Mesh(
    new THREE.CylinderGeometry(
      carWid * 0.48,
      carWid * 0.5,
      bodyLen * 0.98,
      16,
      1,
      false,
      -Math.PI * 0.5,
      Math.PI
    ),
    roofMat
  );
  roofCurve.rotation.x = -Math.PI / 2;
  roofCurve.scale.set(1, 1, 0.36);
  roofCurve.position.set(0, 2.9 + carH - 0.25, bodyZOffset);
  car.add(roofCurve);

  // Dải màu nhận diện tuyến sắc nét chạy dọc 2 hông và đỉnh nóc
  const stripeL = new THREE.Mesh(
    new THREE.BoxGeometry(1.0, 2.8, bodyLen + 0.5),
    liveryMat
  );
  stripeL.position.set(-carWid / 2 - 0.15, 5.4, bodyZOffset);
  const stripeR = stripeL.clone();
  stripeR.position.x = carWid / 2 + 0.15;
  car.add(stripeL, stripeR);

  const roofStripe = new THREE.Mesh(
    new THREE.BoxGeometry(carWid * 0.44, 1.35, bodyLen * 0.94),
    liveryMat
  );
  roofStripe.position.set(0, 2.9 + carH + 1.95, bodyZOffset);
  car.add(roofStripe);

  // Nền khung cửa sổ đen bóng + 5 ô cửa sổ hành khách phát sáng phân tách rõ ràng 2 bên toa
  const winFrameL = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 4.4, bodyLen * 0.88),
    glassDarkMat
  );
  winFrameL.position.set(-carWid / 2 - 0.12, 10.1, bodyZOffset);
  const winFrameR = winFrameL.clone();
  winFrameR.position.x = carWid / 2 + 0.12;
  car.add(winFrameL, winFrameR);

  const paneCount = carType === 'middle' ? 5 : 4;
  const paneSpacing = (bodyLen * 0.82) / paneCount;
  const paneGeo = new THREE.BoxGeometry(0.95, 3.2, paneSpacing * 0.72);
  for (let p = 0; p < paneCount; p++) {
    const zPos =
      bodyZOffset - (bodyLen * 0.82) / 2 + paneSpacing * (p + 0.5);
    const pL = new THREE.Mesh(paneGeo, windowGlowMat);
    pL.position.set(-carWid / 2 - 0.18, 10.1, zPos);
    const pR = pL.clone();
    pR.position.x = carWid / 2 + 0.18;
    car.add(pL, pR);
  }

  // Cụm điều hòa & bộ tiếp điện nóc toa
  const hvac1 = new THREE.Mesh(new THREE.BoxGeometry(7.2, 2.0, 7.8), bogieMat);
  hvac1.position.set(0, 2.9 + carH + 2.4, bodyZOffset - bodyLen * 0.24);
  const hvac2 = hvac1.clone();
  hvac2.position.z = bodyZOffset + bodyLen * 0.24;
  car.add(hvac1, hvac2);

  // Khớp nối cao su tối màu giữa các toa
  if (carType === 'middle') {
    const couplerGeo = new THREE.BoxGeometry(carWid * 0.78, carH * 0.86, 3.6);
    const cFront = new THREE.Mesh(couplerGeo, bogieMat);
    cFront.position.set(0, 2.9 + carH * 0.45, carLen / 2 + 1.4);
    const cRear = cFront.clone();
    cRear.position.z = -carLen / 2 - 1.4;
    car.add(cFront, cRear);
  }

  // Mũi tàu khí động học (toa đầu hướng +Z / toa cuối hướng -Z)
  if (carType === 'front' || carType === 'rear') {
    const dirSign = carType === 'front' ? 1 : -1;
    const noseGroup = new THREE.Group();
    noseGroup.position.set(0, 2.9, dirSign * (carLen * 0.28));

    const noseGeo = new THREE.CylinderGeometry(
      carWid * 0.24,
      carWid * 0.54,
      15.5,
      16
    );
    noseGeo.rotateX((dirSign * Math.PI) / 2);
    noseGeo.scale(1.0, 0.86, 1.0);
    const noseMesh = new THREE.Mesh(noseGeo, bodyMat);
    noseMesh.position.set(0, carH * 0.48, dirSign * 7.0);
    noseGroup.add(noseMesh);

    const noseBand = new THREE.Mesh(
      new THREE.BoxGeometry(carWid * 0.9, 2.6, 10.2),
      liveryMat
    );
    noseBand.position.set(0, 2.5, dirSign * 5.2);
    noseGroup.add(noseBand);

    // Kính lái toàn cảnh nghiêng sắc nét
    const windshield = new THREE.Mesh(
      new THREE.BoxGeometry(carWid * 0.78, 5.0, 6.6),
      glassDarkMat
    );
    windshield.rotation.x = dirSign * 0.42;
    windshield.position.set(0, 8.0, dirSign * 6.0);
    noseGroup.add(windshield);

    // Đèn pha LED trắng sáng (đầu tàu) hoặc đèn hậu đỏ rực (đuôi tàu)
    const lampMat = new THREE.MeshStandardMaterial({
      color: carType === 'front' ? 0xffffec : 0xff4d4f,
      emissive: carType === 'front' ? 0xfff2a6 : 0xff1e27,
      emissiveIntensity: 2.5,
      roughness: 0.08
    });
    const lampL = new THREE.Mesh(new THREE.SphereGeometry(1.65, 12, 12), lampMat);
    lampL.position.set(-3.4, 3.4, dirSign * 12.2);
    const lampR = lampL.clone();
    lampR.position.x = 3.4;
    noseGroup.add(lampL, lampR);

    car.add(noseGroup);
  }

  disableFrustumCulling(car);
  return car;
}

// =========================================================================
// TẠO CUSTOM LAYER THREE.JS GẮN TRỰC TIẾP VÀO MAPLIBRE GL v6
// =========================================================================
export function createMetroThreeCustomLayer(cities, getState) {
  let mapInstance = null;
  let renderer = null;
  let scene = null;
  let camera = null;
  let contentGroup = null;
  let dirLight = null;
  let hemiLight = null;
  let rimLight = null;

  let originMerc = null;
  let meterScale = 1;
  let worldMatrix = new THREE.Matrix4();

  let builtSignature = '';
  let animatedTrains = [];
  let animatedStations = [];
  let lastFrameNow = performance.now();

  const rotX90 = new THREE.Matrix4().makeRotationAxis(
    new THREE.Vector3(1, 0, 0),
    Math.PI / 2
  );

  function lngLatToLocal(lngLat, altMeters = 0) {
    const mc = maplibregl.MercatorCoordinate.fromLngLat(lngLat, 0);
    return new THREE.Vector3(
      (mc.x - originMerc.x) / meterScale,
      altMeters,
      -(mc.y - originMerc.y) / meterScale
    );
  }

  function updateOrigin(anchorLngLat) {
    originMerc = maplibregl.MercatorCoordinate.fromLngLat(anchorLngLat, 0);
    meterScale = originMerc.meterInMercatorCoordinateUnits();
    worldMatrix = new THREE.Matrix4()
      .makeTranslation(originMerc.x, originMerc.y, originMerc.z)
      .scale(new THREE.Vector3(meterScale, meterScale, meterScale))
      .multiply(rotX90);
  }

  function clearSceneContent() {
    if (!contentGroup) return;
    while (contentGroup.children.length > 0) {
      const child = contentGroup.children[0];
      disposeObject3D(child);
      contentGroup.remove(child);
    }
    animatedTrains = [];
    animatedStations = [];
  }

  function findNearestCity(map) {
    const c = map.getCenter();
    let best = cities[0];
    let bestD = Infinity;
    for (const city of cities) {
      const d = Math.hypot(city.center[0] - c.lng, city.center[1] - c.lat);
      if (d < bestD) {
        bestD = d;
        best = city;
      }
    }
    return bestD < 1.35 ? best : null;
  }

  function rebuildScene(targetCity, selectedLineId, statusFilter, isDark) {
    clearSceneContent();
    if (!targetCity || !contentGroup) return;

    updateOrigin(targetCity.center);

    // Chiếu sáng kiến trúc tương phản cao để các cạnh 3D tách sáng–tối rõ nét
    if (hemiLight && dirLight && rimLight) {
      hemiLight.color.setHex(isDark ? 0xd8e8ff : 0xffffff);
      hemiLight.groundColor.setHex(isDark ? 0x221520 : 0x6b5d50);
      hemiLight.intensity = isDark ? 1.05 : 1.25;
      dirLight.color.setHex(isDark ? 0xffe4b8 : 0xfff8eb);
      dirLight.intensity = isDark ? 1.9 : 2.35;
      rimLight.intensity = isDark ? 1.15 : 0.9;
    }

    const linesToBuild = selectedLineId
      ? targetCity.lines.filter((l) => l.id === selectedLineId)
      : targetCity.lines.filter(
          (l) => statusFilter === 'all' || l.status === statusFilter
        );

    const isHighlighted = Boolean(selectedLineId);

    for (const line of linesToBuild) {
      if (!line.stations || line.stations.length < 2) continue;

      const deckY =
        line.status === 'operating'
          ? VIADUCT_ELEVATION + 2
          : VIADUCT_ELEVATION;
      const stationPts = line.stations.map((s) => lngLatToLocal(s.coord, deckY));

      const curve = new THREE.CatmullRomCurve3(stationPts, false, 'centripetal', 0.35);
      const totalLen = Math.max(curve.getLength(), 100);
      const sampleCount = Math.min(280, Math.max(54, Math.round(totalLen / 100)));

      const sampledPoints = [];
      const sampledTangents = [];
      for (let i = 0; i <= sampleCount; i++) {
        const u = i / sampleCount;
        sampledPoints.push(curve.getPointAt(u));
        sampledTangents.push(curve.getTangentAt(u).normalize());
      }

      const lineColor = new THREE.Color(line.color);
      const halfW = isHighlighted ? 17.5 : 12.5;

      // 1. Dầm cầu cạn bê tông 3D (hình hộp vát đáy sắc nét)
      const deckProfile = [
        [-halfW, deckY],
        [halfW, deckY],
        [halfW * 0.86, deckY - 7.8],
        [-halfW * 0.86, deckY - 7.8]
      ];
      const deckGeo = buildCurvedRibbonGeometry(
        sampledPoints,
        sampledTangents,
        deckProfile
      );
      const deckMat = new THREE.MeshStandardMaterial({
        color: isDark ? 0x3b323d : 0xeee9df,
        roughness: 0.48,
        metalness: 0.16,
        side: THREE.DoubleSide
      });
      contentGroup.add(new THREE.Mesh(deckGeo, deckMat));

      // 2. Nền đá & tà vẹt sẫm tương phản trên mặt cầu cạn
      const bedProfile = [
        [-halfW * 0.74, deckY + 0.65],
        [halfW * 0.74, deckY + 0.65],
        [halfW * 0.74, deckY],
        [-halfW * 0.74, deckY]
      ];
      contentGroup.add(
        new THREE.Mesh(
          buildCurvedRibbonGeometry(sampledPoints, sampledTangents, bedProfile),
          new THREE.MeshStandardMaterial({
            color: 0x1c1b22,
            roughness: 0.82,
            metalness: 0.18,
            side: THREE.DoubleSide
          })
        )
      );

      // 3. Hai dải lan can LED phát sáng sắc nét mang màu đặc trưng của tuyến
      const ledMat = new THREE.MeshStandardMaterial({
        color: lineColor,
        emissive: lineColor,
        emissiveIntensity: isHighlighted ? (isDark ? 1.55 : 0.88) : isDark ? 0.9 : 0.48,
        roughness: 0.18,
        metalness: 0.32,
        side: THREE.DoubleSide
      });

      const leftLedProfile = [
        [-halfW - 1.7, deckY + 3.8],
        [-halfW + 1.5, deckY + 3.8],
        [-halfW + 1.5, deckY - 2.2],
        [-halfW - 1.7, deckY - 2.2]
      ];
      const rightLedProfile = [
        [halfW - 1.5, deckY + 3.8],
        [halfW + 1.7, deckY + 3.8],
        [halfW + 1.7, deckY - 2.2],
        [halfW - 1.5, deckY - 2.2]
      ];
      contentGroup.add(
        new THREE.Mesh(
          buildCurvedRibbonGeometry(sampledPoints, sampledTangents, leftLedProfile),
          ledMat
        ),
        new THREE.Mesh(
          buildCurvedRibbonGeometry(sampledPoints, sampledTangents, rightLedProfile),
          ledMat
        )
      );

      // 4. Đôi ray thép sáng bóng chạy dọc trên mặt cầu cạn
      const railMat = new THREE.MeshStandardMaterial({
        color: 0xf1f6fc,
        emissive: 0xa7c4e0,
        emissiveIntensity: 0.28,
        roughness: 0.14,
        metalness: 0.92,
        side: THREE.DoubleSide
      });
      const railOffset = halfW * 0.35;
      const railL = [
        [-railOffset - 1.05, deckY + 1.85],
        [-railOffset + 1.05, deckY + 1.85],
        [-railOffset + 1.05, deckY + 0.6],
        [-railOffset - 1.05, deckY + 0.6]
      ];
      const railR = [
        [railOffset - 1.05, deckY + 1.85],
        [railOffset + 1.05, deckY + 1.85],
        [railOffset + 1.05, deckY + 0.6],
        [railOffset - 1.05, deckY + 0.6]
      ];
      contentGroup.add(
        new THREE.Mesh(
          buildCurvedRibbonGeometry(sampledPoints, sampledTangents, railL),
          railMat
        ),
        new THREE.Mesh(
          buildCurvedRibbonGeometry(sampledPoints, sampledTangents, railR),
          railMat
        )
      );

      // 5. Hàng trụ cầu chữ T bê tông 3D + khung cổng điện khí hóa (Catenary Gantries) sắc nét
      const pierCount = Math.min(54, Math.max(9, Math.round(totalLen / 300)));
      const pierMat = new THREE.MeshStandardMaterial({
        color: isDark ? 0x675e66 : 0xc5beb3,
        roughness: 0.58,
        metalness: 0.14
      });
      const gantryMat = new THREE.MeshStandardMaterial({
        color: isDark ? 0x9aa4b2 : 0x3b4252,
        roughness: 0.32,
        metalness: 0.72
      });

      const colGeo = new THREE.CylinderGeometry(3.6, 4.6, deckY - 7.4, 8);
      const capGeo = new THREE.BoxGeometry(halfW * 1.9, 5.0, 7.8);
      const plinthGeo = new THREE.CylinderGeometry(6.2, 7.2, 3.6, 8);
      const postGeo = new THREE.BoxGeometry(1.5, 16, 1.5);
      const beamGeo = new THREE.BoxGeometry(halfW * 1.95, 1.6, 1.8);

      for (let k = 1; k < pierCount; k++) {
        const u = k / pierCount;
        const pt = curve.getPointAt(u);
        const tg = curve.getTangentAt(u).normalize();
        const yaw = Math.atan2(tg.x, tg.z);

        const pier = new THREE.Group();
        pier.position.set(pt.x, 0, pt.z);
        pier.rotation.y = yaw;

        const col = new THREE.Mesh(colGeo, pierMat);
        col.position.y = (deckY - 7.4) / 2;
        const cap = new THREE.Mesh(capGeo, pierMat);
        cap.position.y = deckY - 7.6;
        const plinth = new THREE.Mesh(plinthGeo, pierMat);
        plinth.position.y = 1.8;
        pier.add(col, cap, plinth);

        // Cổng khung thép điện khí hóa trên cao mỗi 2 nhịp trụ (khi highlight tuyến)
        if (isHighlighted && k % 2 === 0) {
          const postL = new THREE.Mesh(postGeo, gantryMat);
          postL.position.set(-halfW + 0.6, deckY + 8, 0);
          const postR = new THREE.Mesh(postGeo, gantryMat);
          postR.position.set(halfW - 0.6, deckY + 8, 0);
          const topBeam = new THREE.Mesh(beamGeo, gantryMat);
          topBeam.position.set(0, deckY + 15.8, 0);
          pier.add(postL, postR, topBeam);
        }

        contentGroup.add(pier);
      }

      // 6. Các Nhà ga Metro 3D mái vòm kính đặt đúng tọa độ GPS & có sảnh chân mặt đất
      const stationSupportGeo = new THREE.BoxGeometry(18, deckY, 28);
      const stationSupportMat = new THREE.MeshStandardMaterial({
        color: isDark ? 0x4b404b : 0xdad4ca,
        roughness: 0.5,
        metalness: 0.16
      });
      const groundPadGeo = new THREE.CylinderGeometry(28, 30, 2.2, 24);
      const groundPadMat = new THREE.MeshStandardMaterial({
        color: lineColor,
        emissive: lineColor,
        emissiveIntensity: isHighlighted ? 0.5 : 0.25,
        transparent: true,
        opacity: 0.45,
        roughness: 0.4
      });

      line.stations.forEach((st, idx) => {
        const pos = stationPts[idx];
        const prev = stationPts[Math.max(0, idx - 1)];
        const next = stationPts[Math.min(stationPts.length - 1, idx + 1)];
        const dirVec = new THREE.Vector3().subVectors(next, prev);
        const yaw = Math.atan2(dirVec.x, dirVec.z);

        // Đế phát sáng tròn đánh dấu vị trí nhà ga ngay trên mặt phố
        const pad = new THREE.Mesh(groundPadGeo, groundPadMat);
        pad.position.set(pos.x, 1.1, pos.z);
        contentGroup.add(pad);

        // Khối sảnh thang cuốn & trụ nhà ga nối xuống mặt phố (y = 0 -> deckY)
        const support = new THREE.Mesh(stationSupportGeo, stationSupportMat);
        support.position.set(pos.x, deckY / 2, pos.z);
        support.rotation.y = yaw;
        addCrispEdges(support, 0x1a1e28, 0.32);
        contentGroup.add(support);

        // Khối kiến trúc nhà ga 3D mái vòm kính trên cao
        const { group: stGroup, beaconGroup } = createStationModel(
          line.color,
          isDark,
          isHighlighted
        );
        stGroup.position.set(pos.x, deckY + 1.4, pos.z);
        stGroup.rotation.y = yaw;
        contentGroup.add(stGroup);

        animatedStations.push({
          group: stGroup,
          beaconGroup,
          baseY: deckY + 1.4
        });
      });

      // 7. Đoàn tàu Metro 3D 3 toa mũi khí động học chạy nổi trên đỉnh ray thép!
      const trainsPerLine = isHighlighted ? 2 : 1;
      for (let tIdx = 0; tIdx < trainsPerLine; tIdx++) {
        const frontCar = createTrainCarMesh(line.color, 'front', isDark);
        const midCar = createTrainCarMesh(line.color, 'middle', isDark);
        const rearCar = createTrainCarMesh(line.color, 'rear', isDark);
        contentGroup.add(frontCar, midCar, rearCar);

        animatedTrains.push({
          curve,
          totalLen,
          cars: [frontCar, midCar, rearCar],
          dist: totalLen * (tIdx === 0 ? 0.25 : 0.72),
          dir: tIdx === 0 ? 1 : -1,
          speed: Math.max(250, totalLen * (isHighlighted ? 0.052 : 0.045)),
          baseY: deckY + 1.85
        });
      }
    }

    disableFrustumCulling(contentGroup);
  }

  return {
    id: 'metro-threejs-3d',
    type: 'custom',
    renderingMode: '3d',

    onAdd(map, gl) {
      mapInstance = map;
      camera = new THREE.Camera();
      scene = new THREE.Scene();

      // Ánh sáng 3 điểm tương phản sắc nét chuẩn sa bàn kiến trúc 3D
      hemiLight = new THREE.HemisphereLight(0xffffff, 0x6b5d50, 1.25);
      hemiLight.position.set(0, 1, 0);
      scene.add(hemiLight);

      dirLight = new THREE.DirectionalLight(0xfff8eb, 2.35);
      dirLight.position.set(0.68, 1.0, 0.52).normalize();
      scene.add(dirLight);

      rimLight = new THREE.DirectionalLight(0x9bd3ff, 0.95);
      rimLight.position.set(-0.72, 0.58, -0.58).normalize();
      scene.add(rimLight);

      contentGroup = new THREE.Group();
      scene.add(contentGroup);

      updateOrigin(cities[0].center);

      renderer = new THREE.WebGLRenderer({
        canvas: map.getCanvas(),
        context: gl,
        antialias: true
      });
      renderer.autoClear = false;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      builtSignature = '';
    },

    render(gl, args) {
      if (!mapInstance || !renderer || !scene || !camera) return;

      const zoom = mapInstance.getZoom();
      const st = getState();

      if (zoom < 10.4) {
        return;
      }

      let targetCity = st.selectedCityId
        ? cities.find((c) => c.id === st.selectedCityId) || null
        : findNearestCity(mapInstance);

      if (!targetCity) return;

      const sig = `${targetCity.id}|${st.selectedLineId || 'all'}|${st.statusFilter}|${st.mapTheme}`;
      if (sig !== builtSignature) {
        builtSignature = sig;
        rebuildScene(targetCity, st.selectedLineId, st.statusFilter, st.mapTheme === 'dark');
      }

      const now = performance.now();
      const dt = Math.min((now - lastFrameNow) / 1000, 0.05);
      lastFrameNow = now;

      // Tăng tỉ lệ kiến trúc ~22% để từng ô cửa sổ tàu, mái vòm kính & khung thép cực rõ nét
      const unitScale = Math.max(
        0.82,
        Math.min(2.95, Math.pow(2, 14.55 - zoom) * 0.92)
      );

      for (const stObj of animatedStations) {
        stObj.group.scale.setScalar(unitScale);
        stObj.beaconGroup.rotation.y = (now * 0.0014) % (Math.PI * 2);
        stObj.beaconGroup.position.y =
          5.2 + 32 * 0.56 + 14 + Math.sin(now * 0.003) * 2.4;
      }

      const carSpacing = 46 * unitScale;
      for (const tr of animatedTrains) {
        if (st.isPlaying) {
          tr.dist += tr.speed * dt * tr.dir;
          if (tr.dist >= tr.totalLen - carSpacing * 0.3) {
            tr.dist = tr.totalLen - carSpacing * 0.3;
            tr.dir = -1;
          } else if (tr.dist <= carSpacing * 0.3) {
            tr.dist = carSpacing * 0.3;
            tr.dir = 1;
          }
        }

        for (let c = 0; c < 3; c++) {
          const carMesh = tr.cars[c];
          const carDist = tr.dist - c * carSpacing * tr.dir;
          const clamped = Math.max(0, Math.min(tr.totalLen, carDist));
          const u = clamped / tr.totalLen;

          const pos = tr.curve.getPointAt(u);
          const tan = tr.curve.getTangentAt(u).normalize();
          const yaw = Math.atan2(tan.x * tr.dir, tan.z * tr.dir);

          carMesh.position.set(pos.x, tr.baseY, pos.z);
          carMesh.rotation.set(0, yaw, 0);
          carMesh.scale.setScalar(unitScale);
          carMesh.visible =
            carDist >= -carSpacing * 0.25 &&
            carDist <= tr.totalLen + carSpacing * 0.25;
        }
      }

      const rawMatrix =
        args?.defaultProjectionData?.mainMatrix ||
        args?.modelViewProjectionMatrix ||
        args;
      if (!rawMatrix) return;

      const m = new THREE.Matrix4().fromArray(rawMatrix);
      camera.projectionMatrix = m.multiply(worldMatrix);

      renderer.resetState();
      renderer.render(scene, camera);

      if (st.isPlaying) {
        mapInstance.triggerRepaint();
      }
    },

    onRemove() {
      clearSceneContent();
      builtSignature = '';
      mapInstance = null;
      renderer = null;
      scene = null;
      camera = null;
      contentGroup = null;
    }
  };
}
