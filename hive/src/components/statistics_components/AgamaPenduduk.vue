<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import Chart from 'chart.js/auto'
import pieChart from '../page_components/charts/pieChart.vue'
import box_whiteBackground from '../page_components/box_whiteBackground.vue'

// DYNAMIC DATA
const props = defineProps<{
  agamaData: Record<string, number>
  wilayah: string
  tahun: string
}>()

const warnaAgama = ['#10b981', '#0ea5e9', '#f59e0b', '#8b5cf6', '#f43f5e', '#64748b']

const labelAgama = computed(() => Object.keys(props.agamaData))

const totalAgama = computed(() => {
  return Object.values(props.agamaData).reduce((total, jumlah) => total + jumlah, 0)
})

const dataAgamaPersen = computed(() => {
  if (totalAgama.value === 0) return []
  return Object.values(props.agamaData).map((jumlah) =>
    Number(((jumlah / totalAgama.value) * 100).toFixed(1))
  )
})

const kelompokTerbesar = computed(() => {
  if (dataAgamaPersen.value.length === 0) return '-'
  const maxVal = Math.max(...dataAgamaPersen.value)
  const maxIndex = dataAgamaPersen.value.indexOf(maxVal)
  return `${labelAgama.value[maxIndex]} (${maxVal}%)`
})


</script>

<template>
  <box_whiteBackground
  :title="`Agama Penduduk (${wilayah} - ${tahun})`"
  subtitle="Persentase Agama Penduduk Balikpapan"
  :footer="`Kelompok Agama dengan jumlah pengikut paling besar adalah: ${kelompokTerbesar}`"
  >


    <div id="agama_statistics" class="flex md:flex-row justify-center items-center">
      <!-- PIE CHART -->
      <pieChart
      :agama="labelAgama"
      :value="dataAgamaPersen"
      :warna="warnaAgama"
      >

      </pieChart>

      <!-- COLORED LEGENDS -->
      <div id="legends_wrapper" class="flex lg:gap-y-3 gap-y-2.5 md:gap-y-3  flex-col w-full justify-center text-sm">
        <div
          v-for="(label, index) in labelAgama"
          :key="index"
          id="legends"
          class="flex items-center justify-between w-full"
        >
          <div id="colored" class="flex gap-3 items-center">
            <span
              class="w-3.5 h-3.5 rounded shrink-0"
              :style="{ backgroundColor: warnaAgama[index] }"
            ></span>
            <span class="text-black w-15 lg:w-20 md:w-16">{{ label }}</span>

            <div>
              <span class="flex text-black">{{ dataAgamaPersen[index] }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>


  </box_whiteBackground>
</template>
