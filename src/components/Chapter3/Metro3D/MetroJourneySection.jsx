import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import {
  ArrowRight,
  Compass,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  Play,
  Plus,
  Minus,
  RotateCcw,
  Satellite,
  SkipForward,
  Sun,
  TrainFront,
  X
} from 'lucide-react';
import {
  ALL_STATIONS,
  CHU_LAI_EXTENSION,
  COLORS,
  DEPOT_HOI_AN_COORD,
  DRAGON_BRIDGE_COORD,
  JOURNEY_ROUTES,
  LRT2_BEACH_SPUR,
  LRT2_SAMPLER,
  MRT2_SAMPLER,
  OVERVIEW_CAMERA,
  STATION_NODES,
  TRAN_THI_LY_BRIDGE_COORD,
  getRouteSampler,
  getStopMeters
} from './metroData';
import { createMetroThreeCustomLayer } from './metroThreeCustomLayer';

// Bắt buộc cấu hình worker URL cho Vite + MapLibre GL v6
maplibregl.setWorkerUrl(maplibreWorkerUrl);

const FONT_ANTON = "'Anton', 'Oswald', sans-serif";
const FONT_ACME = "'Acme', 'Oswald', sans-serif";
const FONT_GOOGLE_SANS = "'Google Sans', 'Plus Jakarta Sans', sans-serif";

const LIBERTY_STYLE_URL = 'https://tiles.openfreemap.org/styles/liberty';

// Style Vệ tinh Cinematic (mặc định): Esri World Imagery có lọc chiều sâu + nhà 3D thật OSM + nhãn đường/sông/khu vực sắc nét
function buildSatelliteStyle() {
  return {
    version: 8,
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    sources: {
      'esri-satellite': {
        type: 'raster',
        tiles: [
          'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
        ],
        tileSize: 256,
        maxzoom: 18,
        attribution: 'Esri World Imagery'
      },
      'openmaptiles-labels': {
        type: 'vector',
        url: 'https://tiles.openfreemap.org/planet'
      }
    },
    layers: [
      {
        id: 'esri-imagery-layer',
        type: 'raster',
        source: 'esri-satellite',
        paint: {
          // Lớp lọc Cinematic hơi trầm & tương phản rõ để tuyến Cam/Tím và tàu Đỏ-Vàng nổi bật rực rỡ
          'raster-brightness-max': 0.72,
          'raster-contrast': 0.15,
          'raster-saturation': -0.15
        }
      },
      {
        id: 'sat-water-labels',
        type: 'symbol',
        source: 'openmaptiles-labels',
        'source-layer': 'water_name',
        minzoom: 11.0,
        layout: {
          'text-field': ['coalesce', ['get', 'name:vi'], ['get', 'name']],
          'text-font': ['Noto Sans Bold'],
          'text-size': 12,
          'text-letter-spacing': 0.14
        },
        paint: {
          'text-color': '#93C5FD',
          'text-halo-color': 'rgba(10,20,29,0.9)',
          'text-halo-width': 1.8
        }
      },
      {
        id: 'sat-road-labels',
        type: 'symbol',
        source: 'openmaptiles-labels',
        'source-layer': 'transportation_name',
        minzoom: 13.5,
        filter: ['in', ['get', 'class'], ['literal', ['motorway', 'trunk', 'primary', 'secondary', 'tertiary']]],
        layout: {
          'symbol-placement': 'line',
          'symbol-spacing': 520,
          'text-field': ['coalesce', ['get', 'name:vi'], ['get', 'name']],
          'text-font': ['Noto Sans Bold'],
          'text-size': 11.5
        },
        paint: {
          'text-color': '#FFFDF5',
          'text-halo-color': 'rgba(15,15,17,0.92)',
          'text-halo-width': 1.8
        }
      },
      {
        id: 'sat-place-labels',
        type: 'symbol',
        source: 'openmaptiles-labels',
        'source-layer': 'place',
        minzoom: 10.5,
        filter: ['in', ['get', 'class'], ['literal', ['city', 'town', 'suburb']]],
        layout: {
          'text-field': ['coalesce', ['get', 'name:vi'], ['get', 'name']],
          'text-font': ['Noto Sans Bold'],
          'text-size': ['interpolate', ['linear'], ['zoom'], 10.5, 11.5, 14, 13.5]
        },
        paint: {
          'text-color': '#F3EFE4',
          'text-halo-color': 'rgba(15,15,17,0.92)',
          'text-halo-width': 2.0
        }
      }
    ]
  };
}

// =========================================================================
// LỚP TÒA NHÀ 3D THẬT MAPLIBRE PHONG CÁCH SA BÀN KIẾN TRÚC PHÂN TẦNG CHIỀU CAO
// =========================================================================
function getArchitecturalBuildingColor(styleMode) {
  const heightExpr = ['coalesce', ['get', 'render_height'], 8];
  if (styleMode === 'day') {
    // Ngày 3D: thấp (0–15m) trắng ngà #EFECE4, trung tầng (15–40m) xám đá #D6D3CB, cao ốc (>40m) kính xanh ghi #B8C4CC
    return [
      'interpolate',
      ['linear'],
      heightExpr,
      0,
      '#EFECE4',
      15,
      '#EFECE4',
      28,
      '#D6D3CB',
      40,
      '#D6D3CB',
      55,
      '#B8C4CC',
      120,
      '#A6B5BF'
    ];
  }
  if (styleMode === 'night') {
    // Đêm 3D: thấp #232020, cao tầng #322E2D sang trọng không bệt nâu
    return [
      'interpolate',
      ['linear'],
      heightExpr,
      0,
      '#232020',
      15,
      '#252222',
      40,
      '#322E2D',
      100,
      '#3C3736'
    ];
  }
  // Vệ tinh Cinematic: tông kiến trúc sáng nhẹ có chiều sâu
  return [
    'interpolate',
    ['linear'],
    heightExpr,
    0,
    '#E5E1D8',
    15,
    '#D6D2C9',
    40,
    '#B8C4CC',
    100,
    '#9FB0BC'
  ];
}

function setupDetailedArchitecturalBuildings(map, styleMode) {
  // Ẩn khối building-3d mặc định của style để dùng lớp kiến trúc phân tầng thống nhất
  if (map.getLayer('building-3d')) {
    try {
      map.setLayoutProperty('building-3d', 'visibility', 'none');
    } catch {
      // Bỏ qua an toàn
    }
  }

  const sourceId = styleMode === 'satellite' ? 'openmaptiles-labels' : 'openmaptiles';
  const styleObj = map.getStyle();
  if (!styleObj?.sources?.[sourceId]) return;

  const minZ = styleMode === 'satellite' ? 12.6 : 12.0;
  const opacity = styleMode === 'satellite' ? 0.72 : 0.94;
  const heightExpr = ['coalesce', ['get', 'render_height'], 8];
  const baseExpr = ['coalesce', ['get', 'render_min_height'], 0];

  const beforeId =
    map.getLayer('danang-metro-3d-layer')
      ? 'danang-metro-3d-layer'
      : map.getLayer('sat-road-labels')
      ? 'sat-road-labels'
      : map.getLayer('highway-name-major')
      ? 'highway-name-major'
      : undefined;

  if (!map.getLayer('arch-bldg-osm-3d')) {
    map.addLayer(
      {
        id: 'arch-bldg-osm-3d',
        type: 'fill-extrusion',
        source: sourceId,
        'source-layer': 'building',
        minzoom: minZ,
        filter: ['!=', ['get', 'hide_3d'], true],
        paint: {
          'fill-extrusion-color': getArchitecturalBuildingColor(styleMode),
          'fill-extrusion-height': heightExpr,
          'fill-extrusion-base': baseExpr,
          'fill-extrusion-opacity': opacity,
          'fill-extrusion-vertical-gradient': true
        }
      },
      beforeId
    );
  } else {
    map.setPaintProperty('arch-bldg-osm-3d', 'fill-extrusion-color', getArchitecturalBuildingColor(styleMode));
    map.setPaintProperty('arch-bldg-osm-3d', 'fill-extrusion-opacity', opacity);
    map.setPaintProperty('arch-bldg-osm-3d', 'fill-extrusion-vertical-gradient', true);
  }

  // Viền sáng nhẹ trên đỉnh nhà cao tầng ở chế độ Đêm 3D để nổi bật hình khối kiến trúc
  const showNightRim = styleMode === 'night';
  if (!map.getLayer('arch-bldg-night-rim')) {
    map.addLayer(
      {
        id: 'arch-bldg-night-rim',
        type: 'fill-extrusion',
        source: sourceId,
        'source-layer': 'building',
        minzoom: minZ,
        filter: ['all', ['!=', ['get', 'hide_3d'], true], ['>=', heightExpr, 18]],
        layout: {
          visibility: showNightRim ? 'visible' : 'none'
        },
        paint: {
          'fill-extrusion-color': '#5C5450',
          'fill-extrusion-base': ['max', 0, ['-', heightExpr, 0.15]],
          'fill-extrusion-height': ['+', heightExpr, 0.75],
          'fill-extrusion-opacity': 0.88,
          'fill-extrusion-vertical-gradient': false
        }
      },
      beforeId
    );
  } else {
    map.setLayoutProperty('arch-bldg-night-rim', 'visibility', showNightRim ? 'visible' : 'none');
  }
}

