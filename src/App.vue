<script setup lang="ts">
// This starter template is using Vue 3 <script setup> SFCs
// Check out https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup
//import HelloWorld from './components/HelloWorld.vue'
import 'dayjs/locale/zh-cn';
import zhCn from 'element-plus/lib/locale/lang/zh-cn';
import { ref } from 'vue'; 
</script>

<template>
    <el-config-provider :locale="zhCn">
    <router-view></router-view>
    </el-config-provider>
</template>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  /* text-align:center; */
  color: #2c3e50;
  margin-top: 0px;
}
</style>
