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
  <h1>{{ msg }}</h1>

  <el-row>
    <!-- <a-col :span="12">
      <a-form layout="inline">
        <a-form-item>
          <org-select @select="change" v-model:value='val' style="width:500px"></org-select>
        </a-form-item>
        <a-form-item>
          <mer-select v-model:value="merNo" ></mer-select>
        </a-form-item>
      </a-form>
      <cu-tag :options="tagOptions" color="green" value="x3"></cu-tag>
      <svg-icon name="del" className="my" color="green" />

    </a-col> -->

    <el-col :span="24">
      <span style="font-weight: 600; font-size: 20pt; color: lightblue"
        >数字化营销平台</span
      >
    </el-col>
  </el-row>
</template>

<style scoped>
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
