<template>
  <el-breadcrumb style="margin: 0 0px;">
        <el-breadcrumb-item v-for="(item,index) in breadcrumb" :key="index" >{{item}}</el-breadcrumb-item>
  </el-breadcrumb>
</template>
 <script lang="ts">
 import { defineComponent } from 'vue';
     export default defineComponent({
         name:'cuBreadcrumb'
     })
 </script>
<script lang="ts" setup>
import { ref,watch } from 'vue'
import { useRouter } from 'vue-router'
const breadcrumb = ref([] as any)
const router = useRouter()

function getBreadcrumb(){
    let route=router.currentRoute.value    
    //console.log('=======useRouter=routers=====>',route.matched)    
    breadcrumb.value = []
    findRouterName(route.matched, route.path)
}
function findRouterName(routers:any,path:string){
        routers.forEach( (route:any) => {            
            //console.log('===route.find result======>',route)
            if(route.meta){
                breadcrumb.value.push(route.meta.title)                
            }else{
                breadcrumb.value.push(route.title)                
            }
        });
        //console.log('===route.find breadcrumb======>',breadcrumb.value)        
    }
watch(router.currentRoute, (to, from)=>{
    getBreadcrumb()    
    //console.log('==from===>', from.path, '===to==>' ,to.path,'====>',breadcrumb.value)
})
getBreadcrumb()

</script>
