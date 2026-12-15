<script setup lang="ts">
import bee_icon from '@/components/icons/logos/bee_icon.svg'
import Button from '@/components/buttons/navbarButton.vue'
import { useRoute } from 'vue-router'
import { ref } from 'vue'

import { HelpCircle } from 'lucide-vue-next'
import { useOnboarding } from '@/composable/useOnboarding'

const { openGuide } = useOnboarding()

const handleOpenGuide = () => {
  isOpen.value = false
  openGuide()
}

const links = [
  { name: 'Home', link: '/home' },
  { name: 'Peta', link: '/map' },
  { name: 'Statistik', link: '/statistics' },
  { name: 'Perbandingan', link: '/comparison' },
  { name: 'Data', link: '/dataset' },

]

const route = useRoute()
const isOpen = ref(false)
const toggleMenu = () => {
  isOpen.value = !isOpen.value
}
</script>

<template>

  <div
    v-if="isOpen"
    @click="toggleMenu"
    class="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity"
  ></div>


  <div
    class="sticky top-0 bg-blue-500 text-white py-4 px-6 flex flex-col md:flex-row lg:flex-row justify-between z-50"
  >
    <div class="flex justify-between w-full items-center lg:w-auto">
      <div class="flex">
        <span class="flex items-center pr-3 pb-1 cursor-pointer"
          ><img :src="bee_icon" class="h-8 w-8" alt="bee icon"
        /></span>
        <h1 class="text-white text-xl mr-1 cursor-pointer">HiveBalikpapan</h1>
      </div>

      <!-- TOMBOL GARIS 3 sama SILANG  -->
      <div class="lg:hidden cursor-pointer p-1 z-50" @click="toggleMenu">
        <!-- hamburger -->
        <svg v-if="!isOpen" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-7 h-7">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
        <!-- buat nutup-->
        <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-7 h-7">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </div>
    



    </div>

    <nav class="">
     <ul
        class="flex flex-col items-start lg:flex-row lg:items-center gap-8 lg:mr-12 pt-8 lg:pt-0 lg:px-0 px-3 lg:pb-0 pb-10 lg:static fixed bg-blue-700 lg:w-auto lg:bg-transparent w-64 right-0 h-screen lg:h-auto z-50 transition-all duration-300 ease-in lg:z-auto"
        :class="[
          isOpen
            ? 'translate-x-0 top-16'
            : 'translate-x-full top-16 invisible pointer-events-none lg:translate-x-0 lg:visible lg:pointer-events-auto',
        ]"
      >
        <li class="" v-for="link in links" :key="link.name">
            <RouterLink 
    :to="link.link" 
    @click="isOpen = false"
    class="text-xl transition-all duration-200 block px-4 py-2 rounded-lg"
    :class="[
route.path === link.link
    ? 'bg-blue-900 text-white font-bold shadow-sm'
    : 'text-white/90 hover:text-white hover:bg-white/20 active:bg-blue-950'
    ]"
  >

  
    {{ link.name }}
  </RouterLink>
        </li>
        <li>
          <button
            type="button"
            @click="handleOpenGuide"
            class="flex items-center gap-2 text-xl transition-all duration-200 px-4 py-2 rounded-lg border border-white/50 text-white hover:bg-white/20 active:bg-blue-950 cursor-pointer"
          >
            <HelpCircle class="w-5 h-5" />
            <span>Panduan</span>
          </button>
        </li>
      </ul>
    </nav>
  </div>
</template>

<!-- <script>



</script> -->
