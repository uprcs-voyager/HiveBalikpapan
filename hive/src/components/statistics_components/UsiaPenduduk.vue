<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import Chart from 'chart.js/auto'
import box_whiteBackground from '../page_components/box_whiteBackground.vue'
import barChart_vertical from '../page_components/charts/barChart_vertical.vue'

// Static Data
// const Label = ['0-14 Tahun', '15-29 Tahun', '30-44 Tahun', '45-60 Tahun', '60+ Tahun']
// const DataUsia = [23, 55, 46, 13, 42]
// const KelompokTerbesar = '30-40 tahun'
// Static Data

const props = defineProps<{
  usiaData: Record<string, number>
  wilayah: string
  tahun: string
}>()

const labels = computed(() => Object.keys(props.usiaData))

// ngehitung total penduduk pada kategori usia untuk pembagi persen
const totalUsia = computed(() => {
  return Object.values(props.usiaData).reduce((total, jumlah) => total + jumlah, 0)
})

// ngubah yang awalnya jiwa jadi persentase(1 angka di belakang koma)
const dataUsiaPersen = computed(() => {
  if (totalUsia.value === 0) return []
  return Object.values(props.usiaData).map((jumlah) =>
    Number(((jumlah / totalUsia.value) * 100).toFixed(1))
  )
})

// Cari label dengan nilai tertinggi
const kelompokTerbesar = computed(() => {
  let labelMax = '-'
  let nilaiMax = -1

  for (const [label, jumlah] of Object.entries(props.usiaData)) {
    if (jumlah > nilaiMax) {
      nilaiMax = jumlah
      labelMax = label
    }
  }

  return nilaiMax > -1 ? `${labelMax} (${((nilaiMax / totalUsia.value) * 100).toFixed(1)}%)` : '-'
})

</script>

<template>
  <box_whiteBackground
  :title="`Usia Penduduk (${wilayah} - ${tahun})`"
  subtitle="Persentase Usia Penduduk Balikpapan"
  :footer="`kelompok usia terbesar: ${kelompokTerbesar}`">
  
  
 <barChart_vertical
      :labels="labels"
      :values="dataUsiaPersen"
      dataset-label="Persentase (%)"
 >

 </barChart_vertical>

  </box_whiteBackground>
</template>
