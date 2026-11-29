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
        class="md:p-2 px-4 items-center justify-center bg-blue-600 rounded-md p-1 text-white cursor-pointer"
      >
        <span>{{ title }}</span>
      </button>

</template>