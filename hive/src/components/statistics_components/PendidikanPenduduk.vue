<script setup lang="ts">
import { computed } from 'vue'
import box_whiteBackground from '../page_components/box_whiteBackground.vue'
import barChart_horizontal from '../page_components/charts/barChart_horizontal.vue'

type horizontalBarItem = {
  label: string
  value: number
  unit?: string
}

// DYNAMINC DATA
const props = defineProps<{
  pendidikanData: Record<string, number>
  wilayah: string
  tahun: string
}>()

const totalPendidikan = computed(() => {
  return Object.values(props.pendidikanData).reduce((total, jumlah) => total + jumlah, 0)
})

const pendidikanItems = computed<horizontalBarItem[]>(() => {
  if (totalPendidikan.value === 0) return []

  return Object.entries(props.pendidikanData).map(([label, jumlah]) => ({
    label,
    value: Number(((jumlah / totalPendidikan.value) * 100).toFixed(1)),
  }))
})

const kelompokTerbesar = computed(() => {
  const terbanyak = [...pendidikanItems.value].sort((a, b) => b.value - a.value)[0]
  return terbanyak ? `${terbanyak.label} (${terbanyak.value}%)` : '-'
})
</script>

<template>
  <box_whiteBackground
:title="`Jenis Kelamin Penduduk (${wilayah} - ${tahun})`"
    subtitle="Persentase dan Jumlah Penduduk pria dan perempuan"
    :footer="`Rasio Penduduk Pria dan Perempuan: ${kelompokTerbesar}`"
  >

<barChart_horizontal
:items="pendidikanItems"
      unit="%"
>

</barChart_horizontal>



  </box_whiteBackground>











  <!-- <div
    id="main_container"
    class="flex flex-col p-4 b border-blue-400 rounded-lg border-2 gap-4 w-full bg-white"
  > -->
    <!-- HEADER -->
    <!-- <div id="header" class="text-start">
      <h1 class="md:pb-2 text-black pb-4">
        Pendidikan Penduduk Balikpapan (Kecamatan Balikpapan Timur)
      </h1>
      <p class="text-gray-600">Persentase Jenjang Pendidikan Penduduk Balikpapan</p>
    </div> -->
    <!-- HEADER -->

    <!-- PROGRESS BAR PENDIDIKAN  -->
    <!-- <div class="flex flex-col gap-3">
      <div
        v-for="(item, index) in pendidikanData"
        :key="index"
        class="flex lg:gap-8 items-center justify-between gap-2 text-sm font-medium"
      > -->
        <!-- JENJANG PENDIDIKAN-->
        <!-- <span class="w-30 sm:w-44 text-slate-800 text-xs sm:text-sm shrink-0">
          {{ item.label }}
        </span> -->

        <!-- PROGRESS BAR-->
        <!-- <div class="flex-1 lg:h-3 bg-slate-200 h-2 rounded-full overflow-hidden relative">
          <div
            class="bg-[#0c387d] h-full rounded-full transition-all duration-500 ease-out"
            :style="{ width: `${item.persentase}%` }"
          ></div>
        </div> -->

        <!-- PERSENTASE -->
        <!-- <span class="w-15 text-right font-bold text-slate-900 text-xs sm:text-sm shrink-0">
          {{ item.persentase }}%
        </span>
      </div>
    </div> -->

    <!-- FOOTER -->
    <!-- <div class="text-md text-black">
      <span class="">Kelompok Jenjang Pendidikan Terbesar = {{ kelompokTerbesar }}</span>
    </div> -->
    <!-- FOOTER -->
  <!-- </div> -->
</template>