<script setup lang="ts">
import { ref } from "vue";

defineProps({
  msg: String,
});

const count = ref(0);
const options = {
  size: "small",
  placeholder: "请选择机构",
  disabled: false,
  //data:[] //机构树
};
let datax = ref<any>([]);
let val = ref<string>("01001");
function change(x: any, node: any) {
  console.log("org----home----select.node", x, node.orgName);
  // datax.value = [{
  //                   children:[{
  //                     orgName:"orgName2",
  //                     id:"id2",
  //                     orgCode:"orgCode2",
  //                   }],
  //                   orgName:"orgName" + node.orgName,
  //                   id:"id",
  //                   orgCode:"001011",
  //               }]
  console.log("org-----home---props.vaule", val.value);
}
//const tagOptions=ref<any>([])
let tagOptions = [
  { value: "x1", label: "初始", color: "green" },
  { value: "x2", label: "激活", color: "blue" },
  { value: "x3", label: "禁用", color: "red" },
];
const img = ref("");
const merNo = ref("");
</script>

<template>
  <!-- <h1>{{ msg }}</h1>

  <el-row>
    <el-col :span="24">
      <span style="font-weight: 600; font-size: 20pt; color: lightblue"
        >数字化营销平台</span
      >
    </el-col>
  </el-row> -->
  <div>
    <img src="../assets/welcome-bg.png" alt="" srcset="" class="welcome" />
  </div>
</template>

<style scoped>
.welcome {
  width: 100%;
  height: 600px;
  text-align: center;
  background-color: #fff;
  border-radius: 8px;
}
a {
  color: #42b983;
}

label {
  margin: 0 0.5em;
  font-weight: bold;
}

code {
  background-color: #eee;
  padding: 2px 4px;
  border-radius: 4px;
  color: #304455;
}

.my {
  width: 30px;
  height: 20px;
}
</style>