// =========================================================================
// TÔ MÀU BẢN ĐỒ BÁO CHÍ ĐÊM 3D / NGÀY 3D + BẦU TRỜI ATMOSPHERIC HAZE
// =========================================================================
const HIDDEN_LAYERS_REGEX =
  /poi|shop|amenity|transit|bus|hospital|school|label_other|shield|one_way|natural_earth|highway-name-path|highway-name-minor|airport|aerodrome_label/i;

function applyEditorialMapStyling(map, styleMode) {
  const style = map.getStyle();
  if (!style?.layers) return;

  const safePaint = (id, prop, val) => {
    try {
      map.setPaintProperty(id, prop, val);
    } catch {
      // Bỏ qua an toàn
    }
  };
  const safeLayout = (id, prop, val) => {
    try {
      map.setLayoutProperty(id, prop, val);
    } catch {
      // Bỏ qua an toàn
    }
  };

  if (styleMode !== 'satellite') {
    style.layers.forEach((layer) => {
      const id = layer.id || '';
      if (
        id.startsWith('mrt2-') ||
        id.startsWith('lrt2-') ||
        id.startsWith('chulai-') ||
        id.startsWith('stations-') ||
        id.startsWith('landmarks-') ||
        id.startsWith('arch-bldg-') ||
        id.startsWith('active-roads-') ||
        id.startsWith('active-landmarks-') ||
        id === 'danang-metro-3d-layer'
      ) {
        return;
      }

      const srcLayer = layer['source-layer'] || '';
      const key = `${id} ${srcLayer}`.toLowerCase();

      if (HIDDEN_LAYERS_REGEX.test(key)) {
        safeLayout(id, 'visibility', 'none');
        return;
      }

      if (id === 'highway-name-major') {
        safeLayout(id, 'symbol-spacing', 580);
      }

      const isNight = styleMode === 'night';

      if (layer.type === 'background') {
        safePaint(id, 'background-color', isNight ? '#141212' : '#EFE6D2');
      } else if (layer.type === 'fill') {
        if (id === 'water') {
          safePaint(id, 'fill-color', isNight ? '#0A141D' : '#4F93A8');
        } else if (id === 'building') {
          safePaint(id, 'fill-color', isNight ? '#1E1B1A' : '#E2C9A6');
          safePaint(id, 'fill-outline-color', isNight ? '#2C2725' : '#C9A77E');
          safePaint(id, 'fill-opacity', 0.92);
        } else if (/park|wood|grass|wetland|pitch|cemetery/.test(id)) {
          safePaint(id, 'fill-color', isNight ? '#18211A' : '#A9C98F');
        } else if (/sand/.test(id)) {
          safePaint(id, 'fill-color', isNight ? '#1F1C17' : '#F2DDA4');
        } else {
          safePaint(id, 'fill-color', isNight ? '#141212' : '#EFE6D2');
          if (/pattern/.test(id)) {
            safePaint(id, 'fill-opacity', 0);
          }
        }
      } else if (layer.type === 'fill-extrusion' && id === 'building-3d') {
        try {
          map.setLayerZoomRange('building-3d', 12.0, 24);
        } catch {
          // Bỏ qua
        }
        if (isNight) {
          // Đêm 3D: khối nhà tối ánh đồng ấm, cao ốc bắt sáng vàng cam
          safePaint(id, 'fill-extrusion-color', [
            'interpolate',
            ['linear'],
            ['coalesce', ['get', 'render_height'], 12],
            0,
            '#2E2724',
            20,
            '#4A3A31',
            45,
            '#6E4E3A',
            80,
            '#9C6A40',
            140,
            '#D19A4C'
          ]);
        } else {
          // Ngày 3D: dải màu nắng ấm theo chiều cao (cát → cam đất → đỏ gạch → xanh kính cao ốc)
          safePaint(id, 'fill-extrusion-color', [
            'interpolate',
            ['linear'],
            ['coalesce', ['get', 'render_height'], 12],
            0,
            '#E9C99A',
            12,
            '#E0A96E',
            30,
            '#C9784E',
            60,
            '#A35440',
            100,
            '#5E7E9C',
            160,
            '#3F6485'
          ]);
        }
        safePaint(id, 'fill-extrusion-opacity', 0.96);
        safePaint(id, 'fill-extrusion-vertical-gradient', true);
      } else if (layer.type === 'line') {
        if (/waterway/.test(id)) {
          safePaint(id, 'line-color', isNight ? '#0A141D' : '#4F93A8');
        } else if (/boundary/.test(id)) {
          safePaint(id, 'line-color', isNight ? '#302927' : '#BDB4A0');
        } else if (/park_outline/.test(id)) {
          safePaint(id, 'line-color', isNight ? '#1D221D' : '#8DB273');
        } else if (/casing/.test(id)) {
          safePaint(id, 'line-color', isNight ? '#1A1717' : '#C9B999');
        } else if (/rail/.test(id)) {
          safePaint(id, 'line-color', isNight ? '#262222' : '#B8AB92');
        } else if (/motorway|trunk_primary/.test(id)) {
          safePaint(id, 'line-color', isNight ? '#3A302C' : '#FFF8E7');
        } else {
          safePaint(id, 'line-color', isNight ? '#2A2525' : '#FBF5E6');
        }
      } else if (layer.type === 'symbol') {
        if (/water/.test(id)) {
          safePaint(id, 'text-color', isNight ? '#4E788E' : '#3E6B75');
          safePaint(
            id,
            'text-halo-color',
            isNight ? 'rgba(10,20,29,0.92)' : 'rgba(234,228,211,0.88)'
          );
        } else if (/highway-name/.test(id)) {
          safePaint(id, 'text-color', isNight ? '#8E837A' : '#534C44');
          safePaint(
            id,
            'text-halo-color',
            isNight ? 'rgba(20,18,18,0.94)' : 'rgba(247,244,235,0.9)'
          );
        } else {
          safePaint(id, 'text-color', isNight ? '#C2B9AC' : '#3C3630');
          safePaint(
            id,
            'text-halo-color',
            isNight ? 'rgba(20,18,18,0.95)' : 'rgba(234,228,211,0.9)'
          );
        }
      }
    });
  }

  // Ánh sáng khối 3D cho tòa nhà OSM (đồng bộ góc nắng xiên với Three.js để khối nhà có sáng – tối sắc nét)
  if (typeof map.setLight === 'function') {
    try {
      map.setLight({
        anchor: 'viewport',
        color: styleMode === 'night' ? '#FFD7A3' : '#FFF4DC',
        intensity: styleMode === 'night' ? 0.58 : 0.48,
        position: [1.35, 215, 42]
      });
    } catch {
      // Bỏ qua an toàn
    }
  }

  // Bầu trời & sương mù chân trời tăng chiều sâu 3D ở góc nhìn thấp pitch 68–72
  if (typeof map.setSky === 'function') {
    try {
      if (styleMode === 'satellite') {
        map.setSky({
          'sky-color': '#182433',
          'sky-horizon-blend': 0.52,
          'horizon-color': '#4A3F38',
          'horizon-fog-blend': 0.72,
          'fog-color': '#242220',
          'fog-ground-blend': 0.42,
          'atmosphere-blend': 0.68
        });
      } else if (styleMode === 'night') {
        map.setSky({
          'sky-color': '#0C0A0E',
          'sky-horizon-blend': 0.5,
          'horizon-color': '#261A18',
          'horizon-fog-blend': 0.72,
          'fog-color': '#141212',
          'fog-ground-blend': 0.45,
          'atmosphere-blend': 0.65
        });
      } else {
        map.setSky({
          'sky-color': '#B9CCD4',
          'sky-horizon-blend': 0.55,
          'horizon-color': '#EEE8D8',
          'horizon-fog-blend': 0.78,
          'fog-color': '#EAE4D3',
          'fog-ground-blend': 0.5,
          'atmosphere-blend': 0.72
        });
      }
    } catch {
      // Bỏ qua an toàn
    }
  }
}

