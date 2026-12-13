<script setup lang="ts">
import  {ref, computed} from 'vue'


// export interface dropDownItem {
//     current : string
// }

const props = withDefaults (defineProps<{
    title ? : string, 

}>(), {
    title : 'this is a button'
}
)

</script>

<template>

      <button
        type="button"
        class="md:p-2 px-4 items-center justify-center bg-blue-600 hover:bg-blue-500 active:bg-blue-800 active:scale-[0.97] active:ring-2 active:ring-sky-300 rounded-md p-1 text-white cursor-pointer transition-all duration-150" >
        <span class="lg:text-lg">{{ title }}</span>
      </button>

</template>