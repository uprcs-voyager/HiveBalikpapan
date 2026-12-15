<script setup lang="ts">
import { useOnboarding } from './composable/useOnboarding.ts';
import { onMounted } from 'vue';
import OnBoardingModal from './components/Layout/OnBoardingModal.vue';
import Navbar from './components/Layout/Navbar.vue'
import Footer from './components/Layout/Footer.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-slate-100 font-sans overflow-x-clip">
    <!-- Navbar -->
    <Navbar />

    <!-- Berganti sesuai routes -->
    <main class="grow">
      <RouterView />
    </main>

    <!-- Footer -->
    <Footer />
    <OnBoardingModal/>
  </div>
</template>
