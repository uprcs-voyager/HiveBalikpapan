<script setup lang="ts">
import comparison_img from '@/assets/image/about/card/perbandingan.png'
import dataset_img from '@/assets/image/about/card/dataset.png'
import map_img from '@/assets/image/about/card/map.png'
import statistics_img from '@/assets/image/about/card/statistik.png'

import jumlah_img from '@/assets/image/about/card/jumlah_penduduk.png'
import usia_img from '@/assets/image/about/card/usia_penduduk.png'
import pendidikan_img from '@/assets/image/about/card/pendidikan_penduduk.png'
import gender_img from '@/assets/image/about/card/gender_penduduk.png'
import agama_img from '@/assets/image/about/card/agama_penduduk.png'

import { ref } from 'vue'
import blueButton from '@/components/page_components/buttons/blueButton.vue'



import DemografiCard from '@/components/about_components/demografi_card.vue'

import NavigationCard from '@/components/about_components/feature_card.vue'

import { useOnboarding } from '@/composable/useOnboarding'

const { openGuide } = useOnboarding()


// contant the developer 
const DEVELOPER_WA_NUMBER = '6287793114905'

const contactNama = ref('')
const contactPesan = ref('')
const showModal = ref(false)

function handleKirim() {
  if (!contactNama.value.trim() || !contactPesan.value.trim()) {
    alert('Nama dan pesan harus diisi')
    return
  }
  showModal.value = true
}

function kirimKeWhatsApp() {
  const pesan = `Halo Developer,\n\nNama: ${contactNama.value}\nPesan: ${contactPesan.value}`
  window.open(`https://wa.me/${DEVELOPER_WA_NUMBER}?text=${encodeURIComponent(pesan)}`, '_blank')
  showModal.value = false
  contactNama.value = ''
  contactPesan.value = ''
}



</script>



<template>
  <div class="flex justify-center items-start w-full bg-sky-100 min-h-screen">
    <main id="container" class="mx-auto grid grid-cols-1 md:grid-cols-2 bg-sky-100  w-full gap-y-4">

        <!-- hero section -->
         <section class="flex col-span-full bg-black ">
            <div class=" relative w-full flex min-h-40 justify-center items-center overflow-hidden">
                <img src="@/assets/image/about/hero_about.png" alt="Balikpapan" class="absolute inset-0 w-full h-full object-cover opacity-40" />
              
                <h1 class="relative z-10  md:text-3xl md:w-3/4 text-sky-100 font-bold text-xl text-center border-b-2 border-sky-400 pb-2 px-4 ">
            Tentang HiveBalikpapan
          </h1>


            </div>
         </section>
        <!-- hero section -->


        <!-- OPENING TEXT -->
        <section id="part1" class="flex md:col-span-full pt-6 px-8 md:px-12">
          <div id="part1" class="flex text-center justify-center items-center ">
            <p class="text-sky-800 md:text-xl lg:text-2xl">
                        Kemudahan akses data demografi kota Balikpapan untuk saat ini masih cukup terbatas. Hal tersebut 
                disebabkan oleh beberapa faktor seperti tersebarnya berbagai data demografi di tempat yang berbeda 
                dan kurangnya visualisasi data.
            </p>
          </div>
        </section>

        <!-- TOMBOL PANDUAN PENGGUNAAN -->
        <section class="col-span-full flex justify-center px-8 md:px-12 pt-2">
          <blueButton
            title="Lihat Panduan Penggunaan Website"
            class="px-6 py-2.5 shadow-md"
            @click="openGuide"
          />
        </section>

        <!-- SECOND PART -->
        <section class="flex flex-col items-center justify-center">

          <div>
               <div id="1prgp" class="pt-6">
              <p class="md:text-xl lg:text-xl text-sky-800 text-md text-justify px-8 md:px-12">
                    Website HiveBalikpapan dibuat dengan harapan untuk mempermudah masyarakat umum, akedemisi, 
                    serta pelaku usaha dalam  mengakses informasi data demografi penduduk Balikpapan yang dipadukan 
                    dengan visualisasi informatif untuk meningkatkan kemudahan pengguna dalam mendapatkan informasi 
              </p>
            </div>

              <div id="1prgp" class="pt-6">
              <p class="md:text-xl lg:text-xl text-sky-800 text-md text-justify px-8 md:px-12">
                    HiveBalikpapan diharapkan dapat membantu masyarakat untuk lebih memahami kondisi kota Balikpapan serta sebagai 
                    alat untuk complementary dari website BPS Balikpapan.
              </p>
            </div>
          </div>
        </section>

        <section class="pt-6 px-8 lg:px-12 w-full">
          <div class="h-64 md:h-100 w-full overflow-hidden relative border-3 border-blue-700 rounded-2xl ">
            <img src="@/assets/image/about/image1.png" alt="Balikpapan1" class="w-full h-full object-cover  rounded-2xl" />
          </div>
          
        </section>

  <section class="col-span-full pt-10 px-8 md:px-12">
  <div class="border-l-4 md:border-l-8 border-blue-600 pl-4 py-1">
    <h2 class="text-blue-700 font-bold text-xl md:text-2xl lg:text-4xl leading-snug">
      Fitur-Fitur Website <br />
      HiveBalikpapan
    </h2>
  </div>
</section>

