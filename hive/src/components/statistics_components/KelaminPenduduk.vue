<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import Chart from 'chart.js/auto'
import { useChart } from '@/composable/use_chart'
import donutChart from '../page_components/charts/donutChart.vue'
import barChart_vertical from '../page_components/charts/barChart_vertical.vue'
import Box_whiteBackground from '../page_components/box_whiteBackground.vue'

// DYNAMI DATA
const props = defineProps<{
  genderData: Record<string, number>
  wilayah: string
  tahun: string
}>()

const label = ['Laki-Laki', 'Perempuan']

const dataKelamin = computed<[number, number]>(() => [
  props.genderData['Laki-laki'] ?? 0,
  props.genderData['Perempuan'] ?? 0,
])

const totalPenduduk = computed(() => dataKelamin.value[0] + dataKelamin.value[1])

const persentasePria = computed(() => {
  if (totalPenduduk.value === 0) return 0
  return Math.round((dataKelamin.value[0] / totalPenduduk.value) * 100)
})

const persentaseWanita = computed(() => {
  if (totalPenduduk.value === 0) return 0
  return Math.round((dataKelamin.value[1] / totalPenduduk.value) * 100)
})

const rasioKelamin = computed(() => `${persentasePria.value}:${persentaseWanita.value}`)

</script>

<template>
  <Box_whiteBackground
:title="`Jenis Kelamin Penduduk (${wilayah} - ${tahun})`"
    subtitle="Persentase dan Jumlah Penduduk pria dan perempuan"
    :footer="`Rasio Penduduk Pria dan Perempuan: ${rasioKelamin}`"
  >


  

    <!-- STATISTIK KELAMIN -->
    <div
      id="statistik_kelamin"
      class="flex md:gap-8 lg:pr-8 lg:gap-8 flex-row items-center gap-4 py-4 h-full"
    >
      <!-- DONUT CHART -->
<donutChart
        :kelamin="label"
        :values="dataKelamin"
      </donutChart>




      <!-- <div
        id="donut_chart"
        class="relative md:w-36 md:h-36 lg:pl-6 lg:w-40 lg:h-40 w-24 h-24 shrink-0"
      >
        <canvas ref="chartCanvas"></canvas>
      </div> -->
      <!-- DONUT CHART -->

      <!-- DATA STATISTIK JENIS KELAMIN PRIA DAN WANITA -->
      <div id="inner_container" class="flex lg:gap-6 flex-row w-full gap-2">
        <!-- PERSENTASE LAKI LAKI DAN PEREMPUAN  -->
        <div id="persentase" class="flex flex-1 w-full">
          <div id="persentase_laki_perempuan" class="flex lg:gap-10 flex-col w-full gap-3">
            <!-- PERSENTASE LAKI-LAKI -->
            <div id="laki_laki" class="flex gap-2 items-center">
              <span class="lg:w-4 lg:h-4 w-3 h-3 rounded bg-[#4f46e5] shrink-0"></span>
              <span class="text-slate-800 text-sm">Pria : {{ persentasePria }} %</span>
            </div>
            <!-- PERSENTASE LAKI-LAKI -->

            <!-- PERSENTASE PEREMPUAN -->
            <div id="perempuan" class="flex gap-1 items-center">
              <span class="lg:w-4 lg:h-4 w-3 h-3 rounded bg-[#ff29df] shrink-0"></span>
              <span class="text-slate-800 text-sm">Wanita : {{ persentaseWanita }} %</span>
            </div>
            <!-- PERSENTASE PEREMPUAN -->
          </div>
        </div>

        <!--  JUMLAH LAKI LAKI DAN PEREMPUAN  -->
        <div id="jumlah" class="flex flex-1 w-full">
          <div id="jumlah_laki_perempuan" class="flex lg:gap-10 flex-col w-full gap-3">
            <!-- JUMLAH LAKI-LAKI -->
            <div id="laki_laki" class="flex gap-2">
              <span class="text-slate-800 text-sm"
                >{{ dataKelamin[0].toLocaleString('id-ID') }} jiwa</span
              >
            </div>
            <!-- JUMLAH LAKI-LAKI -->

            <!-- JUMLAH PEREMPUAN -->
            <div id="perempuan" class="flex gap-2">
              <span class="text-slate-800 text-sm"
                >{{ dataKelamin[1].toLocaleString('id-ID') }} jiwa</span
              >
            </div>
            <!-- JUMLAH PEREMPUAN -->
          </div>
        </div>
        <!--  JUMLAH LAKI LAKI DAN PEREMPUAN  -->

        <!-- BAR CHART LAKI-LAKI DAN PEREMPUAN -->
      </div>
      <!-- DATA STATISTIK JENIS KELAMIN PRIA DAN WANITA -->

      <div class="hidden md:block w-50">
      <barChart_vertical
      :labels="label"
      :values="dataKelamin"
      class="hidden md:block" >

      </barChart_vertical>

      </div>
      

      <!-- <div id="barchart" class="hidden md:block relative w-50 h-50 mt-4">
        <canvas ref="barCanvas"></canvas>
      </div> -->
    </div>

    <!-- FOOTER
    <div id="footer" class="flex w-full">
      <h1 id="rasio" class="text-black">Rasio Penduduk Pria dan Perempuan : {{ rasioKelamin }}</h1>
    </div> -->
    </Box_whiteBackground>
</template>
