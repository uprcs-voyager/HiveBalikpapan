<script setup lang="ts">
import {ref, computed} from 'vue'
import box_whiteBackground from '../page_components/box_whiteBackground.vue';
import barChart_horizontal from '../page_components/charts/barChart_horizontal.vue';
import rawData from '@/data/demografiBalikpapan.json'

type horizontalBarItem = {
  label: string
  value: number
  displayText ? : string
  unit ? : string
}

// Terima props dari parent (halaman yang pake component ini)
const props = defineProps<{
  items: horizontalBarItem[]
  tahun?: string
}>()

// Hitung kelompok terbesar secara dinamis dari props
const kelompokTerbesar = computed(() => {
  if (!props.items?.length) return '-'
  const terbanyak = [...props.items].sort((a, b) => b.value - a.value)[0]
  return terbanyak ? terbanyak.label : '-'
})


</script>


<template>
    <box_whiteBackground 
    title="Jumlah Penduduk Balikpapan di Tiap Kecamatan"
    subtitle="Jumlah Penduduk Balikpapan di Tiap Kecamatan"
    :footer="`Kecamatan Dengan Penduduk Terbanyak: ${kelompokTerbesar}`">

    <barChart_horizontal
    :items="items"
    unit=""
    >

    </barChart_horizontal>

    </box_whiteBackground>
</template>