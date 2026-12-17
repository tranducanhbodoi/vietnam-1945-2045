import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as maplibregl from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
import { motion } from 'framer-motion';
import {
  TrainFront,
  Compass,
  Play,
  Pause,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  RefreshCw,
  Sun,
  Moon,
  Box,
  MapPin,
  ArrowLeft,
  Route,
  ChevronRight,
  ChevronLeft,
  Navigation,
  CircleDot,
  X,
  Maximize2,
  Minimize2,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import {
  METRO_CITIES,
  INTERREGIONAL_BACKBONES,
  LINE_STATUS_META,
  REGION_PRESETS,
  NATIONAL_METRO_SUMMARY,
  SOVEREIGN_ISLANDS_GPS
} from './vietnamMetroGeoData';
import {
  buildFull3DMetroGeoData,
  buildAnimated3DTrainFeatures,
  buildRegularPolygon
} from './metro3dGeometry';
import { createMetroThreeCustomLayer } from './metroThreeLayer';
import vietnamOutlineData from '../../data/vietnam-sovereignty-outline.json';

// Giới hạn khung bản đồ chặt vào lãnh thổ Việt Nam & Biển Đông (bao gồm Hoàng Sa, Trường Sa)
const VIETNAM_FIT_BOUNDS = [
  [101.8, 8.1],
  [115.4, 23.5]
];
const VIETNAM_MAX_BOUNDS = [
  [99.8, 5.8],
  [118.8, 24.6]
];

// Nạp đúng WebWorker cho MapLibre GL v6 + Vite trong cả dev và production
maplibregl.setWorkerUrl(maplibreWorkerUrl);

const STYLE_LIGHT = 'https://tiles.openfreemap.org/styles/liberty';
const STYLE_DARK =
  'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';

const STATUS_FILTERS = [
  { id: 'all', label: 'Tất cả', dot: '#FAF9F5' },
  { id: 'operating', label: 'Khai thác', dot: '#10B981' },
  { id: 'construction', label: 'Đang làm', dot: '#F59E0B' },
  { id: 'planned', label: 'Quy hoạch', dot: '#38BDF8' }
];

const OPERATING_QUICK_LINKS = [
  { cityId: 'ha-noi', lineId: 'hn-2a', label: 'HN • 2A Cát Linh – Hà Đông' },
  { cityId: 'ha-noi', lineId: 'hn-3', label: 'HN • 3 Nhổn – Ga Hà Nội' },
  { cityId: 'ho-chi-minh', lineId: 'hcm-1', label: 'TP.HCM • 1 Bến Thành – Suối Tiên' }
];

// Icon đầu tàu sắc nét (Retina) dùng khi nhìn toàn cảnh Việt Nam (zoom < 10.6)
function createTrainCanvasIcon(size = 64) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;

  ctx.clearRect(0, 0, size, size);

  const grad = ctx.createRadialGradient(cx, cx, 4, cx, cx, size * 0.46);
  grad.addColorStop(0, 'rgba(255, 224, 130, 0.72)');
  grad.addColorStop(1, 'rgba(255, 224, 130, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cx, size * 0.46, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 6;
  ctx.fillStyle = '#FAF9F5';
  ctx.strokeStyle = '#810100';
  ctx.lineWidth = 2.6;

  ctx.beginPath();
  ctx.moveTo(cx, 7);
  ctx.quadraticCurveTo(cx + 12, 16, cx + 11, 28);
  ctx.lineTo(cx + 11, 52);
  ctx.quadraticCurveTo(cx + 11, 57, cx + 6, 57);
  ctx.lineTo(cx - 6, 57);
  ctx.quadraticCurveTo(cx - 11, 57, cx - 11, 52);
  ctx.lineTo(cx - 11, 28);
  ctx.quadraticCurveTo(cx - 12, 16, cx, 7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#B91C1C';
  ctx.fillRect(cx - 2.5, 22, 5, 31);

  ctx.fillStyle = '#14151C';
  ctx.beginPath();
  ctx.moveTo(cx, 12);
  ctx.quadraticCurveTo(cx + 8, 17, cx + 7.5, 24);
  ctx.lineTo(cx - 7.5, 24);
  ctx.quadraticCurveTo(cx - 8, 17, cx, 12);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#FFF7C2';
  ctx.beginPath();
  ctx.arc(cx - 4.5, 13.5, 2.2, 0, Math.PI * 2);
  ctx.arc(cx + 4.5, 13.5, 2.2, 0, Math.PI * 2);
  ctx.fill();

  return ctx.getImageData(0, 0, size, size);
}

export default function VietnamMetro3D() {
  const wrapperRef = useRef(null);
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const popupRef = useRef(null);
  const stateRef = useRef({
    selectedCityId: null,
    selectedLineId: null,
    regionFilter: 'all',
    statusFilter: 'all',
    showBackbone: true,
    showTodZones: true,
    isPlaying: true,
    autoOrbit: false,
    is3D: true,
    mapTheme: 'light'
  });

  const geoData = useMemo(
    () =>
      buildFull3DMetroGeoData(
        METRO_CITIES,
        INTERREGIONAL_BACKBONES,
        SOVEREIGN_ISLANDS_GPS
      ),
    []
  );

  // Xây dựng mặt nạ che sạch phần lãnh thổ nước ngoài, chỉ giữ lại duy nhất Việt Nam + các đảo & Hoàng Sa, Trường Sa
  const vietnamMaskData = useMemo(() => {
    const worldOuter = [
      [-180, -85],
      [180, -85],
      [180, 85],
      [-180, 85],
      [-180, -85]
    ];
    const holes = vietnamOutlineData.mainlandAndCoastal.map((r) =>
      r.slice().reverse()
    );

    const outsideMaskFC = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: { name: 'Outside Vietnam Mask' },
          geometry: {
            type: 'Polygon',
            coordinates: [worldOuter, ...holes]
          }
        }
      ]
    };

    const vietnamBorderFC = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: { name: 'Việt Nam' },
          geometry: {
            type: 'MultiPolygon',
            coordinates: vietnamOutlineData.mainlandAndCoastal.map((r) => [r])
          }
        }
      ]
    };

    const offshoreIslandsFC = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: { name: 'Quần đảo Hoàng Sa & Trường Sa' },
          geometry: {
            type: 'MultiPolygon',
            coordinates: vietnamOutlineData.offshoreRings.map((r) => [r])
          }
        }
      ]
    };

    const archipelagoRingsFC = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: { id: 'ring-hoang-sa' },
          geometry: {
            type: 'Polygon',
            coordinates: buildRegularPolygon([112.15, 16.52], 125000, 40)
          }
        },
        {
          type: 'Feature',
          properties: { id: 'ring-truong-sa' },
          geometry: {
            type: 'Polygon',
            coordinates: buildRegularPolygon([114.25, 10.15], 215000, 44)
          }
        }
      ]
    };

    return {
      outsideMaskFC,
      vietnamBorderFC,
      offshoreIslandsFC,
      archipelagoRingsFC
    };
  }, []);

  const [selectedCityId, setSelectedCityId] = useState(null);
  const [selectedLineId, setSelectedLineId] = useState(null);
  const [selectedStationName, setSelectedStationName] = useState(null);
  const [regionFilter, setRegionFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showBackbone, setShowBackbone] = useState(true);
  const [showTodZones, setShowTodZones] = useState(true);
  const [is3D, setIs3D] = useState(true);
  const [autoOrbit, setAutoOrbit] = useState(false);
  const [mapTheme, setMapTheme] = useState('light'); // 'light' | 'dark'
  const [isPlaying, setIsPlaying] = useState(true);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
      setTimeout(() => mapRef.current?.resize(), 120);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    stateRef.current = {
      selectedCityId,
      selectedLineId,
      regionFilter,
      statusFilter,
      showBackbone,
      showTodZones,
      isPlaying,
      autoOrbit,
      is3D,
      mapTheme
    };
  }, [
    selectedCityId,
    selectedLineId,
    regionFilter,
    statusFilter,
    showBackbone,
    showTodZones,
    isPlaying,
    autoOrbit,
    is3D,
    mapTheme
  ]);

  const visibleCities =
    regionFilter === 'all'
      ? METRO_CITIES
      : METRO_CITIES.filter((c) => c.regionId === regionFilter);

  const activeCity = selectedCityId
    ? METRO_CITIES.find((c) => c.id === selectedCityId) || null
    : null;
  const activeCityIdx = activeCity
    ? METRO_CITIES.findIndex((c) => c.id === activeCity.id)
    : -1;
  const activeLine =
    activeCity && selectedLineId
      ? activeCity.lines.find((l) => l.id === selectedLineId) || null
      : null;

  // Hàm phóng to tối đa ôm trọn 1 tuyến metro để nhìn cực rõ đường phố, nhà ga kính & đoàn tàu 3D
  const flyToLineBounds = (map, line, use3D) => {
    if (!map || !line?.stations?.length) return;
    const bounds = new maplibregl.LngLatBounds();
    line.stations.forEach((s) => bounds.extend(s.coord));

    const cam = map.cameraForBounds(bounds, {
      padding: { top: 32, bottom: 32, left: 32, right: 32 },
      maxZoom: 16.2
    });

    if (cam && cam.center && typeof cam.zoom === 'number') {
      map.flyTo({
        center: cam.center,
        zoom: Math.min(Math.max(cam.zoom + 0.58, 13.3), 16.3),
        pitch: use3D ? 60 : 0,
        bearing: use3D ? -16 : 0,
        duration: 1100
      });
    } else {
      map.fitBounds(bounds, {
        padding: { top: 32, bottom: 32, left: 32, right: 32 },
        pitch: use3D ? 60 : 0,
        bearing: use3D ? -16 : 0,
        maxZoom: 16.2,
        duration: 1100
      });
    }
  };

  // Đồng bộ toàn bộ bộ lọc trạng thái, vùng, tuyến đang chọn (cô lập duy nhất 1 tuyến khi bấm), TOD & trục liên vùng
  const syncMapFilters = (map) => {
    if (!map || !map.getLayer('metro-lines-main')) return;
    const {
      statusFilter: sf,
      regionFilter: rf,
      selectedLineId: selLine,
      showBackbone: showBB,
      showTodZones: showTod
    } = stateRef.current;

    const baseConds = ['all'];
    if (sf !== 'all') baseConds.push(['==', ['get', 'status'], sf]);
    if (rf !== 'all') baseConds.push(['==', ['get', 'regionId'], rf]);
    const filterExpr = baseConds.length > 1 ? baseConds : null;

    // Các lớp có trường định danh tuyến là 'id' (so với 'lineId' ở lớp ga/TOD)
    const lineIdByIdLayers = new Set([
      'metro-lines-glow',
      'metro-lines-casing',
      'metro-lines-main',
      'metro-lines-planned-dash'
    ]);

    const lineFilteredLayers = [
      'metro-lines-glow',
      'metro-lines-casing',
      'metro-lines-main',
      'metro-lines-planned-dash',
      'metro-stations-dot',
      'metro-stations-label',
      'metro-tod-zones'
    ];

    for (const layerId of lineFilteredLayers) {
      if (!map.getLayer(layerId)) continue;

      // Khi người dùng đã chọn 1 tuyến cụ thể -> CHỈ HIỆN & HIGHLIGHT DUY NHẤT TUYẾN ĐÓ
      if (selLine) {
        const idField = lineIdByIdLayers.has(layerId) ? 'id' : 'lineId';
        if (layerId === 'metro-lines-planned-dash') {
          map.setFilter(layerId, [
            'all',
            ['==', ['get', idField], selLine],
            ['==', ['get', 'status'], 'planned']
          ]);
        } else if (layerId === 'metro-lines-main') {
          map.setFilter(layerId, [
            'all',
            ['==', ['get', idField], selLine],
            ['!=', ['get', 'status'], 'planned']
          ]);
        } else {
          map.setFilter(layerId, ['==', ['get', idField], selLine]);
        }
        continue;
      }

      // Chế độ xem nhiều tuyến (toàn quốc hoặc toàn thành phố)
      if (layerId === 'metro-lines-planned-dash') {
        const dashConds = ['all', ['==', ['get', 'status'], 'planned']];
        if (sf !== 'all') dashConds.push(['==', ['get', 'status'], sf]);
        if (rf !== 'all') dashConds.push(['==', ['get', 'regionId'], rf]);
        map.setFilter(layerId, dashConds);
      } else if (layerId === 'metro-lines-main') {
        const solidConds = ['all', ['!=', ['get', 'status'], 'planned']];
        if (sf !== 'all') solidConds.push(['==', ['get', 'status'], sf]);
        if (rf !== 'all') solidConds.push(['==', ['get', 'regionId'], rf]);
        map.setFilter(layerId, solidConds);
      } else {
        map.setFilter(layerId, filterExpr);
      }
    }

    // National city beacons region filter (ẩn khi đang cô lập 1 tuyến cụ thể)
    const regOnlyFilter = rf !== 'all' ? ['==', ['get', 'regionId'], rf] : null;
    ['city-beacons-3d', 'metro-city-hub-circle', 'metro-city-hub-label'].forEach(
      (lid) => {
        if (!map.getLayer(lid)) return;
        map.setFilter(lid, regOnlyFilter);
        map.setLayoutProperty(lid, 'visibility', selLine ? 'none' : 'visible');
      }
    );

    // Tăng cường độ nổi bật hào quang & làm dịu khối nhà xung quanh khi đang highlight 1 tuyến
    if (map.getLayer('metro-lines-main')) {
      map.setPaintProperty('metro-lines-main', 'line-opacity', selLine ? 1.0 : 0.94);
    }
    if (map.getLayer('metro-lines-planned-dash')) {
      map.setPaintProperty('metro-lines-planned-dash', 'line-opacity', selLine ? 1.0 : 0.88);
    }
    if (map.getLayer('metro-lines-glow')) {
      map.setPaintProperty('metro-lines-glow', 'line-opacity', selLine ? 0.68 : 0.28);
    }
    if (map.getLayer('metro-stations-dot')) {
      map.setPaintProperty('metro-stations-dot', 'circle-opacity', 1.0);
      map.setPaintProperty('metro-stations-dot', 'circle-stroke-opacity', 1.0);
    }
    if (map.getLayer('metro-stations-label')) {
      map.setPaintProperty('metro-stations-label', 'text-opacity', 1.0);
      // Khi chỉ xem 1 tuyến -> cho phép hiện rõ tên TẤT CẢ các ga trên tuyến đó
      map.setLayoutProperty('metro-stations-label', 'text-allow-overlap', Boolean(selLine));
    }

    // Dịu độ mờ tòa nhà 3D nền khi highlight 1 tuyến để cầu cạn 3D, nhà ga kính & tàu 3D nổi bật tuyệt đối
    if (map.getLayer('building-3d')) {
      map.setPaintProperty('building-3d', 'fill-extrusion-opacity', selLine ? 0.36 : 0.85);
    }
    if (map.getLayer('dark-buildings-3d')) {
      map.setPaintProperty('dark-buildings-3d', 'fill-extrusion-opacity', selLine ? 0.48 : 0.85);
    }

    // Ẩn trục liên vùng khi đang cô lập 1 tuyến metro để bản đồ cực thoáng, dễ quan sát
    const bbVis = showBB && !selLine ? 'visible' : 'none';
    ['backbones-casing', 'backbones-line'].forEach((lid) => {
      if (map.getLayer(lid)) map.setLayoutProperty(lid, 'visibility', bbVis);
    });
    if (map.getLayer('metro-tod-zones')) {
      map.setLayoutProperty(
        'metro-tod-zones',
        'visibility',
        showTod ? 'visible' : 'none'
      );
    }

    map.triggerRepaint();
  };

  // Gắn toàn bộ ánh sáng 3D, bầu trời chân trời, khối nhà 3D phân sắc theo chiều cao,
  // cầu cạn 3D, trụ cầu 3D, nhà ga 3D 3 tầng và đoàn tàu 3D khớp nối lên MapLibre
  const attachMetroLayers = (map, theme) => {
    const isDark = theme === 'dark';
    const textFont = isDark
      ? ['Open Sans Bold', 'Noto Sans Regular']
      : ['Noto Sans Bold'];

    // 1. Cinematic Directional Golden Sunlight & Atmospheric Horizon Sky Dome
    try {
      map.setLight({
        anchor: 'viewport',
        color: isDark ? '#FFDAA8' : '#FFF3DC',
        intensity: isDark ? 0.58 : 0.48,
        position: [1.35, 210, 42]
      });
    } catch {
      // Ignore if light API unavailable
    }

    try {
      map.setSky({
        'sky-color': isDark ? '#0B0610' : '#7BAEE0',
        'sky-horizon-blend': 0.52,
        'horizon-color': isDark ? '#3A1118' : '#F3E6D0',
        'horizon-fog-blend': 0.72,
        'fog-color': isDark ? '#180B10' : '#EAE3D5',
        'fog-ground-blend': 0.5
      });
    } catch {
      // Ignore if sky API unavailable
    }

    if (!map.hasImage('metro-train-icon')) {
      map.addImage('metro-train-icon', createTrainCanvasIcon(64), {
        pixelRatio: 2
      });
    }

    // 2. Upgrade Real 3D City Buildings (Height-Gradient Architectural Coloring in BOTH Light & Dark!)
    if (!isDark && map.getLayer('building-3d')) {
      // Hạ minzoom xuống 12.2 để vừa chọn thành phố là khối nhà 3D nổi lên ngay lập tức!
      map.setLayerZoomRange('building-3d', 12.2, 24);
      map.setPaintProperty('building-3d', 'fill-extrusion-color', [
        'interpolate',
        ['linear'],
        ['coalesce', ['get', 'render_height'], 12],
        0,
        '#EDE6DA',
        20,
        '#E1D5C2',
        45,
        '#CFAF8A',
        90,
        '#B87F5E',
        160,
        '#8F3C38'
      ]);
      map.setPaintProperty('building-3d', 'fill-extrusion-opacity', 0.9);
      map.setPaintProperty('building-3d', 'fill-extrusion-vertical-gradient', true);
    } else if (isDark && map.getSource('protomaps') && !map.getLayer('dark-buildings-3d')) {
      // Bổ sung lớp khối nhà 3D phát sáng ấm cho nền Đêm (CARTO Dark Matter)
      const firstLabel = map
        .getStyle()
        .layers.find((l) => l.type === 'symbol' && l.layout?.['text-field']);
      map.addLayer(
        {
          id: 'dark-buildings-3d',
          type: 'fill-extrusion',
          source: 'protomaps',
          'source-layer': 'buildings',
          minzoom: 12.2,
          paint: {
            'fill-extrusion-color': [
              'interpolate',
              ['linear'],
              ['coalesce', ['get', 'height'], 14],
              0,
              '#201B26',
              25,
              '#2F2536',
              60,
              '#59363B',
              110,
              '#9B5E3A',
              180,
              '#DFAA4C'
            ],
            'fill-extrusion-height': ['coalesce', ['get', 'height'], 14],
            'fill-extrusion-base': ['coalesce', ['get', 'min_height'], 0],
            'fill-extrusion-opacity': 0.88,
            'fill-extrusion-vertical-gradient': true
          }
        },
        firstLabel?.id
      );
    }

    // 3. Register GeoJSON Sources (Vietnam-Only Sovereignty Mask + Islands + Metro Corridors)
    const sourcesToAdd = [
      ['vietnam-outside-mask', vietnamMaskData.outsideMaskFC],
      ['vietnam-border', vietnamMaskData.vietnamBorderFC],
      ['vietnam-offshore-islands', vietnamMaskData.offshoreIslandsFC],
      ['vietnam-archipelago-rings', vietnamMaskData.archipelagoRingsFC],
      ['metro-backbones', geoData.backbonesFC],
      ['metro-lines', geoData.linesFC],
      ['metro-tod-zones', geoData.todZoneFC],
      ['metro-stations', geoData.stationsFC],
      ['metro-city-hubs', geoData.cityHubsFC],
      ['city-beacons-3d', geoData.cityBeacon3DFC],
      ['metro-islands', geoData.islandsFC],
      ['metro-trains-markers', { type: 'FeatureCollection', features: [] }]
    ];

    for (const [id, data] of sourcesToAdd) {
      if (!map.getSource(id)) {
        map.addSource(id, { type: 'geojson', data });
      }
    }

    // 3.5. MẶT NẠ CHỦ QUYỀN VIỆT NAM: Che sạch toàn bộ các quốc gia lân cận, chỉ giữ lại duy nhất đất liền & các đảo Việt Nam
    map.addLayer({
      id: 'vietnam-outside-mask',
      type: 'fill',
      source: 'vietnam-outside-mask',
      paint: {
        'fill-color': isDark ? '#0B131F' : '#C8DEEE',
        'fill-opacity': 1
      }
    });

    // Viền hào quang & đường biên giới + bờ biển Việt Nam sắc nét
    map.addLayer({
      id: 'vietnam-border-glow',
      type: 'line',
      source: 'vietnam-border',
      paint: {
        'line-color': isDark ? '#F5B82E' : '#810100',
        'line-width': ['interpolate', ['linear'], ['zoom'], 5, 5.5, 11, 8],
        'line-blur': 4,
        'line-opacity': isDark ? 0.42 : 0.28
      }
    });
    map.addLayer({
      id: 'vietnam-border-line',
      type: 'line',
      source: 'vietnam-border',
      paint: {
        'line-color': isDark ? '#F5C451' : '#810100',
        'line-width': ['interpolate', ['linear'], ['zoom'], 5, 1.8, 11, 2.4],
        'line-opacity': 0.9
      }
    });

    // Vùng khoanh chủ quyền & toàn bộ 258 đảo/bãi đá thuộc Quần đảo Hoàng Sa & Trường Sa nổi bật trên Biển Đông
    map.addLayer({
      id: 'vietnam-archipelago-rings-fill',
      type: 'fill',
      source: 'vietnam-archipelago-rings',
      maxzoom: 10.5,
      paint: {
        'fill-color': isDark ? '#F5B82E' : '#810100',
        'fill-opacity': isDark ? 0.08 : 0.06
      }
    });
    map.addLayer({
      id: 'vietnam-archipelago-rings-line',
      type: 'line',
      source: 'vietnam-archipelago-rings',
      maxzoom: 10.5,
      paint: {
        'line-color': isDark ? '#F5C451' : '#810100',
        'line-width': 1.5,
        'line-dasharray': [3, 2.2],
        'line-opacity': 0.65
      }
    });
    map.addLayer({
      id: 'vietnam-offshore-islands-fill',
      type: 'fill',
      source: 'vietnam-offshore-islands',
      paint: {
        'fill-color': isDark ? '#F5D68A' : '#F6EBD8',
        'fill-opacity': 0.96
      }
    });
    map.addLayer({
      id: 'vietnam-offshore-islands-outline',
      type: 'line',
      source: 'vietnam-offshore-islands',
      paint: {
        'line-color': isDark ? '#F5B82E' : '#810100',
        'line-width': ['interpolate', ['linear'], ['zoom'], 5, 1.8, 10, 2.4],
        'line-opacity': 0.95
      }
    });

    // 4. TOD Impact Radius Zones (Soft Translucent Glowing Halos Around Metro Stations)
    map.addLayer({
      id: 'metro-tod-zones',
      type: 'fill',
      source: 'metro-tod-zones',
      minzoom: 11.2,
      paint: {
        'fill-color': ['get', 'color'],
        'fill-opacity': isDark ? 0.14 : 0.11,
        'fill-outline-color': ['get', 'color']
      }
    });

    // 5. National Inter-Regional Backbones
    map.addLayer({
      id: 'backbones-casing',
      type: 'line',
      source: 'metro-backbones',
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: {
        'line-color': isDark ? '#0B0608' : '#FFFFFF',
        'line-width': ['interpolate', ['linear'], ['zoom'], 5, 4.5, 11, 7],
        'line-opacity': 0.65
      }
    });
    map.addLayer({
      id: 'backbones-line',
      type: 'line',
      source: 'metro-backbones',
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: {
        'line-color': ['get', 'color'],
        'line-width': ['interpolate', ['linear'], ['zoom'], 5, 2.4, 11, 4],
        'line-dasharray': [2.2, 1.4],
        'line-opacity': 0.85
      }
    });

    // 6. Crisp Ground Glow & 2D Metro Route Lines (Visible at ALL zoom levels)
    map.addLayer({
      id: 'metro-lines-glow',
      type: 'line',
      source: 'metro-lines',
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: {
        'line-color': ['get', 'color'],
        'line-width': ['interpolate', ['linear'], ['zoom'], 5, 6, 12, 16, 15, 24],
        'line-blur': 7,
        'line-opacity': 0.3
      }
    });
    map.addLayer({
      id: 'metro-lines-casing',
      type: 'line',
      source: 'metro-lines',
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: {
        'line-color': isDark ? '#12080A' : '#FFFFFF',
        'line-width': ['interpolate', ['linear'], ['zoom'], 5, 4, 12, 8.5, 15, 11],
        'line-opacity': 0.9
      }
    });
    map.addLayer({
      id: 'metro-lines-main',
      type: 'line',
      source: 'metro-lines',
      filter: ['!=', ['get', 'status'], 'planned'],
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: {
        'line-color': ['get', 'color'],
        'line-width': ['interpolate', ['linear'], ['zoom'], 5, 2.6, 12, 5.2, 15, 7],
        'line-opacity': 0.96
      }
    });
    map.addLayer({
      id: 'metro-lines-planned-dash',
      type: 'line',
      source: 'metro-lines',
      filter: ['==', ['get', 'status'], 'planned'],
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: {
        'line-color': ['get', 'color'],
        'line-width': ['interpolate', ['linear'], ['zoom'], 5, 2.2, 12, 4.4, 15, 6],
        'line-dasharray': [1.8, 1.2],
        'line-opacity': 0.9
      }
    });

    // 7. Crisp Station Click Targets & High-Contrast Vietnamese Station Labels
    map.addLayer({
      id: 'metro-stations-dot',
      type: 'circle',
      source: 'metro-stations',
      minzoom: 9.2,
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 9.2, 3.6, 13, 6.2, 16, 8],
        'circle-color': '#FFFFFF',
        'circle-stroke-color': ['get', 'color'],
        'circle-stroke-width': 2.6
      }
    });

    map.addLayer({
      id: 'metro-stations-label',
      type: 'symbol',
      source: 'metro-stations',
      minzoom: 10.6,
      layout: {
        'text-field': ['get', 'name'],
        'text-size': ['interpolate', ['linear'], ['zoom'], 10.6, 11, 14.5, 13.5],
        'text-offset': [0, 1.5],
        'text-anchor': 'top',
        'text-font': textFont,
        'text-allow-overlap': false,
        'text-padding': 4
      },
      paint: {
        'text-color': isDark ? '#FAF9F5' : '#1B1717',
        'text-halo-color': isDark ? 'rgba(15,8,10,0.95)' : 'rgba(255,255,255,0.98)',
        'text-halo-width': 2.6
      }
    });

    // 8. TRUE THREE.JS 3D ARCHITECTURAL METRO LAYER (Cầu cạn cong 3D, trụ chữ T, nhà ga mái vòm kính, tàu 3 toa khí động học!)
    // Đặt ngay dưới 'metro-stations-label' để tên ga tiếng Việt luôn nổi rõ phía trên mô hình 3D
    if (!map.getLayer('metro-threejs-3d')) {
      map.addLayer(
        createMetroThreeCustomLayer(METRO_CITIES, () => stateRef.current),
        'metro-stations-label'
      );
    }

    // 11. National 3D Hexagonal City Beacon Spires (Visible at Toàn quốc zoom 4..10.2)
    map.addLayer({
      id: 'city-beacons-3d',
      type: 'fill-extrusion',
      source: 'city-beacons-3d',
      maxzoom: 10.3,
      paint: {
        'fill-extrusion-color': ['get', 'color'],
        'fill-extrusion-base': 0,
        'fill-extrusion-height': ['get', 'height'],
        'fill-extrusion-opacity': [
          'interpolate',
          ['linear'],
          ['zoom'],
          5,
          0.9,
          9.5,
          0.6,
          10.2,
          0
        ],
        'fill-extrusion-vertical-gradient': true
      }
    });

    map.addLayer({
      id: 'metro-city-hub-circle',
      type: 'circle',
      source: 'metro-city-hubs',
      maxzoom: 10.3,
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 5, 6.5, 9.5, 9],
        'circle-color': ['get', 'color'],
        'circle-stroke-color': '#FAF9F5',
        'circle-stroke-width': 2.4
      }
    });

    map.addLayer({
      id: 'metro-city-hub-label',
      type: 'symbol',
      source: 'metro-city-hubs',
      maxzoom: 10.3,
      layout: {
        'text-field': ['get', 'label'],
        'text-size': ['interpolate', ['linear'], ['zoom'], 5, 11, 9, 13],
        'text-offset': [0, -1.4],
        'text-anchor': 'bottom',
        'text-font': textFont,
        'text-allow-overlap': false
      },
      paint: {
        'text-color': isDark ? '#FFF5D1' : '#810100',
        'text-halo-color': isDark ? 'rgba(18,8,10,0.95)' : 'rgba(255,255,255,0.96)',
        'text-halo-width': 2.2
      }
    });

    // 12. Sovereignty Labels (Quần đảo Hoàng Sa, Trường Sa & các đảo lớn Việt Nam)
    map.addLayer({
      id: 'sovereign-islands-label',
      type: 'symbol',
      source: 'metro-islands',
      layout: {
        'text-field': ['get', 'label'],
        'text-size': [
          'case',
          ['==', ['get', 'tier'], 'archipelago'],
          12.5,
          10.5
        ],
        'text-font': textFont,
        'text-justify': 'center',
        'text-allow-overlap': true
      },
      paint: {
        'text-color': isDark ? '#F5C451' : '#810100',
        'text-halo-color': isDark ? 'rgba(11,19,31,0.95)' : 'rgba(255,255,255,0.96)',
        'text-halo-width': 2.2
      }
    });

    // 13. Inter-Regional Bullet Train Icons (Zoomed out / national corridors)
    map.addLayer({
      id: 'metro-trains-markers-layer',
      type: 'symbol',
      source: 'metro-trains-markers',
      layout: {
        'icon-image': 'metro-train-icon',
        'icon-size': ['interpolate', ['linear'], ['zoom'], 5, 0.56, 10, 0.82],
        'icon-rotate': ['get', 'bearing'],
        'icon-rotation-alignment': 'map',
        'icon-allow-overlap': true,
        'icon-ignore-placement': true
      }
    });

    syncMapFilters(map);
  };

  // Initialize MapLibre 3D Map
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    const map = new maplibregl.Map({
      container,
      style: mapTheme === 'light' ? STYLE_LIGHT : STYLE_DARK,
      center: REGION_PRESETS.all.center,
      zoom: REGION_PRESETS.all.zoom,
      minZoom: 5.0,
      maxBounds: VIETNAM_MAX_BOUNDS,
      pitch: is3D ? 36 : 0,
      bearing: 0,
      maxPitch: 68,
      antialias: true,
      scrollZoom: true
    });

    mapRef.current = map;

    const ro = new ResizeObserver(() => {
      map.resize();
    });
    ro.observe(container);

    map.on('load', () => {
      attachMetroLayers(map, mapTheme);
      // Căn toàn cảnh vừa khít tối đa hình chữ S Việt Nam + Hoàng Sa & Trường Sa
      map.fitBounds(VIETNAM_FIT_BOUNDS, {
        padding: { top: 22, bottom: 22, left: 22, right: 22 },
        pitch: is3D ? 36 : 0,
        bearing: 0,
        duration: 0
      });
      setMapLoaded(true);
    });

    // Stop cinematic auto-orbit as soon as user interacts manually
    map.on('mousedown', () => {
      if (stateRef.current.autoOrbit) {
        setAutoOrbit(false);
      }
    });
    map.on('touchstart', () => {
      if (stateRef.current.autoOrbit) {
        setAutoOrbit(false);
      }
    });

    // Interactive Clicks on 3D City Beacons, 3D Station Pavilions & 3D Viaducts
    ['city-beacons-3d', 'metro-city-hub-circle', 'metro-city-hub-label'].forEach(
      (lid) => {
        map.on('click', lid, (e) => {
          const props = e.features?.[0]?.properties;
          if (props?.id) handleSelectCity(props.id);
        });
      }
    );

    const handleStationClick = (e) => {
      const feat = e.features?.[0];
      if (!feat) return;
      const p = feat.properties;
      const lngLat = e.lngLat;
      stateRef.current = {
        ...stateRef.current,
        selectedCityId: p.cityId,
        selectedLineId: p.lineId
      };
      setSelectedCityId(p.cityId);
      setSelectedLineId(p.lineId);
      setSelectedStationName(p.name);
      syncMapFilters(map);

      popupRef.current?.remove();
      popupRef.current = new maplibregl.Popup({
        closeButton: true,
        offset: 14
      })
        .setLngLat(lngLat)
        .setHTML(
          `<div style="font-family:sans-serif;padding:2px 4px;color:#1B1717;max-width:220px;">
            <div style="font-size:10px;font-weight:700;text-transform:uppercase;color:${p.color};letter-spacing:0.06em;">${p.lineCode}</div>
            <div style="font-size:14px;font-weight:800;margin-top:2px;">${p.name}</div>
            <div style="font-size:11px;color:#555;margin-top:2px;">${p.lineName}</div>
          </div>`
        )
        .addTo(map);
    };

    ['metro-stations-dot', 'metro-stations-label'].forEach((lid) => {
      map.on('click', lid, handleStationClick);
    });

    const handleLineClick = (e) => {
      const feat = e.features?.[0];
      if (!feat) return;
      const p = feat.properties;
      const city = METRO_CITIES.find((c) => c.id === p.cityId);
      const line = city?.lines.find((l) => l.id === p.id);
      stateRef.current = {
        ...stateRef.current,
        selectedCityId: p.cityId,
        selectedLineId: p.id
      };
      setSelectedCityId(p.cityId);
      setSelectedLineId(p.id);
      setSelectedStationName(null);
      setAutoOrbit(false);
      popupRef.current?.remove();
      syncMapFilters(map);
      if (line) {
        flyToLineBounds(map, line, stateRef.current.is3D);
      }
    };
    ['metro-lines-casing', 'metro-lines-main', 'metro-lines-planned-dash'].forEach(
      (lid) => {
        map.on('click', lid, handleLineClick);
      }
    );

    [
      'city-beacons-3d',
      'metro-city-hub-circle',
      'metro-city-hub-label',
      'metro-stations-dot',
      'metro-stations-label',
      'metro-lines-casing',
      'metro-lines-main',
      'metro-lines-planned-dash'
    ].forEach((lid) => {
      map.on('mouseenter', lid, () => {
        map.getCanvas().style.cursor = 'pointer';
      });
      map.on('mouseleave', lid, () => {
        map.getCanvas().style.cursor = '';
      });
    });

    // Smooth 60fps Loop for True 3D Multi-Car Trains + Optional Cinematic 3D Auto-Orbit
    let rafId = 0;
    let lastNow = performance.now();
    let isInView = true;

    const io = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const animateLoop = (now) => {
      rafId = requestAnimationFrame(animateLoop);
      if (!isInView || !map.isStyleLoaded()) {
        lastNow = now;
        return;
      }

      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      const st = stateRef.current;

      // Advance all trains along metric polylines
      if (st.isPlaying) {
        for (const tr of geoData.trainTracks) {
          tr.dist += tr.speedMetersPerSec * dt * tr.dir;
          if (tr.dist >= tr.metrics.totalMeters) {
            tr.dist = tr.metrics.totalMeters;
            tr.dir = -1;
          } else if (tr.dist <= 0) {
            tr.dist = 0;
            tr.dir = 1;
          }
        }
      }

      // Update National Bullet Train Markers (Three.js custom layer renders city-level 3D trains directly on GPU!)
      const currentZoom = map.getZoom();
      if (currentZoom < 10.6 || (st.showBackbone && !st.selectedLineId)) {
        const { trainMarkersFC } = buildAnimated3DTrainFeatures(
          geoData.trainTracks,
          st,
          currentZoom
        );
        map.getSource('metro-trains-markers')?.setData(trainMarkersFC);
      } else {
        map
          .getSource('metro-trains-markers')
          ?.setData({ type: 'FeatureCollection', features: [] });
      }

      // Gentle 360° cinematic 3D camera orbit when enabled
      if (st.autoOrbit) {
        map.setBearing((map.getBearing() + dt * 11) % 360);
      }
    };

    rafId = requestAnimationFrame(animateLoop);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      popupRef.current?.remove();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (map && map.isStyleLoaded()) {
      syncMapFilters(map);
    }
  }, [
    selectedCityId,
    statusFilter,
    regionFilter,
    selectedLineId,
    showBackbone,
    showTodZones,
    isPlaying,
    mapLoaded
  ]);

  const handleToggleTheme = () => {
    const next = mapTheme === 'light' ? 'dark' : 'light';
    stateRef.current = { ...stateRef.current, mapTheme: next };
    setMapTheme(next);
    const map = mapRef.current;
    if (!map) return;
    map.setStyle(next === 'light' ? STYLE_LIGHT : STYLE_DARK);
    map.once('style.load', () => {
      attachMetroLayers(map, next);
    });
  };

  const handleToggle3D = () => {
    const next = !is3D;
    setIs3D(next);
    if (!next) setAutoOrbit(false);
    mapRef.current?.easeTo({
      pitch: next ? (selectedCityId ? 60 : 42) : 0,
      bearing: next ? (selectedCityId ? -18 : 0) : 0,
      duration: 650
    });
  };

  const handleToggleAutoOrbit = () => {
    const next = !autoOrbit;
    setAutoOrbit(next);
    if (next && !is3D) {
      setIs3D(true);
      mapRef.current?.easeTo({ pitch: 58, duration: 500 });
    }
  };

  const handleToggleFullscreen = () => {
    const el = wrapperRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const handleOverview = () => {
    setSelectedCityId(null);
    setSelectedLineId(null);
    setSelectedStationName(null);
    setRegionFilter('all');
    setAutoOrbit(false);
    popupRef.current?.remove();
    mapRef.current?.fitBounds(VIETNAM_FIT_BOUNDS, {
      padding: { top: 24, bottom: 24, left: 24, right: 24 },
      pitch: is3D ? 36 : 0,
      bearing: 0,
      duration: 1100
    });
  };

  const handleSelectRegion = (regId) => {
    setRegionFilter(regId);
    setSelectedCityId(null);
    setSelectedLineId(null);
    setSelectedStationName(null);
    setAutoOrbit(false);
    popupRef.current?.remove();
    const p = REGION_PRESETS[regId] || REGION_PRESETS.all;
    mapRef.current?.flyTo({
      center: p.center,
      zoom: p.zoom,
      pitch: is3D ? 48 : 0,
      bearing: is3D ? p.bearing : 0,
      duration: 1100
    });
  };

  const handleSelectCity = (cityId) => {
    const city = METRO_CITIES.find((c) => c.id === cityId);
    if (!city) return;
    setSelectedCityId(cityId);
    setSelectedLineId(null);
    setSelectedStationName(null);
    setAutoOrbit(false);
    popupRef.current?.remove();
    // Phóng to sát đô thị (>= 13.5) & nghiêng 62° để nhà ga kính, cầu cạn & đoàn tàu 3D cực sắc nét!
    mapRef.current?.flyTo({
      center: city.center,
      zoom: Math.max(city.zoom + 1.45, 13.5),
      pitch: is3D ? 62 : 0,
      bearing: is3D ? city.bearing : 0,
      duration: 1200
    });
  };

  const handleSelectLine = (cityId, lineId) => {
    const city = METRO_CITIES.find((c) => c.id === cityId);
    const line = city?.lines.find((l) => l.id === lineId);
    if (!city || !line) return;

    setSelectedCityId(cityId);
    setSelectedStationName(null);
    setAutoOrbit(false);
    popupRef.current?.remove();

    if (selectedLineId === lineId) {
      setSelectedLineId(null);
      mapRef.current?.flyTo({
        center: city.center,
        zoom: Math.max(city.zoom + 1.45, 13.5),
        pitch: is3D ? 62 : 0,
        duration: 900
      });
      return;
    }

    setSelectedLineId(lineId);
    flyToLineBounds(mapRef.current, line, is3D);
  };

  const handleClearSelectedLine = () => {
    setSelectedLineId(null);
    setSelectedStationName(null);
    popupRef.current?.remove();
    if (activeCity) {
      mapRef.current?.flyTo({
        center: activeCity.center,
        zoom: Math.max(activeCity.zoom + 1.45, 13.5),
        pitch: is3D ? 62 : 0,
        bearing: is3D ? activeCity.bearing : 0,
        duration: 900
      });
    }
  };

  const handleFocusStation = (station, line) => {
    setSelectedStationName(station.name);
    const map = mapRef.current;
    if (!map) return;

    map.flyTo({
      center: station.coord,
      zoom: 16.5,
      pitch: is3D ? 64 : 0,
      bearing: is3D ? -22 : 0,
      duration: 1000
    });

    popupRef.current?.remove();
    popupRef.current = new maplibregl.Popup({
      closeButton: true,
      offset: 16
    })
      .setLngLat(station.coord)
      .setHTML(
        `<div style="font-family:sans-serif;padding:2px 4px;color:#1B1717;max-width:220px;">
          <div style="font-size:10px;font-weight:700;text-transform:uppercase;color:${line.color};letter-spacing:0.06em;">${line.code}</div>
          <div style="font-size:14px;font-weight:800;margin-top:2px;">${station.name}</div>
          <div style="font-size:11px;color:#555;margin-top:2px;">${line.name}</div>
        </div>`
      )
      .addTo(map);
  };

  const handlePrevCity = () => {
    const idx = activeCityIdx <= 0 ? METRO_CITIES.length - 1 : activeCityIdx - 1;
    handleSelectCity(METRO_CITIES[idx].id);
  };

  const handleNextCity = () => {
    const idx =
      activeCityIdx < 0 || activeCityIdx >= METRO_CITIES.length - 1
        ? 0
        : activeCityIdx + 1;
    handleSelectCity(METRO_CITIES[idx].id);
  };

  const filteredCityLines = activeCity
    ? activeCity.lines.filter(
        (l) => statusFilter === 'all' || l.status === statusFilter
      )
    : [];

  return (
    <motion.div
      ref={wrapperRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.08 }}
      transition={{ duration: 0.75, ease: 'easeOut' }}
      className={`${
        isFullscreen
          ? 'w-screen h-screen rounded-none my-0 flex flex-col'
          : 'my-8 sm:my-12 rounded-3xl'
      } overflow-hidden border border-[#810100]/30 bg-[#17090B] text-[#FAF9F5] shadow-[0_32px_80px_-20px_rgba(27,23,23,0.42)]`}
    >
      {/* Top Crimson-Gold Accent Line */}
      <div className="h-1 w-full bg-gradient-to-r from-[#810100] via-[#F5B82E] to-[#810100] shrink-0" />

      {/* =================================================================
          HEADER MASTHEAD (TINH GỌN ĐỂ BẢN ĐỒ CHIẾM TỐI ĐA MÀN HÌNH)
         ================================================================= */}
      <div className="px-4 sm:px-7 py-3.5 sm:py-4 border-b border-white/10 bg-gradient-to-b from-[#290B0E] to-[#17090B] flex flex-col lg:flex-row lg:items-center justify-between gap-3 shrink-0">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 text-[10px] font-bold tracking-[0.18em] uppercase mb-1">
            <TrainFront className="w-3.5 h-3.5 text-amber-300" />
            <span>Bản đồ 3D chủ quyền Việt Nam — Mạng lưới đường sắt đô thị</span>
          </div>

          <h4 className="font-anton text-xl sm:text-2xl md:text-3xl text-[#FAF9F5] uppercase tracking-wide leading-tight">
            Bản đồ Mạng lưới Metro Việt Nam 3D
          </h4>

          <p className="mt-0.5 text-xs sm:text-[13px] text-[#EDEBDD]/80 leading-relaxed text-left">
            Hiển thị trọn vẹn lãnh thổ Việt Nam cùng các đảo và quần đảo Hoàng Sa, Trường Sa với mô hình cầu cạn 3D, nhà ga mái vòm kính và đoàn tàu 3 toa chạy trực tiếp trên phố phường thực tế.
          </p>
        </div>

        {/* National Summary Stat Chips */}
        <div className="grid grid-cols-3 gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              setStatusFilter(statusFilter === 'operating' ? 'all' : 'operating')
            }
            className={`px-3 py-2 rounded-2xl border text-center transition-all cursor-pointer ${
              statusFilter === 'operating'
                ? 'bg-emerald-500/25 border-emerald-400'
                : 'bg-white/[0.05] border-white/12 hover:border-emerald-400/50'
            }`}
          >
            <span className="font-anton text-lg text-emerald-300 block leading-none">
              {NATIONAL_METRO_SUMMARY.operatingLines} tuyến
            </span>
            <span className="text-[10px] text-[#EDEBDD]/70 uppercase tracking-wider mt-1 block">
              Đang khai thác
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              setStatusFilter(
                statusFilter === 'construction' ? 'all' : 'construction'
              )
            }
            className={`px-3 py-2 rounded-2xl border text-center transition-all cursor-pointer ${
              statusFilter === 'construction'
                ? 'bg-amber-500/25 border-amber-400'
                : 'bg-white/[0.05] border-white/12 hover:border-amber-400/50'
            }`}
          >
            <span className="font-anton text-lg text-amber-300 block leading-none">
              {NATIONAL_METRO_SUMMARY.constructionLines} tuyến
            </span>
            <span className="text-[10px] text-[#EDEBDD]/70 uppercase tracking-wider mt-1 block">
              Đang xây dựng
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              setStatusFilter(statusFilter === 'planned' ? 'all' : 'planned')
            }
            className={`px-3 py-2 rounded-2xl border text-center transition-all cursor-pointer ${
              statusFilter === 'planned'
                ? 'bg-sky-500/25 border-sky-400'
                : 'bg-white/[0.05] border-white/12 hover:border-sky-400/50'
            }`}
          >
            <span className="font-anton text-lg text-sky-300 block leading-none">
              {NATIONAL_METRO_SUMMARY.plannedLines}
            </span>
            <span className="text-[10px] text-[#EDEBDD]/70 uppercase tracking-wider mt-1 block">
              Quy hoạch
            </span>
          </button>
        </div>
      </div>

      {/* =================================================================
          MAX-WIDTH SIDE-BY-SIDE LAYOUT: COLLAPSIBLE SIDEBAR + MASSIVE 3D MAP
         ================================================================= */}
      <div className={`flex flex-col lg:flex-row ${isFullscreen ? 'flex-1 min-h-0' : ''}`}>
        {/* LEFT SIDEBAR: GỌN GÀNG, CÓ THỂ THU GỌN ĐỂ BẢN ĐỒ FULL 100% CHIỀU NGANG */}
        {sidebarOpen && (
          <div
            className={`w-full lg:w-[315px] xl:w-[335px] shrink-0 flex flex-col bg-[#1B0B0E] border-b lg:border-b-0 lg:border-r border-white/12 ${
              isFullscreen
                ? 'h-[360px] lg:h-full'
                : 'lg:h-[88vh] lg:min-h-[800px] lg:max-h-[980px]'
            }`}
          >
          <div className="p-3.5 border-b border-white/10 space-y-2.5 bg-[#230C10]">
            {/* 4 Region Tabs */}
            <div className="grid grid-cols-4 gap-1">
              {Object.values(REGION_PRESETS).map((reg) => {
                const isSel = regionFilter === reg.id && !selectedCityId;
                return (
                  <button
                    key={reg.id}
                    type="button"
                    onClick={() =>
                      reg.id === 'all'
                        ? handleOverview()
                        : handleSelectRegion(reg.id)
                    }
                    className={`px-1.5 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer text-center ${
                      isSel || (regionFilter === reg.id && reg.id !== 'all')
                        ? 'bg-[#810100] text-amber-100 shadow-sm'
                        : 'bg-white/6 text-[#EDEBDD]/75 hover:bg-white/12 hover:text-white'
                    }`}
                  >
                    {reg.label.replace('Miền ', '')}
                  </button>
                );
              })}
            </div>

            {/* 4 Status Filter Pills */}
            <div className="grid grid-cols-4 gap-1">
              {STATUS_FILTERS.map((f) => {
                const isSel = statusFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setStatusFilter(f.id)}
                    className={`inline-flex items-center justify-center gap-1 px-1.5 py-1 rounded-lg text-[10px] font-semibold transition-all cursor-pointer border ${
                      isSel
                        ? 'bg-white/16 text-white border-amber-300/60'
                        : 'bg-white/[0.03] text-[#EDEBDD]/70 border-white/8 hover:bg-white/10'
                    }`}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: f.dot }}
                    />
                    <span className="truncate">{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5 max-h-[420px] lg:max-h-none">
            {!activeCity ? (
              <>
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/25">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-300 mb-2 text-left">
                    Phóng cận cảnh 3D tới 3 tuyến đang khai thác:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {OPERATING_QUICK_LINKS.map((item) => (
                      <button
                        key={item.lineId}
                        type="button"
                        onClick={() => handleSelectLine(item.cityId, item.lineId)}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 text-[11px] font-semibold text-emerald-100 transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  {visibleCities.map((city) => (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => handleSelectCity(city.id)}
                      className="w-full flex items-center justify-between gap-2.5 p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/8 hover:border-amber-300/45 text-left transition-all cursor-pointer group"
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span
                          className="w-2.5 h-2.5 rounded-full mt-1 shrink-0"
                          style={{ backgroundColor: city.accentColor }}
                        />
                        <div className="min-w-0">
                          <span className="text-xs sm:text-[13px] font-bold text-[#FAF9F5] block truncate group-hover:text-amber-200">
                            {city.name}
                          </span>
                          <span className="text-[10.5px] text-[#EDEBDD]/60 block truncate mt-0.5">
                            {city.lines.length} tuyến chính • {city.totalKm}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#EDEBDD]/40 group-hover:text-amber-300 shrink-0" />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="space-y-3">
                <div>
                  <button
                    type="button"
                    onClick={handleOverview}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-300 hover:text-amber-200 mb-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Quay lại 12 cụm toàn quốc</span>
                  </button>
                  <h5 className="font-anton text-xl sm:text-2xl text-[#FAF9F5] tracking-wide leading-tight">
                    {activeCity.name}
                  </h5>
                  <p className="text-[11px] text-[#EDEBDD]/65 text-left">
                    {activeCity.region} • {activeCity.totalKm}
                  </p>
                </div>

                <p className="text-xs text-[#EDEBDD]/82 leading-relaxed text-justify">
                  {activeCity.summary}
                </p>

                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-300 text-left">
                    Chọn tuyến để xem lộ trình phố phường & nhà ga 3D:
                  </p>

                  {filteredCityLines.length === 0 ? (
                    <p className="text-xs text-[#EDEBDD]/55 italic py-4 text-center">
                      Không có tuyến nào thuộc trạng thái đang lọc.
                    </p>
                  ) : (
                    filteredCityLines.map((line) => {
                      const isLineSel = selectedLineId === line.id;
                      const stMeta = LINE_STATUS_META[line.status];

                      return (
                        <div
                          key={line.id}
                          className={`rounded-xl border transition-all overflow-hidden ${
                            isLineSel
                              ? 'bg-white/[0.1] border-amber-300/65 shadow-md'
                              : 'bg-white/[0.04] border-white/10 hover:bg-white/[0.08]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => handleSelectLine(activeCity.id, line.id)}
                            className="w-full text-left p-3 cursor-pointer"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="flex items-center gap-2 min-w-0">
                                <span
                                  className="w-2.5 h-2.5 rounded-full shrink-0"
                                  style={{ backgroundColor: line.color }}
                                />
                                <span className="text-xs font-bold text-[#FAF9F5] truncate">
                                  {line.code}: {line.name}
                                </span>
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-full text-[9.5px] font-bold border shrink-0 ${stMeta.badgeClass}`}
                              >
                                {stMeta.label}
                              </span>
                            </div>

                            <div className="flex items-center gap-3 mt-1 pl-4 text-[10.5px] text-[#EDEBDD]/65">
                              <span>Dài {line.lengthKm}</span>
                              <span>{line.stationsCount} nhà ga</span>
                            </div>
                          </button>

                          {isLineSel && (
                            <div className="px-3 pb-3 pt-2 border-t border-white/10 space-y-2.5 bg-black/20">
                              <div className="p-2.5 rounded-lg bg-white/[0.05] border border-white/10">
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 mb-1">
                                  <Navigation className="w-3 h-3" />
                                  Tuyến phố đi qua:
                                </span>
                                <p className="text-[11.5px] text-[#FAF9F5]/92 leading-relaxed text-left">
                                  {line.corridor}
                                </p>
                              </div>

                              <p className="text-[11px] text-[#EDEBDD]/78 leading-relaxed text-justify">
                                {line.note}
                              </p>

                              <div>
                                <span className="block text-[10px] font-bold uppercase tracking-wider text-amber-200/80 mb-1.5">
                                  Bấm vào từng ga để phóng cận cảnh 3D (nhà ga & tàu 3D):
                                </span>
                                <div className="space-y-1 pl-1">
                                  {line.stations.map((st, sIdx) => {
                                    const isStSel = selectedStationName === st.name;
                                    return (
                                      <button
                                        key={`${line.id}-${st.name}`}
                                        type="button"
                                        onClick={() => handleFocusStation(st, line)}
                                        className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-left text-[11.5px] transition-colors cursor-pointer ${
                                          isStSel
                                            ? 'bg-[#810100] text-amber-100 font-bold'
                                            : 'hover:bg-white/10 text-[#EDEBDD]/85'
                                        }`}
                                      >
                                        <span
                                          className="w-2 h-2 rounded-full shrink-0 border border-white"
                                          style={{ backgroundColor: line.color }}
                                        />
                                        <span className="text-[10px] font-mono opacity-60 w-4 shrink-0">
                                          {String(sIdx + 1).padStart(2, '0')}
                                        </span>
                                        <span className="truncate flex-1">{st.name}</span>
                                        <MapPin className="w-3 h-3 opacity-55 shrink-0" />
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>

          {activeCity && (
            <div className="px-3.5 py-2.5 border-t border-white/10 bg-[#230C10] flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={handlePrevCity}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/8 hover:bg-[#810100] text-[#FAF9F5] font-semibold transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Cụm trước</span>
              </button>
              <span className="text-[11px] font-anton tracking-widest text-amber-200/80">
                {String(activeCityIdx + 1).padStart(2, '0')} /{' '}
                {String(METRO_CITIES.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={handleNextCity}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/8 hover:bg-[#810100] text-[#FAF9F5] font-semibold transition-colors cursor-pointer"
              >
                <span>Cụm tiếp</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
          </div>
        )}

        {/* ===============================================================
            RIGHT EXPANSIVE 3D STREET MAP (TO TỐI ĐA, CHIẾM TRỌN KHÔNG GIAN)
           =============================================================== */}
        <div
          className={`flex-1 min-w-0 relative bg-[#C8DEEE] ${
            isFullscreen
              ? 'h-full min-h-[480px]'
              : 'h-[660px] sm:h-[740px] lg:h-[88vh] lg:min-h-[800px] lg:max-h-[980px]'
          }`}
        >
          <div
            ref={mapContainerRef}
            className="w-full h-full"
            aria-label="Bản đồ 3D đường phố Mạng lưới Metro Việt Nam"
          />

          {/* Compact Floating Top-Right Micro Toolbar */}
          <div className="absolute top-3 right-3 z-10 flex flex-wrap items-center justify-end gap-1.5">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#17090B]/92 backdrop-blur-md border border-white/15 shadow-lg">
              <button
                type="button"
                onClick={handleToggle3D}
                title="Chuyển góc nhìn nghiêng 3D / phẳng 2D"
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                  is3D
                    ? 'bg-[#810100] text-amber-100'
                    : 'text-[#EDEBDD]/80 hover:bg-white/10'
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                <span>{is3D ? '3D' : '2D'}</span>
              </button>

              <button
                type="button"
                onClick={handleToggleAutoOrbit}
                title="Tự động xoay vòng 3D quanh khu vực đang xem"
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                  autoOrbit
                    ? 'bg-amber-400 text-neutral-950 font-bold'
                    : 'text-[#EDEBDD]/80 hover:bg-white/10'
                }`}
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${autoOrbit ? 'animate-spin' : ''}`}
                />
                <span className="hidden md:inline">Xoay 3D</span>
              </button>

              <button
                type="button"
                onClick={handleToggleTheme}
                title="Chuyển nền sáng (phố 3D ban ngày) / nền đêm (tòa nhà 3D phát sáng)"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-white/12 text-[11px] font-semibold text-[#FAF9F5] cursor-pointer"
              >
                {mapTheme === 'light' ? (
                  <>
                    <Moon className="w-3.5 h-3.5 text-amber-300" />
                    <span className="hidden sm:inline">Đêm</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-300" />
                    <span className="hidden sm:inline">Sáng</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowTodZones((v) => !v)}
                title="Bật/tắt vùng bán kính TOD quanh nhà ga"
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                  showTodZones
                    ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/35'
                    : 'text-[#EDEBDD]/65 hover:bg-white/10'
                }`}
              >
                <CircleDot className="w-3.5 h-3.5" />
                <span className="hidden md:inline">TOD</span>
              </button>

              <button
                type="button"
                onClick={() => setShowBackbone((v) => !v)}
                title="Bật/tắt 6 trục đường sắt liên vùng"
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                  showBackbone
                    ? 'bg-amber-400/20 text-amber-200 border border-amber-300/35'
                    : 'text-[#EDEBDD]/65 hover:bg-white/10'
                }`}
              >
                <Route className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">Liên vùng</span>
              </button>

              <button
                type="button"
                onClick={() => setIsPlaying((v) => !v)}
                title={isPlaying ? 'Tạm dừng đoàn tàu 3D' : 'Cho đoàn tàu 3D chạy'}
                className="p-1.5 rounded-lg hover:bg-white/12 text-[#FAF9F5] cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5 text-amber-300" />
                ) : (
                  <Play className="w-3.5 h-3.5 text-emerald-400" />
                )}
              </button>

              <span className="h-4 w-px bg-white/15" />

              <button
                type="button"
                onClick={() => mapRef.current?.zoomIn({ duration: 350 })}
                title="Phóng to"
                className="p-1.5 rounded-lg hover:bg-white/12 text-[#EDEBDD] cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => mapRef.current?.zoomOut({ duration: 350 })}
                title="Thu nhỏ"
                className="p-1.5 rounded-lg hover:bg-white/12 text-[#EDEBDD] cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleOverview}
                title="Về toàn cảnh Việt Nam"
                className="p-1.5 rounded-lg hover:bg-white/12 text-[#EDEBDD] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleToggleFullscreen}
                title={isFullscreen ? 'Thoát toàn màn hình' : 'Phóng to toàn màn hình'}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#810100]/80 hover:bg-[#810100] text-[11px] font-bold text-amber-100 transition-colors cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-3.5 h-3.5" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5" />
                )}
                <span className="hidden lg:inline">
                  {isFullscreen ? 'Thu gọn' : 'Toàn màn hình'}
                </span>
              </button>
            </div>
          </div>

          {/* Top-Left Controls: Nút Thu gọn/Mở danh sách + Pill tuyến đang highlight */}
          <div className="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-2 max-w-[68%] sm:max-w-[58%]">
            <button
              type="button"
              onClick={() => {
                setSidebarOpen((v) => !v);
                setTimeout(() => mapRef.current?.resize(), 80);
              }}
              title={sidebarOpen ? 'Thu gọn bảng danh sách để mở rộng bản đồ 100%' : 'Mở bảng danh sách các cụm & tuyến'}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#17090B]/92 hover:bg-[#810100] backdrop-blur-md border border-white/18 text-[11px] font-bold text-[#FAF9F5] shadow-lg transition-colors cursor-pointer shrink-0"
            >
              {sidebarOpen ? (
                <>
                  <PanelLeftClose className="w-3.5 h-3.5 text-amber-300" />
                  <span className="hidden sm:inline">Mở rộng bản đồ</span>
                </>
              ) : (
                <>
                  <PanelLeftOpen className="w-3.5 h-3.5 text-amber-300" />
                  <span>Danh sách tuyến</span>
                </>
              )}
            </button>

            {activeLine && (
              <div className="flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-xl bg-[#17090B]/92 backdrop-blur-md border border-amber-300/45 shadow-lg min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: activeLine.color }}
                />
                <span className="text-xs font-bold text-[#FAF9F5] truncate">
                  Đang chỉ hiện: {activeLine.code} — {activeLine.name}
                </span>
                <button
                  type="button"
                  onClick={handleClearSelectedLine}
                  title="Hiện lại tất cả các tuyến"
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white/12 hover:bg-[#810100] text-[10.5px] font-semibold text-amber-200 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-3 h-3" />
                  <span>Hiện tất cả</span>
                </button>
              </div>
            )}
          </div>

          {/* Subtle Bottom-Left Tip Pill */}
          <div className="hidden sm:flex items-center gap-2 absolute bottom-3 left-3 z-10 px-3 py-1.5 rounded-full bg-[#17090B]/85 backdrop-blur-md border border-white/15 text-[11px] text-[#EDEBDD]/85 pointer-events-none">
            <Compass className="w-3.5 h-3.5 text-amber-300" />
            <span>
              <strong className="text-amber-200">Cuộn chuột</strong> phóng to / thu nhỏ • <strong className="text-amber-200">Chuột phải + kéo</strong> xoay nghiêng 3D
            </span>
          </div>
        </div>
      </div>

      {/* =================================================================
          BOTTOM LEGEND BAR
         ================================================================= */}
      <div className="px-6 sm:px-10 py-3.5 bg-gradient-to-r from-[#22090A] via-[#2D0C0E] to-[#22090A] border-t border-amber-300/20 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#EDEBDD]/85">
        <span className="inline-flex items-center gap-2">
          <span className="w-4 h-1.5 rounded-sm bg-emerald-400" />
          <span>Cầu cạn 3D đang khai thác</span>
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="w-4 h-1.5 rounded-sm bg-amber-400" />
          <span>Cầu cạn 3D đang xây dựng</span>
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="w-4 h-0.5 border-t-2 border-dashed border-sky-400" />
          <span>Tuyến quy hoạch</span>
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-[#FAF9F5] border-t-2 border-t-[#F5B82E]" />
          <span>Nhà ga 3 tầng & Đoàn tàu 3D trên cao</span>
        </span>
      </div>
    </motion.div>
  );
}
