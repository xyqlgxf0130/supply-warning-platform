<template>
    <div v-show="qrVisible" style="text-align: center;">
        <div style="font-size: 20pt;font-weight: 600; margin:10px auto;">{{qrTitle}}</div>
        <QrCode  :value="code" :size="size" level="H" />
        <!-- <div>{{code}}</div> -->
    </div>
</template>
<script lang="ts">
  import { defineComponent } from 'vue'
    export default defineComponent({
        name:'qrImg',
        components:{
            QrCode
        }
    })
</script>
<script lang="ts" setup>
  import {ref, nextTick, computed} from 'vue'
  import QrCode from "qrcode.vue"

    const props = defineProps({
        code:{
          type:String
        },
        title:{
          type:String,
          //default:'收款二维码',
        },
        size:{
          type:Number,
          default:260
        }
    })
    
    const qrTitle = computed( ()=>{
      //show()
      return props.title
    }) //ref('二维码图片') 

    const qrVisible = computed( ()=>{
      if(props.code){
        return true
      }
      return false
    })
   
</script>

<style>
</style>
