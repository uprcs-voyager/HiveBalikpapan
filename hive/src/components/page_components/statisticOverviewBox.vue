<script setup lang="ts">
import {ref} from 'vue'

const props = withDefaults (defineProps<{
    title : string, 
    value : number,
    unit : string,
    bgColor ? : string, 
    titleColor ? : string
}>(), {
    titleColor : '#60a5fa', 
    bgColor : '#3B82F6'
})
</script>

<template>
  <div id="container" class="flex w-full">
    <div id="content" class="flex flex-col items-center justify-center w-full">
      <h1 class="text-black md:text-lg">{{ title }}</h1>
      
      <div id="the_numbers" class="px-8 py-3 bg-blue-800 outline-2 outline-white w-full rounded-lg">
        <p class="text-white md:text-2xl text-center">{{ value }} {{ unit }}</p>
      </div>
    </div>
  </div>
</template>