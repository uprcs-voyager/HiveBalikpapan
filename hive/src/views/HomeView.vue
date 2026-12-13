<script setup lang="ts">
import { ref, computed } from 'vue'
import dropdownButton from '@/components/page_components/buttons/dropdownButton.vue'
import blueButton from '@/components/page_components/buttons/blueButton.vue'
import BalikpapanMap from '@/components/home_components/Balikpapan_map.vue'
import rawData from '@/data/demografiBalikpapan.json'

interface KecamatanMapInfo {
  color: string
  label: string
  value: number
}


// State untuk buka/tutup sidebar di desktop
const isLeftOpen = ref(true)
const isRightOpen = ref(true)

const selectedCategory = ref('Jumlah penduduk')
const selectedYear = ref('2026')
const selectedArea = ref('Seluruh Balikpapan')

const categories = ['Jumlah penduduk', 'usia penduduk', 'pendidikan penduduk', 'gender penduduk', 'agama penduduk']
const years = ['2026', '2025']
const areas = [
  'Seluruh Balikpapan',
  'Balikpapan Utara',
  'Balikpapan Selatan',
  'Balikpapan Tengah',
  'Balikpapan Barat',
  'Balikpapan Kota',
  'Balikpapan Timur',
]

// WARNA UNTUK TIAP KATEGORI 
const WARNA_SUBKATEGORI: Record<string, Record<string, string>> = {
  'usia penduduk': {
    '0-14 Tahun': '#3b82f6',
    '15-24 Tahun': '#14b8a6',
    '25-44 Tahun': '#22c55e',
    '45-64 Tahun': '#eab308',
    '65+ Tahun': '#f97316',
  },
  'pendidikan penduduk': {
    'Tidak/Belum Sekolah': '#ef4444',
    'SD/Sederajat': '#f97316',
    'SMP/Sederajat': '#eab308',
    'SMA/Sederajat': '#22c55e',
    'Diploma (D1-D3)': '#14b8a6',
    'Sarjana/Pascasarjana (S1-S3)': '#6366f1',
  },
  'gender penduduk': {
    'Laki-laki': '#2563eb',
    'Perempuan': '#ec4899',
  },
  'agama penduduk': {
    Islam: '#22c55e',
    Kristen: '#3b82f6',
    Katolik: '#a855f7',
    Buddha: '#eab308',
    Hindu: '#f97316',
    Konghucu: '#ef4444',
  },
}

// PENENTU WARNA KHUSUS BUAT JUMLAH PENDUDUK 
function getWarnaJumlahPenduduk(total: number): string {
  if (total > 200000) return '#14b8a6' // Toska
  if (total > 150000) return '#22c55e' // Hijau
  if (total > 110000) return '#eab308' // Kuning
  if (total >= 90000) return '#f97316' // Oranye
  return '#ef4444'                     // Merah (< 90.000)
}


// CARI SUB KATEGORI DENGAN NILAI TERTINGGI DI SATU KECAMATAN 
function getKategoriTerbanyak(objekData: Record<string, number>) {
  let labelTerbanyak = ''
  let nilaiTertinggi = -1

  for (const [label, jumlah] of Object.entries(objekData)) {
    if (jumlah > nilaiTertinggi) {
      nilaiTertinggi = jumlah
      labelTerbanyak = label
    }
  }
  

  return { label: labelTerbanyak, value: nilaiTertinggi }
} 


// KOTAK WARNA WARNI YANG DIBAWAH SUPAYA DINAMINS
const currentLegend = computed(() => {
  if (selectedCategory.value === 'Jumlah penduduk') {
    return [
      { label: '< 90.000 Jiwa', color: '#ef4444' },
      { label: '90.000 - 110.000 Jiwa', color: '#f97316' },
      { label: '110.001 - 150.000 Jiwa', color: '#eab308' },
      { label: '150.001 - 200.000 Jiwa', color: '#22c55e' },
      { label: '> 200.000 Jiwa', color: '#14b8a6' },
    ]
  }

  const mapWarna = WARNA_SUBKATEGORI[selectedCategory.value] || {}
  return Object.entries(mapWarna).map(([label, color]) => ({
    label,
    color,
  }))
})

