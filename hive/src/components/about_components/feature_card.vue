<script setup lang="ts">
import { RouterLink } from 'vue-router'

defineProps<{
  to: string
  imageSrc: string
  overlayText: string
  topTitle?: string
  showFooter?: boolean
}>()


</script>


<template>
  <div class="flex flex-col items-center gap-3 w-full md:h-80 lg:h-full">
    <!-- Judul Atas Opsional -->
    <p
      v-if="topTitle"
      class="text-blue-700 text-center text-md sm:text-base md:text-xl font-medium max-w-xs "
    >
      {{ topTitle }}
    </p>

    <!-- Kartu Navigasi -->
    <RouterLink
      :to="to"
      class="group relative block w-full h-48 sm:h-76  md:h-84 rounded-2xl overflow-hidden border border-slate-300 shadow-sm"
    >
      <!-- Gambar Latar -->
      <img
        :src="imageSrc"
        :alt="overlayText"
        class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />

      <!-- Lapisan Gelap & Teks Tengah -->
      <div
        class="absolute inset-y-0 inset-x-0 bg-slate-900/65  flex justify-center items-center px-6 text-center"
      >
        <span class="text-gray-100 text-base sm:text-lg md:text-xl font-medium leading-relaxed">
          {{ overlayText }}
        </span>
      </div>

      <!-- Footer >> (Opsional) -->
      <span
        v-if="showFooter"
        class="absolute bottom-3 right-5 text-white text-base sm:text-lg font-semibold tracking-wider"
      >
        &gt;&gt;
      </span>
    </RouterLink>
  </div>
</template>

