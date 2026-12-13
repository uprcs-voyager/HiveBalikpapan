<script setup lang="ts">
defineProps<{
  title: string
  imageSrc: string
}>()
</script>

<template>
  <div class="group relative w-full aspect-4/3 rounded-2xl overflow-hidden shadow-sm cursor-pointer">
    <!-- Gambar Latar -->
    <img
      :src="imageSrc"
      :alt="title"
      class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
    />

    <!-- Lapisan Gelap & Judul Tengah -->
    <div class="absolute inset-0 bg-black/70 flex justify-center items-center px-6 text-center">
      <div class="flex flex-col items-center">
        <h3 class="text-sky-200 font-semibold text-lg sm:text-xl ">
          {{ title }}
        </h3>
        <span class="w-3/4 mt-2"></span>
      </div>
    </div>
  </div>
</template>