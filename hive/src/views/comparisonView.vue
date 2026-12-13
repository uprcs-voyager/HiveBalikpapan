<script setup lang="ts">
import {ref, computed} from 'vue'
import dropdownButton from '@/components/page_components/buttons/dropdownButton.vue';
import UsiaPenduduk from '@/components/statistics_components/UsiaPenduduk.vue'
import KelaminPenduduk from '@/components/statistics_components/KelaminPenduduk.vue'
import PendidikanPenduduk from '@/components/statistics_components/PendidikanPenduduk.vue'
import AgamaPenduduk from '@/components/statistics_components/AgamaPenduduk.vue'
import pendudukKecamatan from '@/components/statistics_components/pendudukKecamatan.vue'
import JenisWilayahSelector from '@/components/comparison_components/jenisWilayahSelector.vue';
import BaseTable, { type TableColumn } from '@/components/page_components/baseTable.vue'
import Box_whiteBackground from '@/components/page_components/box_whiteBackground.vue';
import rawData from '@/data/demografiBalikpapan.json'



export type JenisDemografiKey = 'jumlah' | 'usia' | 'pendidikan' | 'kelamin' | 'agama'

const Tahun = ['2026', '2025']
const kecamatanList = [
  'Balikpapan Utara',
  'Balikpapan Selatan',
  'Balikpapan Tengah',
  'Balikpapan Barat',
  'Balikpapan Kota',
  'Balikpapan Timur',
]

const selectedJenis = ref< 'jumlah' | 'usia' | 'kelamin' | 'pendidikan' | 'agama'>('usia')
const selectedWilayah = ref('Balikpapan Timur')
const tahunDataA = ref('2025')
const tahunDataB = ref('2026')

// DATA UNTUK TAHUN A DAN B 
const dataWilayahA = computed(() => {
  const dataTahun = (rawData.demografi as any)[tahunDataA.value]
  return dataTahun[selectedWilayah.value]
})

const dataWilayahB = computed(() => {
  const dataTahun = (rawData.demografi as any)[tahunDataB.value]
  return dataTahun[selectedWilayah.value]
})

// Data khusus grafik penduduk per kecamatan (saat jenis === 'jumlah')
const kecamatanItemsA = computed(() => {
  const dataTahun = (rawData.demografi as any)[tahunDataA.value]
  return kecamatanList.map((nama) => ({
    label: nama,
    value: dataTahun[nama].ringkasan.totalPenduduk,
  }))
})

const kecamatanItemsB = computed(() => {
  const dataTahun = (rawData.demografi as any)[tahunDataB.value]
  return kecamatanList.map((nama) => ({
    label: nama,
    value: dataTahun[nama].ringkasan.totalPenduduk,
  }))
})

// Label dinamis untuk judul tabel dan kolom pertama
const labelKategoriMap: Record<JenisDemografiKey, string> = {
  usia: 'Kelompok Usia',
  jumlah: 'Kecamatan',
  kelamin: 'Jenis Kelamin',
  pendidikan: 'Jenjang Pendidikan',
  agama: 'Agama',
}

const judulTabel = computed(() => {
  if (selectedJenis.value === 'jumlah') {
    return 'Rincian Selisih Jumlah Penduduk Balikpapan (Seluruh Kecamatan)'
  }
  return `Rincian Selisih ${labelKategoriMap[selectedJenis.value]} (${selectedWilayah.value})`
})

// Kolom tabel dinamis mengikuti jenis data dan tahun yang dipilih
const column = computed<TableColumn[]>(() => [
  { key: 'kategori', label: labelKategoriMap[selectedJenis.value], align: 'left' },
  { key: 'dataA', label: `Kelompok Data A (${tahunDataA.value})`, align: 'center' },
  { key: 'dataB', label: `Kelompok Data B (${tahunDataB.value})`, align: 'center' },
  { key: 'selisih', label: 'Selisih', align: 'center' },
])