// DATA WARNA SAMA TOOLTIP YANG DIKIRIM KE Balikpapan_map.vue
const mapOverlayData = computed<Record<string, KecamatanMapInfo>>(() => {
  const dataTahun = (rawData.demografi as any)[selectedYear.value]
  const hasil: Record<string, KecamatanMapInfo> = {}

  for (const namaArea of areas) {

    if(namaArea == 'Seluruh Balikpapan') continue
    const dataWilayah = dataTahun[namaArea]
    if (!dataWilayah) continue

    if (selectedCategory.value === 'Jumlah penduduk') {
      const total = dataWilayah.ringkasan.totalPenduduk
      hasil[namaArea] = {
        color: getWarnaJumlahPenduduk(total),
        label: 'Total Penduduk',
        value: total,
      }
    } else {
      // Ambil properti JSON yang sesuai ('usia', 'pendidikan', 'gender', atau 'agama')
      const keyJson = selectedCategory.value.split(' ')[0]
      if (!keyJson) continue

      const dominan = getKategoriTerbanyak(dataWilayah[keyJson])
      const warna = WARNA_SUBKATEGORI[selectedCategory.value]?.[dominan.label] || '#94a3b8'

      hasil[namaArea] = {
        color: warna,
        label: `Dominan: ${dominan.label}`,
        value: dominan.value,
      }
    }
  }

  return hasil
})

// DATA RINGKARASAN BUAT PAANEL SIDEBAR KANAN 
const currentRingkasan = computed(() => {
  const dataTahun = (rawData.demografi as any)[selectedYear.value]
  return dataTahun[selectedArea.value]?.ringkasan
})

</script>

