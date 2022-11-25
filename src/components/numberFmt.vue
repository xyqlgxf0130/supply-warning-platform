<template>
    <span style="font-size: 26px; font-weight: 600;">{{fmtNum}}</span>
</template>
<script lang="ts">
  import { defineComponent } from 'vue'
    export default defineComponent({
        name:'numberFmt',
    })
</script>
<script lang="ts" setup>
  import {ref, defineProps, computed} from 'vue'  
  import {formatAmt} from "@/utils/index"

  const props = defineProps({
      modelValue:{
        type:[Number],
        default: 0.00
      },
      fontSize:{
        type:String,
        default:'26px'
      },
      precision:{
        type:Number,
        default: 2
      }
    })
     
    const fmtNum = computed( ()=>{
      //show()
      return formatAmt( props.modelValue, props.precision )
    }) //ref('二维码图片') 

   
</script>
