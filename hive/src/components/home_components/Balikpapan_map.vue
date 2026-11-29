<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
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


      layer.bindTooltip(() => {
        const nilai = props.dataKecamatan[namaKecamatan] 
        if (!nilai) return namaKecamatan
        return `<strong>${namaKecamatan}</strong><br/>${nilai.label}: ${nilai.value.toLocaleString('id-ID')} Jiwa`
      })
      layer.on('click', () => emit('selectArea', namaKecamatan))
    },
  }).addTo(map)
  map.fitBounds(geoJsonLayer.getBounds())
})

// Perbarui warna otomatis jika filter/data berubah
watch(
  () => [props.dataKecamatan, props.selectedArea],
  () => {
    if (geoJsonLayer) {
      geoJsonLayer.setStyle(getFeatureStyle)
    }
  },
  { deep: true }
)
</script>

<template>
  <div ref="mapContainer" class="w-full h-full bg-sky-500 z-0"></div>
</template>

<style>
/* nimpa warna background bawaan Leaflet */
.leaflet-container {
  background-color: #56caff !important; /* Warna biru (sky-500) */
}
</style>