// Baris tabel selisih dinamis
const rows = computed(() => {
  // Jika jenisnya 'jumlah', bandingkan total penduduk tiap kecamatan (satuan Jiwa)
  if (selectedJenis.value === 'jumlah') {
    const dataTahunA = (rawData.demografi as any)[tahunDataA.value]
    const dataTahunB = (rawData.demografi as any)[tahunDataB.value]

    return kecamatanList.map((nama) => {
      const nilaiA = dataTahunA[nama].ringkasan.totalPenduduk
      const nilaiB = dataTahunB[nama].ringkasan.totalPenduduk
      const diff = nilaiB - nilaiA
      const selisihText =
        diff > 0 ? `+${diff.toLocaleString('id-ID')} Jiwa` : `${diff.toLocaleString('id-ID')} Jiwa`

      return {
        kategori: nama,
        dataA: `${nilaiA.toLocaleString('id-ID')} Jiwa`,
        dataB: `${nilaiB.toLocaleString('id-ID')} Jiwa`,
        selisih: selisihText,
      }
    })
  }


// untuk kategori selain jumlah hitung persentase (%) masing-masing tahun dan selisihnya
  const keyJson = selectedJenis.value === 'kelamin' ? 'gender' : selectedJenis.value
  const objekA: Record<string, number> = dataWilayahA.value[keyJson] || {}
  const objekB: Record<string, number> = dataWilayahB.value[keyJson] || {}

  const totalA = Object.values(objekA).reduce((sum, val) => sum + val, 0)
  const totalB = Object.values(objekB).reduce((sum, val) => sum + val, 0)

  return Object.keys(objekA).map((kategori) => {
    const jumlahA = objekA[kategori] ?? 0
    const jumlahB = objekB[kategori] ?? 0

    const persenA = totalA > 0 ? Number(((jumlahA / totalA) * 100).toFixed(1)) : 0
    const persenB = totalB > 0 ? Number(((jumlahB / totalB) * 100).toFixed(1)) : 0
    const diff = Number((persenB - persenA).toFixed(1))

    return {
      kategori,
      dataA: `${persenA}%`,
      dataB: `${persenB}%`,
      selisih: diff > 0 ? `+${diff}%` : `${diff}%`,
    }
  })
})



</script>

<template>
  <div class="flex justify-center items-start w-full bg-sky-100 min-h-screen py-6">
    <main 
    id="container"
    class="container mx-auto grid md:grid-cols-2  lg:px-8 md:px-1 grid-cols-1 px-5 py-3 justify-center items-center gap-4"
    >

       <!-- comparison HEADER -->
      <section id="comparison_header" class="col-span-full">
        <h1 class="hidden md:block md:text-start text-2xl text-blue-600 text-center font-bold">
          Perbandingan Data Statistik Demografi Penduduk Kota Balikpapan
        </h1>
        <h1 class="md:hidden text-2xl text-blue-600 text-center font-bold">Comparison</h1>
        <p class="md:hidden text-md text-black text-center">
                    Perbandingan Data Statistik Demografi Penduduk Kota Balikpapan
        </p>
      </section>
      <!-- comparison HEADER -->

       <!-- JENIS & WILAYAH SELECTOR -->
      <section id="JenisWilayahSelector" class="col-span-full bg-white">
        <JenisWilayahSelector
        :jenis="selectedJenis"
          :wilayah="selectedWilayah"
          @update:jenis="(val) => (selectedJenis = val)"
          @update:wilayah="(val) => (selectedWilayah = val)"
        ></JenisWilayahSelector>
      </section>
      <!-- JENIS & WILAYAH SELECTOR -->


   <!-- KELOMPOK DATA A & B  -->
      <section
        id="comparison_cards"
        class="flex md:flex md:col-span-full md:flex-row flex-col gap-4 w-full h-full"
      >
        <!-- KELOMPOK DATA A  -->
        <!-- tambahin flex-1 buat nambah Jenis kelamin -->
        <div id="usiaPenduduk" class="flex flex-col justify-center md:items-center w-full flex-1 gap-2 pt-9 md:pt-2 h-full">
            <h1 class="md:hidden text-start text-black font-bold lg:text-md">Kelompok Data A</h1>
            <p class="text-sm text-start lg:text-lg text-black">Tahun Data Demografi</p>
            <div class="md:hidden">
                <dropdownButton :items="Tahun" v-model="tahunDataA"></dropdownButton>
            </div>
           
            <div class="hidden md:block flex flex-col md:w-80 justify-center items-center">
                 <h1 class="md:hidden  text-black font-bold">Tahun Data Demografi</h1>
                <dropdownButton :items="Tahun" v-model="tahunDataA"></dropdownButton>
            </div>
          
          <p class="hidden md:block text-black text-md font-bold text-center pt-4">Kelompok Data A</p>
          <div class="mt-2 flex-1 w-full">
            <UsiaPenduduk
              v-if="selectedJenis === 'usia'"
              :usia-data="dataWilayahA.usia"
              :wilayah="selectedWilayah"
              :tahun="tahunDataA"
            />
            <pendudukKecamatan
              v-else-if="selectedJenis === 'jumlah'"
              :items="kecamatanItemsA"
              :tahun="tahunDataA"
            />
            <KelaminPenduduk
              v-else-if="selectedJenis === 'kelamin'"
              :gender-data="dataWilayahA.gender"
              :wilayah="selectedWilayah"
              :tahun="tahunDataA"
            />
            <PendidikanPenduduk
              v-else-if="selectedJenis === 'pendidikan'"
              :pendidikan-data="dataWilayahA.pendidikan"
              :wilayah="selectedWilayah"
              :tahun="tahunDataA"
            />
            <AgamaPenduduk
              v-else-if="selectedJenis === 'agama'"
              :agama-data="dataWilayahA.agama"
              :wilayah="selectedWilayah"
              :tahun="tahunDataA"
            />
          </div>
        </div>
        <!-- KELOMPOK DATA A -->

