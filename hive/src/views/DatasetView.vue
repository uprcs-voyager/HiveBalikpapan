<script setup lang="ts">
import {ref} from 'vue'
import box_whiteBackground from '@/components/page_components/box_whiteBackground.vue';
import BaseTable, { type TableColumn } from '@/components/page_components/baseTable.vue'
import dropdownButton from '@/components/page_components/buttons/dropdownButton.vue';
import blueButton from '@/components/page_components/buttons/blueButton.vue';



const tahunList = ['2026', '2025']
const selectedTahun = ref('2026')

const columns: TableColumn[] = [
  { key: 'nomor', label: 'Nomor', align: 'center' },
  { key: 'namaFile', label: 'Nama File', align: 'left', sortable: true },
  { key: 'jenisData', label: 'Jenis Data Demografi', align: 'left', sortable: true },
  { key: 'ukuran', label: 'Ukuran File', align: 'center', sortable: true },
  { key: 'tipe', label: 'Jenis File', align: 'center' },
  { key: 'aksi', label: 'Aksi', align: 'center', sortable: true },
]


// ini buat ngatur modal 
const activeModal = ref<'confirm-all' | 'thanks' | null>(null)
const selectedFileName = ref('')

const dummyDatasets = [
  {
    nomor: '#1',
    namaFile: 'jumlah_penduduk_bpp_2026',
    jenisData: 'Jumlah Penduduk',
    ukuran: '4Mb',
    tipe: 'PDF',
  },
  {
    nomor: '#2',
    namaFile: 'usia_penduduk_bpp_2026',
    jenisData: 'Usia',
    ukuran: '2Mb',
    tipe: 'PDF',
  },
]

// ini buat tombol yanf ada di tabel
function handleDownloadSingle(namaFile: string) {
  selectedFileName.value = namaFile
  activeModal.value = 'thanks'
}

// ini buat tombol download semua 
function confirmDownloadAll() {
  activeModal.value = 'thanks'
}
</script>


<template>
    <div class="flex justify-center items-start w-full bg-sky-100 min-h-screen py-6">
        <main id="container" class="container mx-auto grid md:grid-cols-1  lg:px-8 md:px-1 grid-cols-1 px-5 py-3 justify-center items-center gap-4">

             <!-- DATASET HEADER -->
      <section id="comparison_header" class="col-span-full">
        <h1 class="hidden md:block md:text-start text-2xl text-blue-600 text-center font-bold">
          Kumpulan Dataset Statistik Demografi Penduduk Kota Balikpapan
        </h1>
         <p class="hidden lg:block text-md text-black text-start">
            Dataset pada website ini disediakan dalam bentuk PDF yang dapat anda download melalui table di bawah ini
        </p>

        <h1 class="md:hidden text-2xl text-blue-600 text-center font-bold">Dataset</h1>
        <p class="md:hidden text-md text-black text-center">
            Dataset pada website ini disediakan dalam bentuk PDF yang dapat anda download melalui table di bawah ini
        </p>
      </section>
      <!-- DATASET HEADER -->



      <section id="DatasetTable">
        <box_whiteBackground 
        title="Dataset Demografi Penduduk Balikpapan"
        subtitle="Anda dapat menggeser table untuk melihat informasi lainnya" 
        >

<div class=" flex lg:px-4  flex-row justify-between items-center gap-2 pt-1">
  <!-- Posisi Kiri (Mobile & Desktop) -->
  <blueButton
    title="Download Semua Data"
    @click="activeModal = 'confirm-all'"
    class=""
  />

  <!-- Posisi Kanan (Mobile & Desktop) -->
  <div class="w-28 sm:w-36 shrink-0">
    <dropdownButton
      :items="tahunList"
      v-model="selectedTahun"
      variant="outline"
    />
  </div>
</div>

<BaseTable :column="columns" :rows="dummyDatasets" divider-color="black">
  <template #aksi="{ row }">
    <blueButton
      title="Download"
      class="text-xs py-1 px-4"
      @click="handleDownloadSingle(row.namaFile)"
    />
  </template>
</BaseTable>


        </box_whiteBackground>


      </section>


        </main>


        <!-- MODUL POPUP -->
        <div
      v-if="activeModal !== null"
      @click.self="activeModal = null"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
    >
      <!-- Modal confirm donwload semua data  -->
      <div
        v-if="activeModal === 'confirm-all'"
        class="bg-white rounded-xl shadow-xl max-w-md w-full p-6 flex flex-col gap-4 text-center"
      >
        <h2 class="text-lg font-bold text-blue-900">Konfirmasi Download</h2>
        <p class="text-slate-700 text-sm md:text-base">
          Apakah anda yakin ingin mendownload semua data?
        </p>
        <div class="flex justify-center gap-3 pt-2">
          <button
            type="button"
            @click="activeModal = null"
            class="px-4 py-2 rounded-md border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer text-sm font-medium"
          >
            Batal
          </button>
          <blueButton
            title="Ya, Download"
            class="text-sm"
            @click="confirmDownloadAll"
          />
        </div>
      </div>

      <!-- modal buat bilang makasih  -->
      <div
        v-else-if="activeModal === 'thanks'"
        class="bg-white rounded-xl shadow-xl max-w-md w-full p-6 flex flex-col gap-4 text-center"
      >
        <h2 class="text-lg font-bold text-blue-600">Berhasil</h2>
        <p class="text-slate-700 text-sm md:text-base">
          Terimakasih sudah menggunakan website ini
        </p>
        <div class="flex justify-center pt-2">
          <blueButton
            title="Tutup"
            class="text-sm px-6"
            @click="activeModal = null"
          />
        </div>
      </div>
    </div>


    </div>
</template>