<section class="py-4 lg:col-span-full px-8 md:px-12 md:col-span-full">
  <p class=" text-center lg:text-start lg:text-2xl text-sky-800 md:text-xl ">
    Terdapat berbagai fitur-fitur menarik untuk dicoba pada website HiveBalikpapan yang dibuat dengan 
    tujuan untuk mempermudah anda memahami data-data demografi yang ada di kota ini. 
  </p>
</section>

<section class="col-span-full grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 md:gap-y-18 px-8 md:px-12 pt-6 ">

      <NavigationCard
      to="/map"
      top-title="Melihat Peta Balikpapan dengan overlay data demografi"
      :image-src="map_img"
      overlay-text="pergi ke halaman Peta"
      show-footer
    />

       <NavigationCard
      to="/statistics"
      top-title="Melihat Statistik Data Demografi Balikpapan"
      :image-src="statistics_img"
      overlay-text="pergi ke halaman Statistik"
      show-footer
    />

          <NavigationCard
      to="/comparison"
      top-title="Membandingkan satu jenis data statistik di dua tahun yang berbeda"
      :image-src="comparison_img"
      overlay-text="pergi ke halaman Perbandingan"
      show-footer
    />

       <NavigationCard
      to="/dataset"
      top-title="Mendownload dataset statistik penduduk Balikpapan"
      :image-src="dataset_img"
      overlay-text="pergi ke halaman dataset statistik penduduk Balikpapan"
      show-footer
    />



</section>
        


  <section class="col-span-full pt-10 px-8 md:px-12">
  <div class="border-l-4 md:border-l-8 border-blue-600 pl-4 py-1">
    <h2 class="text-blue-700 font-bold text-xl md:text-2xl lg:text-4xl leading-snug">
      Jenis Data <br />
      Demografi
    </h2>
  </div>
</section>

<section class="py-4 lg:col-span-full px-8 md:px-12 md:col-span-full">
  <p class=" text-center lg:text-start lg:text-2xl text-sky-800 md:text-xl  ">
Website HiveBalikpapan menampilkan lima jenis data demografi yang dapat anda manfaatkan, 
kelima data demografi tersebut meliputi data jumlah penduduk, 
usia penduduk, pendidikan penduduk, gender penduduk, dan agama penduduk Balikpapan. 
  </p>
</section>



<section class="col-span-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 px-8 md:px-12 pt-6">
  <DemografiCard title="Jumlah Penduduk" :image-src="jumlah_img" />
    <DemografiCard title="Usia Penduduk" :image-src="usia_img" />
    <DemografiCard title="Pendidikan Penduduk" :image-src="pendidikan_img" class="md:hidden lg:block" />
</section>

<section class="col-span-full hidden md:block lg:hidden px-12 pt-6">
    <DemografiCard title="Pendidikan Penduduk" :image-src="pendidikan_img" class="h-50" />
</section>
         

<section class="col-span-full grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10 px-8 md:px-12 lg:px-6 pt-10 w-full lg:w-2/3 lg:justify-self-center">
  <DemografiCard title="Gender Penduduk" :image-src="gender_img" />
  <DemografiCard title="Agama Penduduk" :image-src="agama_img" />
</section>


      <section id="part1" class="flex md:col-span-full py-6 px-8 md:px-12">
          <div id="part1" class="flex text-center justify-center items-center ">
            <p class="text-sky-800 md:text-xl lg:text-2xl">
                     Kami harap website ini dapat menjadi sebuah sarana 
                     informasi yang berguna bagi anda, terimmakasih banyak sudah mengunjungi website ini .
            </p>
          </div>
        </section>

      <!-- Contant the developer -->
      <section id="contact_developer" class="col-span-full px-8 md:px-12 pb-12 pt-4 items-center flex justify-center">
  <div class="bg-white rounded-2xl shadow-lg p-6 md:p-8 max-w-2xl w-full">
    <h2 class="text-xl md:text-2xl font-bold text-blue-900 mb-4 text-center">
      Hubungi Developer
    </h2>

    <div class="flex flex-col gap-3">
      <input
        v-model="contactNama"
        type="text"
        placeholder="Nama Anda"
        class="w-full px-4 py-2.5 border border-gray-300 rounded-md text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <textarea
        v-model="contactPesan"
        rows="4"
        placeholder="Tulis pesan Anda..."
        class="w-full px-4 py-2.5 border border-gray-300 rounded-md text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
      ></textarea>
      <blueButton
        title="Kirim Pesan"
        class="w-full"
        @click="handleKirim"
      />
    </div>
  </div>
</section>

    </main>


<!-- modal confirm kirim pesan -->
<div
  v-if="showModal"
  @click.self="showModal = false"
  class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
>
  <div class="bg-white rounded-xl shadow-xl max-w-sm w-full p-6 flex flex-col gap-4 text-center">
    <h2 class="text-lg font-bold text-blue-900">Konfirmasi</h2>
    <p class="text-slate-700 text-sm">
      Apakah anda yakin ingin mengirim pesan ini?
    </p>
    <div class="flex justify-center gap-3">
      <button
        type="button"
        @click="showModal = false"
        class="px-4 py-2 rounded-md border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer text-sm font-medium"
      >
        Batal
      </button>
      <blueButton
        title="Ya, Kirim"
        class="text-sm"
        @click="kirimKeWhatsApp"
      />
    </div>
  </div>
</div>





</div>
</template>