<!-- Garis Pemisah Tengah (Desktop Only) -->
        <div class="hidden md:block w-px bg-blue-300 self-stretch"></div>

        <!-- KELOMPOK DATA B -->
        <div id="usiaPenduduk" class="flex flex-col  justify-center md:items-center w-full flex-1 gap-2 pt-9 md:pt-2 h-full">
            <h1 class="md:hidden text-start text-black font-bold lg:text-md">Kelompok Data B</h1>
            <p class="text-sm text-start lg:text-lg text-black">Tahun Data Demografi</p>
            <div class="md:hidden">
                <dropdownButton :items="Tahun" v-model="tahunDataB"></dropdownButton>
            </div>
           
            <div class="hidden md:block flex flex-col md:w-80 justify-center items-center">
                 <h1 class="md:hidden  text-black font-bold">Tahun Data Demografi</h1>
                <dropdownButton :items="Tahun" v-model="tahunDataB" ></dropdownButton>
            </div>
          
          <p class="hidden md:block text-black text-md font-bold text-center pt-4">Kelompok Data B</p>
       <div class="mt-2 flex-1 w-full">
            <UsiaPenduduk
              v-if="selectedJenis === 'usia'"
              :usia-data="dataWilayahB.usia"
              :wilayah="selectedWilayah"
              :tahun="tahunDataB"
            />
            <pendudukKecamatan
              v-else-if="selectedJenis === 'jumlah'"
              :items="kecamatanItemsB"
              :tahun="tahunDataB"
            />
            <KelaminPenduduk
              v-else-if="selectedJenis === 'kelamin'"
              :gender-data="dataWilayahB.gender"
              :wilayah="selectedWilayah"
              :tahun="tahunDataB"
            />
            <PendidikanPenduduk
              v-else-if="selectedJenis === 'pendidikan'"
              :pendidikan-data="dataWilayahB.pendidikan"
              :wilayah="selectedWilayah"
              :tahun="tahunDataB"
            />
            <AgamaPenduduk
              v-else-if="selectedJenis === 'agama'"
              :agama-data="dataWilayahB.agama"
              :wilayah="selectedWilayah"
              :tahun="tahunDataB"
            />
          </div>
        </div>
        <!-- KELOMPOK DATA B -->
      </section>
      <!-- KELOMPOK DATA A & B   -->

       <section id="penduduk_balikpapan_tiap_kecamatan"
      class="flex md:flex-row flex-col col-span-full w-full"
      >
      <Box_whiteBackground
      :title="judulTabel"
      subtitle="Selisih Antara Data Kelompok A Terhadap Data Kelompok B"
      >

      <BaseTable
      :column="column"
      :rows="rows"
      divider-color="black"
      >

      </BaseTable>

      </Box_whiteBackground>
      </section>

    </main>


</div>
    
</template>