<template>
  <!-- mobile: 1 kolom  tablet: 2 kolom  desktop: block -->
  <div class="relative w-full  bg-sky-300 grid grid-cols-1 md:grid-cols-2 lg:block lg:h-165 gap-4 p-4 md:p-6 lg:p-0 ">
    
    <!--  AREA PETA urutan pertama di Mobile, urutan kedua di Tablet inii di atur di order -->
    <section class="relative order-2 md:order-1 md:col-span-full w-full h-80 md:h-96 lg:h-full rounded-2xl lg:rounded-none overflow-hidden bg-white lg:bg-sky-300">
     <BalikpapanMap
    :data-kecamatan="mapOverlayData"
    :selected-area="selectedArea"
    @select-area="(nama) => (selectedArea = nama)"
  />
  
  <div class="md:hidden absolute bottom-2 inset-x-2  bg-blue-950/90 text-white text-xs px-3 py-2 rounded-xl shadow-md pointer-events-none">
        <template v-if="mapOverlayData[selectedArea]">
          <p class="font-semibold">{{ selectedArea }}</p>
          <p class="text-sky-200">
            {{ mapOverlayData[selectedArea]?.label }}:
            {{ mapOverlayData[selectedArea]?.value.toLocaleString('id-ID') }} Jiwa
          </p>
        </template>
        <p v-else class="text-center text-sky-100">
          Ketuk wilayah kecamatan pada peta untuk melihat detail data
        </p>
      </div>

    </section>

    <!-- SIDEBAR KIRI / FILTER urutan kesatu di Mobile, urutan kedua di tablet -->
    <aside
      class="order-1 md:order-2 lg:absolute lg:left-0 lg:top-6 lg:z-40 lg:w-72 transition-transform duration-300 "
      :class="isLeftOpen ? 'lg:translate-x-0' : 'lg:-translate-x-full'"
    >
      <div class="relative bg-blue-900 text-white p-5 rounded-2xl lg:rounded-l-none flex flex-col gap-4 shadow-lg">
        <!-- Tombol geser sidebar cuman keliatan do desktop -->
        <button
          type="button"
          @click="isLeftOpen = !isLeftOpen"
          class="hidden lg:flex items-center justify-center absolute -right-6 top-1/2 -translate-y-1/2 w-6 h-12 bg-white text-blue-900 font-bold rounded-r-md shadow cursor-pointer"
        >
          {{ isLeftOpen ? '<' : '>' }}
        </button>

        <h2 class="text-center font-semibold border-b border-sky-400 pb-2">Jenis Data Demografi</h2>
        
        <!-- Mobile pake dropdown tapi kalo tablet sama desktop pake deretan tombol -->
        <div class="md:hidden">
          <dropdownButton :items="categories" v-model="selectedCategory" />
        </div>
        <div class="hidden md:flex flex-col gap-2">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            @click="selectedCategory = cat"
            class="w-full py-1.5 px-3 rounded-md text-sm md:text-lg font-medium transition-colors cursor-pointer"
            :class="selectedCategory === cat ? 'bg-sky-500 text-white' : 'bg-white text-blue-900 hover:bg-sky-100'"
          >
            {{ cat }}
          </button>
        </div>

        <h2 class="text-center font-semibold border-b border-sky-400 pb-2">Tahun Data Demografi</h2>
        <dropdownButton :items="years" v-model="selectedYear" />

        <h2 class="text-center font-semibold border-b border-sky-400 pb-2">Area Data Demografi</h2>
        <dropdownButton :items="areas" v-model="selectedArea" />
      </div>
    </aside>



    <!-- sidebar kanan urutan ke 3 -->
    <aside
      class="order-3 pb-30 md:pb-0 lg:absolute lg:right-0 lg:top-6 lg:z-20 lg:w-80 transition-transform duration-300"
      :class="isRightOpen ? 'lg:translate-x-0' : 'lg:translate-x-full'"
    >
      <div class="relative bg-blue-900 text-white p-5 rounded-2xl lg:rounded-r-none flex flex-col gap-3 shadow-lg">
        <!-- tombol geser sidebar yang cuman tampil pas di desktop -->
        <button
          type="button"
          @click="isRightOpen = !isRightOpen"
          class="hidden lg:flex items-center justify-center absolute -left-6 top-1/2 -translate-y-1/2 w-6 h-12 bg-white text-blue-900 font-bold rounded-l-md shadow cursor-pointer"
        >
          {{ isRightOpen ? '>' : '<' }}
        </button>

        <h2 class="text-center text-lg font-semibold border-b border-sky-400 pb-2">
          {{ selectedArea }}
        </h2>

       <div v-if="currentRingkasan" class="flex flex-col gap-3">
  <div class="bg-blue-500 rounded-lg p-3">
    <p class="text-xs text-sky-100">Luas Area (KM^2)</p>
    <p class="text-lg font-bold text-center">{{ currentRingkasan.luasAreaKm2 }} km²</p>
  </div>

  <div class="bg-blue-500 rounded-lg p-3">
    <p class="text-xs text-sky-100">Jumlah Total Penduduk</p>
    <p class="text-lg font-bold text-center">{{ currentRingkasan.totalPenduduk.toLocaleString('id-ID') }} Jiwa</p>
  </div>

  <div class="bg-blue-500 rounded-lg p-3">
    <p class="text-xs text-sky-100">Kepadatan Penduduk (jiwa/km²)</p>
    <p class="text-lg font-bold text-center">{{ currentRingkasan.kepadatanPenduduk.toLocaleString('id-ID') }} jiwa/km²</p>
  </div>

  <div v-if="currentRingkasan.kecamatanTertinggi" class="bg-blue-500 rounded-lg p-3">
    <p class="text-xs text-sky-100">Kecamatan dengan penduduk tertinggi</p>
    <p class="text-base font-bold text-center">{{ currentRingkasan.kecamatanTertinggi }}</p>
  </div>

  <div v-if="currentRingkasan.kecamatanTerendah" class="bg-blue-500 rounded-lg p-3">
    <p class="text-xs text-sky-100">Kecamatan dengan penduduk terendah</p>
    <p class="text-base font-bold text-center">{{ currentRingkasan.kecamatanTerendah }}</p>
  </div>
</div>

        <RouterLink to="/statistics" class="mt-2 block">
          <blueButton title="Lihat Statistik Lengkap" class="w-full" />
        </RouterLink>
      </div>
    </aside>

    <!-- legenda warna warni yang dibawaj -->
<section class="order-4 md:static md:order-1 absolute inset-x-0 bottom-0 md:col-span-full lg:absolute lg:bottom-0 lg:inset-x-0 lg:z-10 bg-blue-950 text-white py-3 px-6 rounded-t-2xl md:rounded-none flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs md:text-sm">
  <div
    v-for="item in currentLegend"
    :key="item.label"
    class="flex items-center gap-2"
  >
    <span
      class="w-4 h-4 inline-block rounded-xs shrink-0"
      :style="{ backgroundColor: item.color }"
    ></span>
    <span>{{ item.label }}</span>
  </div>
</section>

  </div>
</template>