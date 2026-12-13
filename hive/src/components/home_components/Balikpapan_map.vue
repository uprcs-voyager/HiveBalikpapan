<script setup lang="ts">
import { onMounted, ref, watch, onUnmounted } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

import balikpapanGeoJson from '@/data/balikpapan.json'

export interface KecamatanMapInfo {
  color: string
  label: string
  value: number
}

const props = defineProps<{
  dataKecamatan: Record<string, KecamatanMapInfo>
  selectedArea: string
}>()

const emit = defineEmits<{
  (e: 'selectArea', kecamatan: string): void
}>()

const mapContainer = ref<HTMLElement | null>(null)
let map: L.Map | null = null
let geoJsonLayer: L.GeoJSON | null = null

let calloutLayerGroup: L.LayerGroup | null = null
const featureCenters: Record<string, L.LatLng> = {}
let mediaQuery: MediaQueryList | null = null

// Geser posisi kotak label [dLat (utara/selatan), dLng (timur/barat)] dari pusat tiap poligon
const LABEL_OFFSETS: Record<string, [number, number]> = {
  'Balikpapan Barat': [0.02, -0.14],
  'Balikpapan Utara': [0.09, 0.01],
  'Balikpapan Timur': [0.01, 0.13],
  'Balikpapan Selatan': [-0.06, 0.06],
  'Balikpapan Tengah': [-0.06, -0.09],
  'Balikpapan Kota': [-0.07, 0.0],
}

function renderCallouts() {
  if (!map || !calloutLayerGroup) return
  calloutLayerGroup.clearLayers()

  // Hanya tampilkan garis & kotak permanen di tablet dan desktop (>= 768px)
  if (!mediaQuery?.matches) return

  for (const [namaKecamatan, center] of Object.entries(featureCenters)) {
    const info = props.dataKecamatan[namaKecamatan]
    if (!info) continue

    const [dLat, dLng] = LABEL_OFFSETS[namaKecamatan] ?? [0, 0]
    const targetPos = L.latLng(center.lat + dLat, center.lng + dLng)
    const isSelected = props.selectedArea === namaKecamatan

    // 1. Garis penunjuk dari pusat poligon ke kotak label
    L.polyline([center, targetPos], {
      color: isSelected ? '#1d4ed8' : '#1e3a8a',
      weight: isSelected ? 2 : 1.5,
      interactive: false,
    }).addTo(calloutLayerGroup)

    // 2. Titik jangkar kecil di dalam poligon
    L.circleMarker(center, {
      radius: 3,
      fillColor: '#1e3a8a',
      color: '#ffffff',
      weight: 1,
      fillOpacity: 1,
      interactive: false,
    }).addTo(calloutLayerGroup)

    // 3. Ringkas teks agar kotak tetap proporsional di tablet & desktop
    const nilaiSingkat = info.label === 'Total Penduduk'
      ? `${info.value.toLocaleString('id-ID')} Jiwa`
      : `${info.label.replace('Dominan: ', '')} (${info.value.toLocaleString('id-ID')})`

    const boxIcon = L.divIcon({
      className: 'map-callout-wrapper',
      html: `
        <div class="map-callout-box ${isSelected ? 'is-selected' : ''}">
          <div class="font-bold leading-tight">${namaKecamatan}</div>
          <div class="leading-tight">${nilaiSingkat}</div>
        </div>
      `,
      iconSize: [0, 0],
    })

    const marker = L.marker(targetPos, { icon: boxIcon }).addTo(calloutLayerGroup)
    marker.on('click', () => emit('selectArea', namaKecamatan))
  }
}


// Fungsi penentu warna overlay sesuai legenda
const getColor = (nilai: number): string => {
  if (nilai > 500) return '#14b8a6' // Toska
  if (nilai > 300) return '#22c55e' // Hijau
  if (nilai > 100) return '#eab308' // Kuning
  if (nilai >= 50) return '#f97316' // Oranye
  return '#ef4444'                  // Merah
}

// Fungsi styling tiap poligon kecamatan
function getFeatureStyle (feature: any): L.PathOptions {
  const namaKecamatan = feature.properties.NAME_3 // Sesuaikan dengan key geojson (udh sesuai)
  const nilai = props.dataKecamatan[namaKecamatan] 
  const isSelected = props.selectedArea === namaKecamatan

  return {
    fillColor: nilai ? nilai.color : '#94a3b8',
    weight: isSelected ? 3 : 1.5,
    color: isSelected ? '#1d4ed8' : '#ffffff',
    fillOpacity: 0.85,
  }
}

onMounted(() => {
  if (!mapContainer.value) return

  // Inisialisasi peta berpusat di Balikpapan 
  map = L.map(mapContainer.value, {
    zoomControl: true, 
  })

  // Render layer GeoJSON
  geoJsonLayer = L.geoJSON(balikpapanGeoJson as any, {
    style: getFeatureStyle,
    onEachFeature: (feature, layer) => {
      const namaKecamatan = feature.properties.NAME_3

      if ('getBounds' in layer && typeof (layer as L.Polygon).getBounds === 'function') {
        featureCenters[namaKecamatan] = (layer as L.Polygon).getBounds().getCenter()
      }

      layer.bindTooltip(() => {
        const nilai = props.dataKecamatan[namaKecamatan] 
        if (!nilai) return namaKecamatan
        return `<strong>${namaKecamatan}</strong><br/>${nilai.label}: ${nilai.value.toLocaleString('id-ID')} Jiwa`
      })
      layer.on('click', () => emit('selectArea', namaKecamatan))
    },
  }).addTo(map)
  map.fitBounds(geoJsonLayer.getBounds(), { padding: [36, 36] })

  calloutLayerGroup = L.layerGroup().addTo(map)
  mediaQuery = window.matchMedia('(min-width: 768px)')
  mediaQuery.addEventListener('change', renderCallouts)
  renderCallouts()
})

// Perbarui warna otomatis jika filter/data berubah
watch(
  () => [props.dataKecamatan, props.selectedArea],
  () => {
    if (geoJsonLayer) {
      geoJsonLayer.setStyle(getFeatureStyle)
    }
    renderCallouts()
  },
  { deep: true }
)

onUnmounted(() => {
  mediaQuery?.removeEventListener('change', renderCallouts)
  map?.remove()
})

</script>

<template>
  <div ref="mapContainer" class="w-full h-full bg-sky-500 z-0"></div>
</template>

<style>
/* nimpa warna background bawaan Leaflet */
.leaflet-container {
  background-color: #56caff !important; /* Warna biru (sky-500) */
}

.map-callout-wrapper {
  background: transparent;
  border: none;
}

.map-callout-box {
  transform: translate(-50%, -50%);
  width: max-content;
  max-width: 150px;
  background-color: rgba(255, 255, 255, 0.95);
  color: #1e293b;
  border: 1px solid #94a3b8;
  border-radius: 6px;
  padding: 4px 8px;
  font-size: 10px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  cursor: pointer;
}

.map-callout-box.is-selected {
  border: 2px solid #1d4ed8;
  background-color: #eff6ff;
}

@media (min-width: 1024px) {
  .map-callout-box {
    max-width: 185px;
    font-size: 11px;
    padding: 5px 10px;
  }
}
</style>