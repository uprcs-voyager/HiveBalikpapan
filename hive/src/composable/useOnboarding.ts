import { ref } from 'vue'

const STORAGE_KEY = 'hivebalikpapan_guide_seen'

// State dibagi bersama (module-scoped) agar bisa dipicu dari Navbar, AboutView, dan App.vue
const isGuideOpen = ref(false)
const currentStep = ref(0)

function markAsSeen() {
  try {
    localStorage.setItem(STORAGE_KEY, 'true')
  } catch {
    // Abaikan jika browser membatasi akses localStorage
  }
}

function hasSeenGuide(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

export function useOnboarding() {
  // Dipanggil sekali saat aplikasi dimuat (App.vue)
  function initGuideOnFirstVisit() {
    if (!hasSeenGuide()) {
      currentStep.value = 0
      isGuideOpen.value = true
    }
  }

  // Dipanggil dari tombol "Panduan" kapan saja
  function openGuide() {
    currentStep.value = 0
    isGuideOpen.value = true
  }

  function closeGuide() {
    isGuideOpen.value = false
    markAsSeen()
  }

  function nextStep(totalSlides: number) {
    if (currentStep.value < totalSlides - 1) {
      currentStep.value++
    } else {
      closeGuide()
    }
  }

  function prevStep() {
    if (currentStep.value > 0) {
      currentStep.value--
    }
  }

  function goToStep(index: number) {
    currentStep.value = index
  }

  return {
    isGuideOpen,
    currentStep,
    initGuideOnFirstVisit,
    openGuide,
    closeGuide,
    nextStep,
    prevStep,
    goToStep,
  }
}