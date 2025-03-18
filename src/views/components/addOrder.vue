<template>
  <div class="loginContain1">
    <div class="userTitle1">工单列表</div>
    <div class="tableBox1">
      <el-table
        :data="data"
        border
        style="width: 100%"
        ref="singleTableRef"
        highlight-current-row
      >
        <el-table-column prop="jobNo" label="工单编号" width="200px" />
        <el-table-column prop="jobTypeFmt" label="工单类型" />
        <el-table-column prop="jobStatusFmt" label="工单状态" />
        <el-table-column prop="priorityFmt" label="优先级" />
        <el-table-column prop="jobDesc" label="情况说明" />
      </el-table>
    </div>
    <div class="btns1">
      <el-button class="sub-btn1" @click.stop="cancel"> 确定 </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from "vue";

const props = defineProps({
  data: {
    type: Object,
    default: {},
  },
});

const emit = defineEmits(["cancel"]);
function cancel() {
  emit("cancel");
}
</script>

<style scoped lang="less">
.loginContain1 {
  background-image: url("../static/img/loginBox.png");
  background-size: 100% 100%;
  width: 800px;
  height: 600px;
  padding-bottom: 60px;
  position: absolute;
  left: 50%;
  bottom: 280px;
  transform: translateX(-50%);
  z-index: 9999;
  padding: 0 30px;

  .userTitle1 {
    color: #63bbf8;
    font-size: 26px;
    font-weight: bold;
    font-family: Helvetica;
    letter-spacing: 8px;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: 30px;
  }

  .tableBox1 {
    position: absolute;
    top: 80px;
    bottom: 90px;
    left: 30px;
    right: 30px;
    overflow: auto;
  }

  .tableBox1::-webkit-scrollbar {
    display: none;
  }

  .btns1 {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    justify-content: space-between;
    bottom: 30px;

    .sub-btn1 {
      width: 200px;
      text-align: center;
      background: #63bbf8;
      color: #1f608e;
      border: none;
      height: 44px;
      line-height: 44px;
      font-weight: bold;
      font-size: 22px;
      letter-spacing: 8px;
    }
  }
}
</style>