function lerpAngleDeg(from, to, t) {
  const diff = ((to - from + 540) % 360) - 180;
  return from + diff * t;
}

export default function MetroJourneySection() {
  const containerRef = useRef(null);
  const mapHostRef = useRef(null);
  const mapRef = useRef(null);
  const rafRef = useRef(null);
  const lastFrameRef = useRef(0);
  const introFlownRef = useRef(false);
  // Một instance lớp 3D Three.js duy nhất, tái sử dụng khi đổi Vệ tinh / Đêm 3D / Ngày 3D
  const metroLayerRef = useRef(null);

  const [mapReady, setMapReady] = useState(false);
  // Đặt Vệ tinh Cinematic làm chế độ mặc định ngay khi mở trang
  const [viewMode, setViewMode] = useState('satellite'); // 'satellite' | 'night' | 'day'
  const [routeId, setRouteId] = useState('mrt2'); // 'mrt2' | 'lrt2_mrt2'
  const [mode, setMode] = useState('overview'); // 'overview' | 'running' | 'stopped' | 'finished'
  const [paused, setPaused] = useState(false);
  const [activeStopIndex, setActiveStopIndex] = useState(0);
  const [showIntroPicker, setShowIntroPicker] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [isApproaching, setIsApproaching] = useState(false);

  const runtimeRef = useRef({
    routeId: 'mrt2',
    mode: 'overview',
    paused: false,
    mapStyle: 'satellite',
    distanceMeters: 0,
    targetStopIndex: 0,
    activeStationId: null,
    highlightedStationId: null,
    chaseBearing: -25,
    lastProgressEmit: 0
  });

  const route = JOURNEY_ROUTES[routeId];
  const currentStop = route.stops[activeStopIndex] || route.stops[0];
  const currentStation = STATION_NODES[currentStop.stationId];

  const todTitle =
    currentStop.useLrtContext && currentStation.lrtTitle
      ? currentStation.lrtTitle
      : currentStation.name;
  const todBullets =
    currentStop.useLrtContext && currentStation.lrtBullets
      ? currentStation.lrtBullets
      : currentStation.bullets;

  const computeEvenTimelinePct = useCallback((rId, distMeters) => {
    const stopsM = getStopMeters(rId);
    const n = stopsM.length;
    if (n <= 1) return 0;
    if (distMeters <= stopsM[0]) return 0;
    if (distMeters >= stopsM[n - 1]) return 100;
    for (let i = 0; i < n - 1; i++) {
      if (distMeters >= stopsM[i] && distMeters <= stopsM[i + 1]) {
        const seg = Math.max(1, stopsM[i + 1] - stopsM[i]);
        const frac = (distMeters - stopsM[i]) / seg;
        return ((i + frac) / (n - 1)) * 100;
      }
    }
    return 0;
  }, []);

  // Làm nổi bật đường giao thông kết nối và địa danh lân cận khi tiếp cận / dừng tại điểm trung chuyển
  const updateStationHighlights = useCallback((stationIdOrNull) => {
    runtimeRef.current.highlightedStationId = stationIdOrNull || null;
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;

    const roadsSrc = map.getSource('active-roads-source');
    const landmarksSrc = map.getSource('active-landmarks-source');
    const st = stationIdOrNull ? STATION_NODES[stationIdOrNull] : null;

    if (roadsSrc) {
      roadsSrc.setData({
        type: 'FeatureCollection',
        features: (st?.highlightRoads || []).map((r) => ({
          type: 'Feature',
          properties: { name: r.name },
          geometry: { type: 'LineString', coordinates: r.coords }
        }))
      });
    }

    if (landmarksSrc) {
      landmarksSrc.setData({
        type: 'FeatureCollection',
        features: (st?.highlightLandmarks || []).map((lm) => ({
          type: 'Feature',
          properties: { name: lm.name },
          geometry: { type: 'Point', coordinates: lm.coord }
        }))
      });
    }
  }, []);

  // Chuyển sang góc nhìn rộng bao quát khu vực xung quanh, đường kết nối & địa danh khi dừng ga
  const flyToStation = useCallback((stationId, duration = 1600) => {
    const map = mapRef.current;
    const st = STATION_NODES[stationId];
    if (!map || !st) return;
    map.stop();
    const isWide = (containerRef.current?.clientWidth || 1024) >= 820;
    map.flyTo({
      center: st.camCenter || st.coord,
      zoom: st.camZoom || 14.9,
      pitch: st.camPitch || 55,
      bearing: st.camBearing ?? -30,
      padding: isWide
        ? { top: 28, bottom: 96, left: 28, right: 355 }
        : { top: 24, bottom: 108, left: 16, right: 16 },
      duration,
      essential: true
    });
  }, []);

  // Zoom out toàn cảnh (zoom 12) chỉ khi bấm Toàn cảnh hoặc kết thúc tại Hội An
  const flyToOverview = useCallback((duration = 1500) => {
    const map = mapRef.current;
    if (!map) return;
    map.stop();
    map.flyTo({
      center: OVERVIEW_CAMERA.center,
      zoom: OVERVIEW_CAMERA.zoom,
      pitch: OVERVIEW_CAMERA.pitch,
      bearing: OVERVIEW_CAMERA.bearing,
      padding: { top: 24, bottom: 88, left: 24, right: 24 },
      duration,
      essential: true
    });
  }, []);

  const stopAnimationLoop = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  // Camera bám tàu cận cảnh Hero Close-Up (zoom 16.2, pitch 68)
  const startAnimationLoop = useCallback(() => {
    stopAnimationLoop();
    lastFrameRef.current = performance.now();

    const tick = (now) => {
      const rt = runtimeRef.current;
      if (rt.mode !== 'running' || rt.paused) {
        rafRef.current = null;
        return;
      }

      const dt = Math.min(0.05, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      const stopsM = getStopMeters(rt.routeId);
      const targetIdx = rt.targetStopIndex;
      const targetDist = stopsM[targetIdx] ?? 0;
      const prevDist = stopsM[Math.max(0, targetIdx - 1)] ?? 0;
      const legLen = Math.max(400, targetDist - prevDist);
      const remaining = targetDist - rt.distanceMeters;

      const baseSpeed = Math.max(320, Math.min(1250, legLen / 5.4));
      // Vùng tiếp cận điểm trung chuyển: giảm tốc rõ rệt, bắt đầu mở rộng góc nhìn & bật sáng đường/địa danh
      const decelZone = Math.min(720, legLen * 0.36);
      const inApproach = remaining < decelZone;
      const approachRatio = inApproach ? Math.max(0, remaining / decelZone) : 1;
      const easeFactor = inApproach ? Math.max(0.12, Math.pow(approachRatio, 1.35)) : 1;
      const accelZone = Math.min(350, legLen * 0.16);
      const traveledInLeg = rt.distanceMeters - prevDist;
      const startEase = traveledInLeg < accelZone ? Math.max(0.25, traveledInLeg / accelZone) : 1;

      // Khi vừa vào vùng tiếp cận: bật nổi bật đường giao thông & địa danh quanh ga sắp tới
      const targetStopObj = JOURNEY_ROUTES[rt.routeId].stops[targetIdx];
      if (inApproach && targetStopObj && rt.highlightedStationId !== targetStopObj.stationId) {
        updateStationHighlights(targetStopObj.stationId);
        setIsApproaching(true);
      }

      rt.distanceMeters = Math.min(
        targetDist,
        rt.distanceMeters + baseSpeed * easeFactor * startEase * dt
      );

      const sampler = getRouteSampler(rt.routeId);
      const sample = sampler.sampleAtMeters(rt.distanceMeters);

      const map = mapRef.current;
      if (map) {
        // Khi đang chạy giữa tuyến: bám tàu cận cảnh (zoom 16.2, pitch 68)
        // Khi tiếp cận điểm dừng: mở dần ra góc nhìn rộng (zoom -> 15.1, pitch -> 56) để thấy rõ khu vực xung quanh
        const approachBlend = inApproach ? 1 - approachRatio : 0;
        const targetZoom = 16.2 - approachBlend * 1.15;
        const targetPitch = 68 - approachBlend * 12;
        const stTarget = targetStopObj ? STATION_NODES[targetStopObj.stationId] : null;
        const desiredBearing =
          inApproach && stTarget?.camBearing != null
            ? lerpAngleDeg(sample.bearing - 20, stTarget.camBearing, approachBlend * 0.55)
            : sample.bearing - 20;

        rt.chaseBearing = lerpAngleDeg(rt.chaseBearing, desiredBearing, Math.min(1, dt * 2.4));
        const curZoom = map.getZoom();
        const nextZoom = curZoom + (targetZoom - curZoom) * Math.min(1, dt * 2.8);
        const curPitch = map.getPitch();
        const nextPitch = curPitch + (targetPitch - curPitch) * Math.min(1, dt * 2.8);
        const curCenter = map.getCenter();
        const lerpC = Math.min(1, dt * 5.2);
        const nextLng = curCenter.lng + (sample.coord[0] - curCenter.lng) * lerpC;
        const nextLat = curCenter.lat + (sample.coord[1] - curCenter.lat) * lerpC;

        map.jumpTo({
          center: [nextLng, nextLat],
          zoom: nextZoom,
          pitch: nextPitch,
          bearing: rt.chaseBearing,
          padding: { top: 24, bottom: 92, left: 24, right: 24 }
        });
        map.triggerRepaint();
      }

      if (now - rt.lastProgressEmit > 80) {
        rt.lastProgressEmit = now;
        setProgressPct(computeEvenTimelinePct(rt.routeId, rt.distanceMeters));
      }

      if (rt.distanceMeters >= targetDist - 2) {
        rt.distanceMeters = targetDist;
        rt.mode = 'stopped';
        rt.paused = false;
        const arrivedStop = JOURNEY_ROUTES[rt.routeId].stops[targetIdx];
        rt.activeStationId = arrivedStop.stationId;

        setMode('stopped');
        setPaused(false);
        setIsApproaching(false);
        setActiveStopIndex(targetIdx);
        setProgressPct(computeEvenTimelinePct(rt.routeId, targetDist));
        updateStationHighlights(arrivedStop.stationId);
        flyToStation(arrivedStop.stationId, 1550);
        if (map) map.triggerRepaint();
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [computeEvenTimelinePct, flyToStation, stopAnimationLoop, updateStationHighlights]);

  const setupMapLayers = useCallback((map, styleMode) => {
    applyEditorialMapStyling(map, styleMode);
    setupDetailedArchitecturalBuildings(map, styleMode);

    if (!map.getSource('metro-corridors-source')) {
      map.addSource('metro-corridors-source', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              properties: { line: 'MRT2' },
              geometry: { type: 'LineString', coordinates: MRT2_SAMPLER.coords }
            },
            {
              type: 'Feature',
              properties: { line: 'LRT2' },
              geometry: { type: 'LineString', coordinates: LRT2_SAMPLER.coords }
            },
            {
              type: 'Feature',
              properties: { line: 'LRT2_BEACH' },
              geometry: { type: 'LineString', coordinates: LRT2_BEACH_SPUR }
            },
            {
              type: 'Feature',
              properties: { line: 'CHULAI' },
              geometry: { type: 'LineString', coordinates: CHU_LAI_EXTENSION }
            }
          ]
        }
      });
    }

    if (!map.getLayer('mrt2-ground-line')) {
      map.addLayer({
        id: 'mrt2-ground-line',
        type: 'line',
        source: 'metro-corridors-source',
        filter: ['==', ['get', 'line'], 'MRT2'],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#FF6B00',
          'line-width': ['interpolate', ['linear'], ['zoom'], 10.5, 4.2, 16, 8.5],
          'line-opacity': 0.72,
          'line-dasharray': [2.2, 1.3]
        }
      });
    }

    if (!map.getLayer('lrt2-ground-line')) {
      map.addLayer({
        id: 'lrt2-ground-line',
        type: 'line',
        source: 'metro-corridors-source',
        filter: ['in', ['get', 'line'], ['literal', ['LRT2', 'LRT2_BEACH']]],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#A855F7',
          'line-width': ['interpolate', ['linear'], ['zoom'], 10.5, 4.0, 16, 8.0],
          'line-opacity': 0.76,
          'line-dasharray': [2.2, 1.3]
        }
      });
    }

    if (!map.getLayer('chulai-extension-line')) {
      map.addLayer({
        id: 'chulai-extension-line',
        type: 'line',
        source: 'metro-corridors-source',
        filter: ['==', ['get', 'line'], 'CHULAI'],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#FBBF24',
          'line-width': ['interpolate', ['linear'], ['zoom'], 10.5, 2.8, 16, 5.2],
          'line-opacity': 0.85,
          'line-dasharray': [1.8, 2.0]
        }
      });
    }

    // LỚP NỔI BẬT ĐƯỜNG GIAO THÔNG KẾT NỐI KHI TIẾP CẬN / DỪNG TẠI ĐIỂM TRUNG CHUYỂN
    const activeHlStation = runtimeRef.current.highlightedStationId
      ? STATION_NODES[runtimeRef.current.highlightedStationId]
      : null;

    if (!map.getSource('active-roads-source')) {
      map.addSource('active-roads-source', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: (activeHlStation?.highlightRoads || []).map((r) => ({
            type: 'Feature',
            properties: { name: r.name },
            geometry: { type: 'LineString', coordinates: r.coords }
          }))
        }
      });
    }

    if (!map.getLayer('active-roads-glow')) {
      map.addLayer({
        id: 'active-roads-glow',
        type: 'line',
        source: 'active-roads-source',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#FBBF24',
          'line-width': ['interpolate', ['linear'], ['zoom'], 12, 10, 16, 18],
          'line-blur': 6,
          'line-opacity': 0.55
        }
      });
    }

    if (!map.getLayer('active-roads-core')) {
      map.addLayer({
        id: 'active-roads-core',
        type: 'line',
        source: 'active-roads-source',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#FEF08A',
          'line-width': ['interpolate', ['linear'], ['zoom'], 12, 3.2, 16, 5.2],
          'line-opacity': 0.95
        }
      });
    }

    // LỚP PHỦ THREE.JS 3D HERO (Cầu cạn 18m LED rực, Đoàn tàu 2.8x, 9 Nhà ga 2.2x, Cầu Rồng 3D, Radar 3D)
    if (!map.getLayer('danang-metro-3d-layer')) {
      if (!metroLayerRef.current) {
        metroLayerRef.current = createMetroThreeCustomLayer(runtimeRef);
      }
      map.addLayer(metroLayerRef.current);
    } else {
      // Luôn đưa lớp 3D lên trên toàn bộ nền bản đồ để không bị che
      map.moveLayer('danang-metro-3d-layer');
    }

    // Nhãn đường giao thông đang được làm nổi bật (đặt trên lớp 3D để luôn đọc rõ)
    if (!map.getLayer('active-roads-label')) {
      map.addLayer({
        id: 'active-roads-label',
        type: 'symbol',
        source: 'active-roads-source',
        layout: {
          'symbol-placement': 'line',
          'symbol-spacing': 320,
          'text-field': ['get', 'name'],
          'text-font': ['Noto Sans Bold'],
          'text-size': 12
        },
        paint: {
          'text-color': '#FFFBEB',
          'text-halo-color': '#810100',
          'text-halo-width': 2.2
        }
      });
    }

    // LỚP ĐỊA DANH XUNG QUANH ĐƯỢC LÀM NỔI BẬT KHI TIẾP CẬN / DỪNG GA
    if (!map.getSource('active-landmarks-source')) {
      map.addSource('active-landmarks-source', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: (activeHlStation?.highlightLandmarks || []).map((lm) => ({
            type: 'Feature',
            properties: { name: lm.name },
            geometry: { type: 'Point', coordinates: lm.coord }
          }))
        }
      });
    }

    if (!map.getLayer('active-landmarks-halo')) {
      map.addLayer({
        id: 'active-landmarks-halo',
        type: 'circle',
        source: 'active-landmarks-source',
        paint: {
          'circle-radius': 13,
          'circle-color': 'rgba(251, 191, 36, 0.22)',
          'circle-stroke-color': '#FBBF24',
          'circle-stroke-width': 1.8
        }
      });
    }

    if (!map.getLayer('active-landmarks-dot')) {
      map.addLayer({
        id: 'active-landmarks-dot',
        type: 'circle',
        source: 'active-landmarks-source',
        paint: {
          'circle-radius': 5.5,
          'circle-color': '#990000',
          'circle-stroke-color': '#FEF08A',
          'circle-stroke-width': 2.0
        }
      });
    }

    if (!map.getLayer('active-landmarks-label')) {
      map.addLayer({
        id: 'active-landmarks-label',
        type: 'symbol',
        source: 'active-landmarks-source',
        layout: {
          'text-field': ['get', 'name'],
          'text-font': ['Noto Sans Bold'],
          'text-size': 12.5,
          'text-offset': [0, -1.65],
          'text-anchor': 'bottom',
          'text-allow-overlap': true
        },
        paint: {
          'text-color': '#FEF08A',
          'text-halo-color': '#141212',
          'text-halo-width': 2.5
        }
      });
    }

    if (!map.getSource('stations-points-source')) {
      map.addSource('stations-points-source', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: ALL_STATIONS.map((st) => ({
            type: 'Feature',
            properties: {
              id: st.id,
              code: st.code,
              label: `${String(st.num).padStart(2, '0')} - ${st.shortName}`,
              line: st.line
            },
            geometry: { type: 'Point', coordinates: st.coord }
          }))
        }
      });
    }

    if (!map.getLayer('stations-circle')) {
      map.addLayer({
        id: 'stations-circle',
        type: 'circle',
        source: 'stations-points-source',
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 11, 5.8, 16.8, 9.0],
          'circle-color': '#990000',
          'circle-stroke-color': '#FBBF24',
          'circle-stroke-width': 2.5
        }
      });
    }

    if (!map.getLayer('stations-label')) {
      map.addLayer({
        id: 'stations-label',
        type: 'symbol',
        source: 'stations-points-source',
        layout: {
          'text-field': ['get', 'label'],
          'text-font': ['Noto Sans Bold'],
          'text-size': ['interpolate', ['linear'], ['zoom'], 11, 11, 16.5, 13.5],
          'text-offset': [0, -1.6],
          'text-anchor': 'bottom',
          'text-allow-overlap': false
        },
        paint: {
          'text-color': '#FFFDF5',
          'text-halo-color': '#09090B',
          'text-halo-width': 2.4
        }
      });
    }

    if (!map.getSource('landmarks-source')) {
      map.addSource('landmarks-source', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              properties: { label: 'Cầu Rồng' },
              geometry: { type: 'Point', coordinates: DRAGON_BRIDGE_COORD }
            },
            {
              type: 'Feature',
              properties: { label: 'Cầu Trần Thị Lý' },
              geometry: { type: 'Point', coordinates: TRAN_THI_LY_BRIDGE_COORD }
            },
            {
              type: 'Feature',
              properties: { label: 'Depot Hội An' },
              geometry: { type: 'Point', coordinates: DEPOT_HOI_AN_COORD }
            },
            {
              type: 'Feature',
              properties: { label: 'Định hướng kết nối Chu Lai →' },
              geometry: {
                type: 'Point',
                coordinates: CHU_LAI_EXTENSION[CHU_LAI_EXTENSION.length - 1]
              }
            }
          ]
        }
      });
    }

    if (!map.getLayer('landmarks-label')) {
      map.addLayer({
        id: 'landmarks-label',
        type: 'symbol',
        source: 'landmarks-source',
        minzoom: 11.2,
        layout: {
          'text-field': ['get', 'label'],
          'text-font': ['Noto Sans Bold'],
          'text-size': 11.5,
          'text-offset': [0, 1.3],
          'text-anchor': 'top'
        },
        paint: {
          'text-color': '#FBBF24',
          'text-halo-color': 'rgba(9, 9, 11, 0.95)',
          'text-halo-width': 2.1
        }
      });
    }
  }, []);

  const jumpToStop = useCallback(
    (stopIdx, targetRouteId = runtimeRef.current.routeId) => {
      stopAnimationLoop();
      const targetRoute = JOURNEY_ROUTES[targetRouteId];
      const clampedIdx = Math.max(0, Math.min(targetRoute.stops.length - 1, stopIdx));
      const stopsM = getStopMeters(targetRouteId);
      const dist = stopsM[clampedIdx];
      const stId = targetRoute.stops[clampedIdx].stationId;

      runtimeRef.current.routeId = targetRouteId;
      runtimeRef.current.distanceMeters = dist;
      runtimeRef.current.targetStopIndex = clampedIdx;
      runtimeRef.current.mode = 'stopped';
      runtimeRef.current.paused = false;
      runtimeRef.current.activeStationId = stId;

      setRouteId(targetRouteId);
      setActiveStopIndex(clampedIdx);
      setMode('stopped');
      setPaused(false);
      setIsApproaching(false);
      setShowIntroPicker(false);
      setProgressPct(computeEvenTimelinePct(targetRouteId, dist));
      updateStationHighlights(stId);
      flyToStation(stId, 1500);
      mapRef.current?.triggerRepaint();
    },
    [computeEvenTimelinePct, flyToStation, stopAnimationLoop, updateStationHighlights]
  );

  const launchRoute = useCallback(
    (selectedRouteId) => {
      stopAnimationLoop();
      const targetRoute = JOURNEY_ROUTES[selectedRouteId];
      const firstStopId = targetRoute.stops[0].stationId;

      runtimeRef.current.routeId = selectedRouteId;
      runtimeRef.current.distanceMeters = 0;
      runtimeRef.current.targetStopIndex = 0;
      runtimeRef.current.mode = 'stopped';
      runtimeRef.current.paused = false;
      runtimeRef.current.activeStationId = firstStopId;

      setRouteId(selectedRouteId);
      setActiveStopIndex(0);
      setMode('stopped');
      setPaused(false);
      setIsApproaching(false);
      setShowIntroPicker(false);
      setProgressPct(0);
      updateStationHighlights(firstStopId);
      flyToStation(firstStopId, 1600);
      mapRef.current?.triggerRepaint();
    },
    [flyToStation, stopAnimationLoop, updateStationHighlights]
  );

  const handleContinueJourney = useCallback(() => {
    const rt = runtimeRef.current;
    const activeRoute = JOURNEY_ROUTES[rt.routeId];

    if (rt.mode === 'overview' || rt.mode === 'finished') {
      launchRoute(rt.routeId);
      return;
    }

    if (rt.mode === 'stopped' && rt.targetStopIndex >= activeRoute.stops.length - 1) {
      stopAnimationLoop();
      rt.mode = 'finished';
      rt.paused = false;
      rt.activeStationId = null;
      setMode('finished');
      setPaused(false);
      setIsApproaching(false);
      updateStationHighlights(null);
      flyToOverview(1700);
      mapRef.current?.triggerRepaint();
      return;
    }

    if (rt.mode === 'running' && rt.paused) {
      rt.paused = false;
      setPaused(false);
      startAnimationLoop();
      return;
    }

    const nextIdx = Math.min(activeRoute.stops.length - 1, rt.targetStopIndex + 1);
    const map = mapRef.current;
    if (map) {
      map.stop();
      rt.chaseBearing = map.getBearing();
    }
    rt.targetStopIndex = nextIdx;
    rt.mode = 'running';
    rt.paused = false;
    rt.activeStationId = null;

    setMode('running');
    setPaused(false);
    setIsApproaching(false);
    setShowIntroPicker(false);
    updateStationHighlights(null);
    startAnimationLoop();
  }, [flyToOverview, launchRoute, startAnimationLoop, stopAnimationLoop, updateStationHighlights]);

  const handleTogglePlayPause = useCallback(() => {
    const rt = runtimeRef.current;
    if (rt.mode === 'running') {
      const nextPaused = !rt.paused;
      rt.paused = nextPaused;
      setPaused(nextPaused);
      if (nextPaused) {
        stopAnimationLoop();
      } else {
        startAnimationLoop();
      }
      return;
    }
    handleContinueJourney();
  }, [handleContinueJourney, startAnimationLoop, stopAnimationLoop]);

  const handleOverviewMode = useCallback(() => {
    stopAnimationLoop();
    runtimeRef.current.mode = 'overview';
    runtimeRef.current.paused = false;
    runtimeRef.current.activeStationId = null;
    setMode('overview');
    setPaused(false);
    setIsApproaching(false);
    updateStationHighlights(null);
    flyToOverview(1400);
    mapRef.current?.triggerRepaint();
  }, [flyToOverview, stopAnimationLoop, updateStationHighlights]);

  // Khởi tạo MapLibre GL 3D với mặc định VỆ TINH CINEMATIC (maxPitch 76 hỗ trợ pitch 72)
  useEffect(() => {
    if (!mapHostRef.current || mapRef.current) return;

    runtimeRef.current.mapStyle = 'satellite';

    const map = new maplibregl.Map({
      container: mapHostRef.current,
      style: buildSatelliteStyle(),
      // Mở đầu từ góc nhìn vệ tinh trên cao rồi từ từ tiến gần thành phố Đà Nẵng – Hội An
      center: OVERVIEW_CAMERA.center,
      zoom: 10.1,
      pitch: 18,
      bearing: -10,
      maxPitch: 76,
      minZoom: 9.8,
      maxZoom: 18.2,
      antialias: true,
      pixelRatio: Math.min(window.devicePixelRatio || 1, 1.5),
      fadeDuration: 0,
      scrollZoom: true,
      attributionControl: false
    });

    mapRef.current = map;

    map.on('style.load', () => {
      setupMapLayers(map, runtimeRef.current.mapStyle);
      setMapReady(true);

      // Chỉ chạy hiệu ứng camera từ góc nhìn vệ tinh từ từ tiến gần thành phố ở lần tải đầu tiên
      if (!introFlownRef.current && runtimeRef.current.mode === 'overview') {
        introFlownRef.current = true;
        map.flyTo({
          center: OVERVIEW_CAMERA.center,
          zoom: OVERVIEW_CAMERA.zoom,
          pitch: OVERVIEW_CAMERA.pitch,
          bearing: OVERVIEW_CAMERA.bearing,
          padding: { top: 24, bottom: 88, left: 24, right: 24 },
          duration: 2400,
          essential: true
        });
      }
    });

    const handleStationClick = (e) => {
      const feature = e.features?.[0];
      const clickedId = feature?.properties?.id;
      if (!clickedId) return;

      const curRoute = JOURNEY_ROUTES[runtimeRef.current.routeId];
      const idxInCur = curRoute.stops.findIndex((s) => s.stationId === clickedId);
      if (idxInCur >= 0) {
        jumpToStop(idxInCur, runtimeRef.current.routeId);
      } else {
        const otherRouteId = runtimeRef.current.routeId === 'mrt2' ? 'lrt2_mrt2' : 'mrt2';
        const idxInOther = JOURNEY_ROUTES[otherRouteId].stops.findIndex(
          (s) => s.stationId === clickedId
        );
        if (idxInOther >= 0) {
          jumpToStop(idxInOther, otherRouteId);
        }
      }
    };

    map.on('click', 'stations-circle', handleStationClick);
    map.on('click', 'stations-label', handleStationClick);
    map.on('mouseenter', 'stations-circle', () => {
      map.getCanvas().style.cursor = 'pointer';
    });
    map.on('mouseleave', 'stations-circle', () => {
      map.getCanvas().style.cursor = '';
    });

    return () => {
      stopAnimationLoop();
      map.remove();
      mapRef.current = null;
      metroLayerRef.current?.destroy?.();
      metroLayerRef.current = null;
    };
  }, [jumpToStop, setupMapLayers, stopAnimationLoop]);

  // Chuyển chế độ Vệ tinh / Đêm 3D / Ngày 3D
  const handleSwitchViewMode = useCallback((nextTheme) => {
    const prevTheme = runtimeRef.current.mapStyle;
    if (nextTheme === prevTheme) return;
    runtimeRef.current.mapStyle = nextTheme;
    setViewMode(nextTheme);

    const map = mapRef.current;
    if (!map) return;

    if (nextTheme === 'satellite') {
      map.setStyle(buildSatelliteStyle(), { diff: false });
    } else if (prevTheme === 'satellite') {
      map.setStyle(LIBERTY_STYLE_URL, { diff: false });
    } else if (map.isStyleLoaded()) {
      applyEditorialMapStyling(map, nextTheme);
      setupDetailedArchitecturalBuildings(map, nextTheme);
      map.triggerRepaint();
    }
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Bỏ qua an toàn
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      const fs = Boolean(document.fullscreenElement === containerRef.current);
      setIsFullscreen(fs);
      const map = mapRef.current;
      if (map) {
        setTimeout(() => map.resize(), 120);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleZoomStep = (delta) => {
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({ zoom: map.getZoom() + delta, duration: 350 });
  };

  const isFinalStop = activeStopIndex >= route.stops.length - 1;
  const primaryBtnLabel =
    mode === 'running'
      ? paused
        ? 'Chạy tiếp'
        : 'Tạm dừng'
      : mode === 'stopped'
      ? isFinalStop
        ? 'Xem toàn cảnh cuối'
        : 'Ga tiếp theo'
      : 'Khởi hành';

  return (
    <section className="my-10 sm:my-12">
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden bg-[#141212] border-2 border-[#810100]/45 shadow-[0_24px_60px_rgba(27,23,23,0.32)] ${
          isFullscreen
            ? 'h-screen rounded-none'
            : 'aspect-video min-h-[580px] sm:min-h-[650px] max-h-[82vh] rounded-2xl sm:rounded-3xl'
        }`}
        style={{ fontFamily: FONT_GOOGLE_SANS }}
      >
        <div ref={mapHostRef} className="w-full h-full" />

        {/* Lớp phủ viền sáng/tối điện ảnh tinh tế (không cản thao tác chuột) */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 58%, rgba(12,10,12,0.42) 100%)'
          }}
        />

        {!mapReady && (
          <div className="absolute inset-0 z-30 bg-[#141212] flex flex-col items-center justify-center gap-3 text-[#EDEBDD]">
            <div className="w-9 h-9 rounded-full border-2 border-[#FBBF24]/30 border-t-[#FBBF24] animate-spin" />
            <span className="text-xs uppercase tracking-[0.2em] text-[#FBBF24]">
              Đang tải bản đồ Vệ tinh 3D Đà Nẵng – Hội An &amp; đoàn tàu Metro...
            </span>
          </div>
        )}

        {/* GÓC TRÊN TRÁI: Nhãn định vị gọn gàng */}
        <div className="absolute top-3.5 left-3.5 z-20 pointer-events-none">
          <div className="inline-flex items-center px-3.5 py-2 rounded-xl bg-[#1B1717]/88 backdrop-blur-md border border-[#FBBF24]/35 shadow-lg">
            <div className="leading-tight">
              <div
                className="text-[11px] uppercase tracking-[0.14em] text-[#FBBF24]"
                style={{ fontFamily: FONT_ACME }}
              >
                METRO JOURNEY | ĐÀ NẴNG – HỘI AN
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#EDEBDD]">
                {mode === 'running'
                  ? isApproaching
                    ? `Đang giảm tốc tiếp cận: ${
                        STATION_NODES[route.stops[runtimeRef.current.targetStopIndex]?.stationId]
                          ?.shortName || currentStation.shortName
                      }`
                    : `Đang tới: ${
                        STATION_NODES[route.stops[runtimeRef.current.targetStopIndex]?.stationId]
                          ?.shortName || currentStation.shortName
                      }`
                  : mode === 'stopped'
                  ? `${String(activeStopIndex + 1).padStart(2, '0')}/${route.stops.length}: ${todTitle}`
                  : mode === 'finished'
                  ? 'Hoàn tất hành trình | Toàn cảnh MRT2 & LRT2'
                  : 'Toàn cảnh hành lang MRT2 (Cam) & LRT2 (Tím)'}
              </div>
            </div>
          </div>
        </div>

        {/* GÓC TRÊN PHẢI: Chuyển Vệ tinh (mặc định) / Đêm 3D / Ngày 3D + Zoom + Toàn cảnh + Fullscreen */}
        <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5 flex-wrap justify-end">
          <div className="flex items-center p-1 rounded-xl bg-[#1B1717]/88 backdrop-blur-md border border-[#EDEBDD]/15 shadow-lg">
            {[
              { id: 'satellite', label: 'Vệ tinh', icon: Satellite },
              { id: 'night', label: 'Ban đêm', icon: Moon },
              { id: 'day', label: 'Ban ngày', icon: Sun }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => handleSwitchViewMode(id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                  viewMode === id
                    ? 'bg-[#990000] text-[#EDEBDD] shadow-sm'
                    : 'text-[#EDEBDD]/75 hover:text-[#EDEBDD] hover:bg-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center p-1 rounded-xl bg-[#1B1717]/88 backdrop-blur-md border border-[#EDEBDD]/15 shadow-lg">
            <button
              type="button"
              onClick={() => handleZoomStep(0.9)}
              title="Phóng to"
              className="p-1.5 rounded-lg text-[#EDEBDD]/80 hover:text-[#FBBF24] hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleZoomStep(-0.9)}
              title="Thu nhỏ"
              className="p-1.5 rounded-lg text-[#EDEBDD]/80 hover:text-[#FBBF24] hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleOverviewMode}
              title="Toàn cảnh hành lang"
              className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-[11px] font-semibold text-[#EDEBDD]/85 hover:text-[#FBBF24] hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Toàn cảnh</span>
            </button>
            <button
              type="button"
              onClick={handleToggleFullscreen}
              title={isFullscreen ? 'Thu nhỏ' : 'Toàn màn hình'}
              className="p-1.5 rounded-lg text-[#EDEBDD]/85 hover:text-[#FBBF24] hover:bg-white/10 transition-colors cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* BẢNG CHỌN LỘ TRÌNH MỞ ĐẦU */}
        {showIntroPicker && mode === 'overview' && (
          <div className="absolute left-3.5 bottom-24 z-20 w-[min(360px,calc(100%-28px))] rounded-2xl bg-[#1B1717]/92 backdrop-blur-md border border-[#990000]/80 shadow-2xl p-4 text-[#EDEBDD]">
            <div className="flex items-center justify-between mb-2.5">
              <span
                className="text-[11px] uppercase tracking-[0.16em] text-[#FBBF24]"
                style={{ fontFamily: FONT_ACME }}
              >
                Chọn điểm xuất phát hành trình
              </span>
              <button
                type="button"
                onClick={() => setShowIntroPicker(false)}
                className="p-1 rounded-md text-[#EDEBDD]/60 hover:text-[#EDEBDD] hover:bg-white/10 cursor-pointer"
                title="Đóng hộp chọn"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => launchRoute('mrt2')}
                className="w-full text-left p-3 rounded-xl bg-white/[0.04] hover:bg-[#990000]/35 border border-[#FF6B00]/55 hover:border-[#FF6B00] transition-all group cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF7A1A]">
                    Tuyến MRT2 (Màu Cam, &gt;17 km)
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FBBF24] group-hover:translate-x-0.5 transition-transform" />
                </div>
                <div className="text-sm font-semibold text-[#EDEBDD] mt-0.5">
                  Vương Thừa Vũ → Hội An (8 điểm TOD)
                </div>
              </button>

              <button
                type="button"
                onClick={() => launchRoute('lrt2_mrt2')}
                className="w-full text-left p-3 rounded-xl bg-white/[0.04] hover:bg-[#990000]/35 border border-[#A855F7]/55 hover:border-[#A855F7] transition-all group cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C084FC]">
                    LRT2 (Tím &gt;7 km) nhập MRT2 (Cam)
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FBBF24] group-hover:translate-x-0.5 transition-transform" />
                </div>
                <div className="text-sm font-semibold text-[#EDEBDD] mt-0.5">
                  Sân bay Đà Nẵng → Hồ Xuân Hương → Hội An
                </div>
              </button>
            </div>
          </div>
        )}

        {/* THẺ THÔNG TIN TOD */}
        {mode === 'stopped' && currentStation && (
          <div className="absolute top-16 right-3.5 z-20 w-[min(340px,calc(100%-28px))] max-h-[calc(100%-164px)] overflow-y-auto rounded-2xl bg-[#1B1717]/92 backdrop-blur-md border border-[#990000] shadow-[0_18px_45px_rgba(0,0,0,0.58)] text-[#EDEBDD]">
            <div className="px-4 py-3 bg-gradient-to-r from-[#990000] via-[#630000] to-[#2B1212] border-b border-[#FBBF24]/35 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span
                  className="text-2xl leading-none tracking-wide text-[#EDEBDD]"
                  style={{ fontFamily: FONT_ANTON }}
                >
                  {currentStation.code}
                </span>
                <div className="h-5 w-px bg-[#FBBF24]/45" />
                <span
                  className="text-[11px] uppercase tracking-[0.14em] text-[#FDE68A]"
                  style={{ fontFamily: FONT_ACME }}
                >
                  ĐIỂM {activeStopIndex + 1}/{route.stops.length}
                </span>
              </div>
              <span
                className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border"
                style={{
                  borderColor: currentStop.segment === 'lrt2' ? '#C084FC' : '#FF6B00',
                  color: currentStop.segment === 'lrt2' ? '#E9D5FF' : '#FED7AA',
                  backgroundColor:
                    currentStop.segment === 'lrt2'
                      ? 'rgba(168,85,247,0.3)'
                      : 'rgba(255,107,0,0.24)'
                }}
              >
                {currentStop.segment === 'lrt2' ? 'LRT2' : 'MRT2'}
              </span>
            </div>

            <div className="p-4 space-y-3">
              <div>
                <div
                  className="text-[11px] uppercase tracking-[0.12em] text-[#FBBF24]"
                  style={{ fontFamily: FONT_ACME }}
                >
                  {currentStation.tierLabel}
                </div>
                <h4 className="text-base sm:text-lg font-bold text-[#EDEBDD] leading-snug mt-0.5">
                  {todTitle}
                </h4>
                <p className="text-[11px] text-[#EDEBDD]/65 mt-0.5">{currentStation.corridor}</p>
              </div>

              <div className="space-y-2.5 pt-1 border-t border-[#EDEBDD]/10">
                {todBullets.map((text, idx) => (
                  <p
                    key={idx}
                    className="text-xs sm:text-[13px] leading-relaxed text-[#EDEBDD]/90 text-justify"
                  >
                    {text}
                  </p>
                ))}
              </div>

              <button
                type="button"
                onClick={handleContinueJourney}
                className="w-full mt-1 py-2.5 px-4 rounded-xl bg-[#990000] hover:bg-[#B30000] border border-[#FBBF24]/50 text-[#EDEBDD] text-xs font-bold uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
              >
                <span>{isFinalStop ? 'Hoàn tất & xem toàn cảnh' : 'Tiếp tục hành trình'}</span>
                <ArrowRight className="w-4 h-4 text-[#FBBF24]" />
              </button>
            </div>
          </div>
        )}

        {/* THẺ TỔNG KẾT CUỐI HÀNH TRÌNH */}
        {mode === 'finished' && (
          <div className="absolute top-16 right-3.5 z-20 w-[min(330px,calc(100%-28px))] rounded-2xl bg-[#1B1717]/92 backdrop-blur-md border border-[#FBBF24]/55 shadow-2xl p-4 text-[#EDEBDD] space-y-3">
            <div
              className="text-[11px] uppercase tracking-[0.15em] text-[#FBBF24]"
              style={{ fontFamily: FONT_ACME }}
            >
              Kết thúc hành trình | Hội An &amp; Depot
            </div>
            <h4 className="text-base font-bold text-[#EDEBDD] leading-snug">
              Toàn cảnh hành lang MRT2 (Cam) &amp; LRT2 (Tím)
            </h4>
            <p className="text-xs leading-relaxed text-[#EDEBDD]/85 text-justify">
              Hành lang đường sắt đô thị Đà Nẵng – Hội An kết nối trực tiếp Sân bay quốc tế Đà Nẵng, trung tâm ven biển Mỹ Khê – Cầu Rồng với đô thị du lịch Hội An, đặt Depot gần Hội An và định hướng mở rộng kết nối về Chu Lai.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => launchRoute(routeId)}
                className="py-2 px-3 rounded-xl bg-[#990000] hover:bg-[#B30000] text-[#EDEBDD] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Khám phá lại
              </button>
              <button
                type="button"
                onClick={() => launchRoute(routeId === 'mrt2' ? 'lrt2_mrt2' : 'mrt2')}
                className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/15 border border-[#FBBF24]/45 text-[#FDE68A] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <TrainFront className="w-3.5 h-3.5" />
                Đổi tuyến
              </button>
            </div>
          </div>
        )}

        {/* DUY NHẤT 1 THANH ĐIỀU KHIỂN GỌN GÀNG Ở CẠNH DƯỚI */}
        <div className="absolute bottom-3 left-3 right-3 z-20">
          <div className="max-w-5xl mx-auto rounded-2xl bg-[#1B1717]/90 backdrop-blur-md border border-[#EDEBDD]/15 shadow-2xl px-4 sm:px-5 py-3 text-[#EDEBDD]">
            <div className="relative pt-1.5 pb-3 md:pb-7 px-2.5 sm:px-3">
              <div className="relative h-1.5 rounded-full bg-white/15">
                <div
                  className="absolute left-0 top-0 bottom-0 rounded-full transition-all duration-150"
                  style={{
                    width: `${progressPct}%`,
                    background:
                      routeId === 'lrt2_mrt2'
                        ? 'linear-gradient(90deg, #A855F7 0%, #FF6B00 32%, #FBBF24 100%)'
                        : 'linear-gradient(90deg, #FF6B00 0%, #FBBF24 100%)'
                  }}
                />
                {route.stops.map((stop, idx) => {
                  const st = STATION_NODES[stop.stationId];
                  const leftPct =
                    route.stops.length > 1 ? (idx / (route.stops.length - 1)) * 100 : 0;
                  const isCurrent = mode === 'stopped' && activeStopIndex === idx;
                  const isPassed = leftPct <= progressPct + 0.5 && mode !== 'overview';
                  const isFirst = idx === 0;
                  const isLast = idx === route.stops.length - 1;
                  const labelAlignClass = isFirst
                    ? 'left-0 text-left'
                    : isLast
                    ? 'right-0 text-right'
                    : 'left-1/2 -translate-x-1/2 text-center';
                  return (
                    <button
                      key={`${routeId}-${stop.stationId}`}
                      type="button"
                      onClick={() => jumpToStop(idx, routeId)}
                      title={`${idx + 1}. ${st.name}`}
                      style={{ left: `${leftPct}%` }}
                      className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                    >
                      <span
                        className={`block rounded-full border-2 transition-all ${
                          isCurrent
                            ? 'w-3.5 h-3.5 bg-[#FBBF24] border-[#EDEBDD] scale-110 shadow-[0_0_10px_#FBBF24]'
                            : isPassed
                            ? 'w-2.5 h-2.5 bg-[#990000] border-[#FBBF24]'
                            : 'w-2.5 h-2.5 bg-[#1B1717] border-[#EDEBDD]/55 group-hover:border-[#FBBF24]'
                        }`}
                      />
                      <span
                        className={`hidden md:block absolute top-4 whitespace-nowrap text-[10px] leading-none transition-colors ${labelAlignClass} ${
                          isCurrent
                            ? 'text-[#FDE68A] font-bold'
                            : 'text-[#EDEBDD]/75 group-hover:text-[#EDEBDD]'
                        }`}
                      >
                        {st.shortName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 flex-wrap pt-2.5 border-t border-white/10">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => launchRoute('mrt2')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    routeId === 'mrt2'
                      ? 'bg-[#FF6B00]/22 border border-[#FF6B00] text-[#FED7AA]'
                      : 'bg-white/5 border border-transparent text-[#EDEBDD]/70 hover:text-[#EDEBDD]'
                  }`}
                >
                  <span>MRT2 Cam (&gt;17 km)</span>
                </button>

                <button
                  type="button"
                  onClick={() => launchRoute('lrt2_mrt2')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    routeId === 'lrt2_mrt2'
                      ? 'bg-[#A855F7]/25 border border-[#C084FC] text-[#E9D5FF]'
                      : 'bg-white/5 border border-transparent text-[#EDEBDD]/70 hover:text-[#EDEBDD]'
                  }`}
                >
                  <span>LRT2 → MRT2 (&gt;7 km)</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleTogglePlayPause}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#990000] hover:bg-[#B30000] border border-[#FBBF24]/50 text-[#EDEBDD] text-xs font-bold transition-all cursor-pointer"
                >
                  {mode === 'running' && !paused ? (
                    <Pause className="w-3.5 h-3.5 text-[#FBBF24]" />
                  ) : (
                    <Play className="w-3.5 h-3.5 text-[#FBBF24]" />
                  )}
                  <span>{primaryBtnLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    jumpToStop(Math.min(route.stops.length - 1, activeStopIndex + 1), routeId)
                  }
                  disabled={mode === 'stopped' && isFinalStop}
                  title="Chuyển nhanh sang ga tiếp theo"
                  className="p-1.5 rounded-lg bg-white/8 hover:bg-white/15 disabled:opacity-35 text-[#EDEBDD] transition-colors cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => launchRoute(routeId)}
                  title="Chạy lại từ đầu tuyến"
                  className="p-1.5 rounded-lg bg-white/8 hover:bg-white/15 text-[#EDEBDD] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#1B1717]/65 px-1">
        <span>
          Lăn chuột để phóng to/thu nhỏ | Giữ chuột phải + kéo để xoay góc nhìn | Bấm vào nhà ga để xem quy hoạch TOD.
        </span>
        <span className="font-medium text-[#810100]">
          Kế hoạch đầu tư: 2025–2030 &amp; 2031–2040 | MRT2 (&gt;17 km) &amp; LRT2 (&gt;7 km)
        </span>
      </div>
    </section>
  );
}
