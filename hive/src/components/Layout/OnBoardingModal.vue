<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { X, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import blueButton from '@/components/page_components/buttons/blueButton.vue'
import { useOnboarding } from '@/composable/useOnboarding.ts'

import home_img from '@/assets/image/about/image1.png'
import map_img from '@/assets/image/about/card/map.png'
import statistics_img from '@/assets/image/about/card/statistik.png'
import comparison_img from '@/assets/image/about/card/perbandingan.png'
import dataset_img from '@/assets/image/about/card/dataset.png'

interface OnboardingSlide {
  badge: string
  title: string
  image: string
  description: string
  steps: string[]
}

const slides: OnboardingSlide[] = [
  {
    badge: 'Menu: Home',
    title: 'Selamat Datang di HiveBalikpapan',
    image: home_img,
    description:
      'Platform terpusat untuk menjelajahi data demografi Kota Balikpapan secara visual dan interaktif.',
    steps: [
      'Gunakan bilah navigasi di atas untuk berpindah ke halaman Peta, Statistik, Perbandingan, dan Data.',
      'Gulir ke bagian bawah halaman Home jika Anda ingin mengirim masukan melalui formulir Hubungi Developer.',
      'Panduan ini dapat dibuka kembali kapan saja melalui tombol Panduan di menu atas atau halaman Home.',
    ],
  },
  {
    badge: 'Menu: Peta',
    title: 'Eksplorasi Peta Demografi Interaktif',
    image: map_img,
    description:
      'Lihat sebaran warna 5 kategori demografi (Jumlah, Usia, Pendidikan, Gender, dan Agama) di tiap kecamatan.',
    steps: [
      'Pilih Jenis Data, Tahun, dan Area pada panel filter untuk memperbarui warna peta serta kartu ringkasan.',
      'Di desktop dan tablet, nilai data tampil langsung melalui label garis penunjuk di sekitar peta.',
      'Di layar mobile, ketuk langsung wilayah kecamatan pada peta untuk melihat detail nilainya.',
    ],
  },
  {
    badge: 'Menu: Statistik',
    title: 'Rincian Grafik Demografi Lengkap',
    image: statistics_img,
    description:
      'Pahami profil kependudukan secara mendalam melalui indikator utama dan lima visualisasi grafik.',
    steps: [
      'Tentukan Tahun dan Wilayah yang ingin dianalisis pada panel filter bagian atas.',
      'Periksa 3 kartu ringkasan (Total Penduduk, Kepadatan, dan Luas Area) di atas grafik.',
      'Telusuri grafik Usia, Jenis Kelamin, Pendidikan, Agama, serta perbandingan penduduk antar-kecamatan.',
    ],
  },
  {
    badge: 'Menu: Perbandingan',
    title: 'Bandingkan Data Antar-Tahun',
    image: comparison_img,
    description:
      'Evaluasi perubahan data demografi secara berdampingan antara dua tahun berbeda.',
    steps: [
      'Pilih Jenis Data dan Wilayah terlebih dahulu (untuk Jumlah Penduduk, filter wilayah otomatis dinonaktifkan agar seluruh kecamatan tampil).',
      'Atur tahun yang berbeda pada Kelompok Data A dan Kelompok Data B.',
      'Lihat perubahan nilai secara otomatis pada grafik berdampingan dan tabel Rincian Selisih di bagian bawah.',
    ],
  },
  {
    badge: 'Menu: Data',
    title: 'Unduh Dataset Demografi (PDF)',
    image: dataset_img,
    description:
      'Akses daftar berkas dataset demografi Balikpapan sesuai tahun yang dibutuhkan.',
    steps: [
      'Pilih tahun dataset pada dropdown di kanan atas tabel.',
      'Klik tombol Download pada baris tertentu untuk mengunduh satu berkas, atau Download Semua Data untuk pengunduhan massal.',
      'Di layar kecil, geser tabel ke kanan/kiri untuk melihat seluruh kolom informasi.',
    ],
  },
]

const { isGuideOpen, currentStep, closeGuide, nextStep, prevStep, goToStep } = useOnboarding()

const activeSlide = computed<OnboardingSlide | undefined>(() => slides[currentStep.value])
const isFirstSlide = computed(() => currentStep.value === 0)
const isLastSlide = computed(() => currentStep.value === slides.length - 1)

function handleKeydown(event: KeyboardEvent) {
  if (!isGuideOpen.value) return
  if (event.key === 'Escape') closeGuide()
  if (event.key === 'ArrowRight') nextStep(slides.length)
  if (event.key === 'ArrowLeft') prevStep()
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isGuideOpen && activeSlide"
      @click.self="closeGuide"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
      class="fixed inset-0 z-[1100] flex items-center justify-center bg-black/60 px-3 py-3 sm:px-4 sm:py-6"
    >
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[calc(100dvh-1.5rem)] sm:max-h-[90vh] overflow-hidden flex flex-col">
        <!-- Header & Gambar -->
        <div class="relative h-36 sm:h-48 w-full bg-blue-900 shrink-0 overflow-hidden rounded-t-2xl">
          <img
            :src="activeSlide.image"
            :alt="activeSlide.title"
            class="w-full h-full object-cover opacity-85"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-transparent to-black/30"></div>

          <span class="absolute top-3 left-3 bg-blue-600/95 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
            {{ activeSlide.badge }}
          </span>

          <button
            type="button"
            @click="closeGuide"
            aria-label="Tutup panduan"
            class="absolute top-3 right-3 bg-black/50 hover:bg-black/75 text-white p-1.5 rounded-full transition-colors cursor-pointer"
          >
            <X class="w-4 h-4" />
          </button>

          <span class="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2.5 py-1 rounded-md">
            {{ currentStep + 1 }} / {{ slides.length }}
          </span>
        </div>

        <!-- Konten Slide -->
        <div class="min-h-0 overflow-y-auto p-4 sm:p-6 flex flex-col gap-3">
          <h2 id="onboarding-title" class="text-lg sm:text-xl font-bold text-blue-900">
            {{ activeSlide.title }}
          </h2>
          <p class="text-sm text-slate-700 leading-relaxed">
            {{ activeSlide.description }}
          </p>

          <ol class="list-decimal list-outside pl-5 space-y-1.5 text-sm text-slate-800 bg-sky-50 border border-sky-200 rounded-xl p-3.5">
            <li v-for="(step, idx) in activeSlide.steps" :key="idx">
              {{ step }}
            </li>
          </ol>

          <!-- Indikator Titik Slide -->
          <div class="flex justify-center gap-2 pt-1">
            <button
              v-for="(slide, idx) in slides"
              :key="slide.title"
              type="button"
              @click="goToStep(idx)"
              :aria-label="`Buka panduan langkah ${idx + 1}`"
              class="h-2.5 rounded-full transition-all cursor-pointer"
              :class="idx === currentStep ? 'w-7 bg-blue-600' : 'w-2.5 bg-slate-300 hover:bg-slate-400'"
            />
          </div>

          <!-- Tombol Navigasi -->
          <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-200">
            <button
              type="button"
              @click="closeGuide"
              class="text-xs sm:text-sm text-slate-500 hover:text-slate-800 cursor-pointer px-2 py-1"
            >
              Lewati
            </button>

            <div class="flex items-center gap-2">
              <button
                v-if="!isFirstSlide"
                type="button"
                @click="prevStep"
                class="flex items-center gap-1 px-3 py-2 rounded-md border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer text-sm font-medium"
              >
                <ChevronLeft class="w-4 h-4" />
                <span>Kembali</span>
              </button>

              <blueButton
                :title="isLastSlide ? 'Mulai Jelajahi' : 'Lanjut'"
                class="text-sm px-4 py-2 flex items-center gap-1"
                @click="nextStep(slides.length)"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>