<script setup lang="ts">
import comparison_img from '@/assets/image/about/card/comparison_view.png'
import dataset_img from '@/assets/image/about/card/dataset_view.png'
import home_img from '@/assets/image/about/card/home_view.png'
import statistics_img from '@/assets/image/about/card/statistic_view.png'

import jumlah_img from '@/assets/image/about/card/jumlah_penduduk.png'
import usia_img from '@/assets/image/about/card/usia_penduduk.png'
import pendidikan_img from '@/assets/image/about/card/pendidikan_penduduk.png'
import gender_img from '@/assets/image/about/card/gender_penduduk.png'
import agama_img from '@/assets/image/about/card/agama_penduduk.png'




import DemografiCard from '@/components/about_components/demografi_card.vue'

import NavigationCard from '@/components/about_components/feature_card.vue'

</script>



<template>
  <div class="flex justify-center items-start w-full bg-sky-100 min-h-screen">
    <main id="container" class="mx-auto grid grid-cols-1 md:grid-cols-2 bg-sky-100  w-full gap-y-4">

        <!-- hero section -->
         <section class="flex col-span-full bg-black ">
            <div class=" relative w-full flex min-h-40 justify-center items-center overflow-hidden">
                <img src="@/assets/image/about/hero_about.png" alt="Balikpapan" class="absolute inset-0 w-full h-full object-cover opacity-60" />
              
                <h1 class="relative z-10  md:text-3xl md:w-3/4 text-sky-400 font-bold text-xl text-center border-b-2 border-sky-400 pb-2 px-4 ">
            Tentang HiveBalikpapan
          </h1>


            </div>
         </section>
        <!-- hero section -->


        <!-- OPENING TEXT -->
        <section id="part1" class="flex md:col-span-full pt-6 px-8 md:px-12">
          <div id="part1" class="flex text-center justify-center items-center ">
            <p class="text-sky-400 md:text-xl lg:text-2xl">
                        Kemudahan akses data demografi kota Balikpapan untuk saat ini masih cukup terbatas. Hal tersebut 
                disebabkan oleh beberapa faktor seperti tersebarnya berbagai data demografi di tempat yang berbeda 
                dan kurangnya visualisasi data.
            </p>
          </div>
        </section>

        <!-- SECOND PART -->
        <section class="flex flex-col items-center justify-center">

          <div>
               <div id="1prgp" class="pt-6">
              <p class="md:text-xl lg:text-xl text-sky-400 text-md text-justify px-8 md:px-12">
                    Website HiveBalikpapan dibuat dengan harapan untuk mempermudah masyarakat umum, akedemisi, 
                    serta pelaku usaha dalam  mengakses informasi data demografi penduduk Balikpapan yang dipadukan 
                    dengan visualisasi informatif untuk meningkatkan kemudahan pengguna dalam mendapatkan informasi 
              </p>
            </div>

              <div id="1prgp" class="pt-6">
              <p class="md:text-xl lg:text-xl text-sky-400 text-md text-justify px-8 md:px-12">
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
    <h2 class="text-sky-500 font-bold text-xl md:text-2xl lg:text-4xl leading-snug">
      Fitur-Fitur Website <br />
      HiveBalikpapan
    </h2>
  </div>
</section>

<section class="py-4 lg:col-span-full px-8 md:px-12">
  <p class=" text-center lg:text-start lg:text-2xl text-sky-400 ">
    Terdapat berbagai fitur-fitur menarik untuk dicoba pada website HiveBalikpapan yang dibuat dengan 
    tujuan untuk mempermudah anda memahami data-data demografi yang ada di kota ini. 
  </p>
</section>

<section class="col-span-full grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 md:gap-y-18 px-8 md:px-12 pt-6">

      <NavigationCard
      to="/home"
      top-title="Melihat Peta Balikpapan dengan overlay data demografi"
      :image-src="home_img"
      overlay-text="pergi ke halaman home"
      show-footer
    />

       <NavigationCard
      to="/statistics"
      top-title="Melihat Statistik Data Demografi Balikpapan"
      :image-src="statistics_img"
      overlay-text="pergi ke halaman Statistics"
      show-footer
    />

          <NavigationCard
      to="/comparison"
      top-title="Membandingkan satu jenis data statistik di dua tahun yang berbeda"
      :image-src="comparison_img"
      overlay-text="pergi ke halaman comparison"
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
    <h2 class="text-sky-500 font-bold text-xl md:text-2xl lg:text-4xl leading-snug">
      Jenis Data <br />
      Demografi
    </h2>
  </div>
</section>

<section class="py-4 lg:col-span-full px-8 md:px-12">
  <p class=" text-center lg:text-start lg:text-2xl text-sky-400 ">
Website HiveBalikpapan menampilkan lima jenis data demografi yang dapat anda manfaatkan, 
kelima data demografi tersebut meliputi data jumlah penduduk, 
usia penduduk, pendidikan penduduk, gender penduduk, dan agama penduduk Balikpapan. 
  </p>
</section>



<section class="col-span-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 px-8 md:px-12 pt-6">
  <DemografiCard title="Jumlah Penduduk" :image-src="jumlah_img" />
    <DemografiCard title="Usia Penduduk" :image-src="usia_img" />
    <DemografiCard title="Pendidikan Penduduk" :image-src="pendidikan_img" />
</section>
         

<section class="col-span-full grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10 px-8 md:px-12 lg:px-6 pt-10 w-full lg:w-2/3 lg:justify-self-center">
  <DemografiCard title="Gender Penduduk" :image-src="gender_img" />
  <DemografiCard title="Agama Penduduk" :image-src="agama_img" />
</section>


      <section id="part1" class="flex md:col-span-full py-6 px-8 md:px-12">
          <div id="part1" class="flex text-center justify-center items-center ">
            <p class="text-sky-400 md:text-xl lg:text-2xl">
                     Kami harap website ini dapat menjadi sebuah sarana 
                     informasi yang berguna bagi anda, terimmakasih banyak sudah mengunjungi website ini .
            </p>
          </div>
        </section>

    </main>









</div>
</template>