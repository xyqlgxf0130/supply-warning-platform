<template>
  <div class="contain">
    <el-table :data="tableData" style="width: 100%; height: 100%" class="custom-table"
      :row-class-name="tableRowClassName">
      <el-table-column label="状态" align="center">
        <!-- 用插槽自定义icon展示 -->
        <template #default="{ row }">
          <span v-if="row.deviceStatus == 1">
            <img src="../static/img/green.png" style="width: 25px; height: 25px;" />
          </span>
          <span v-else-if="row.deviceStatus === 0">
            <img src="../static/img/red.png" style="width: 25px; height: 25px;" />
          </span>
        </template>
      </el-table-column>
      <el-table-column prop="deviceStatusFmt" label="设备状态" align="center" />
      <el-table-column prop="countTotal" label="数量" align="center" />
    </el-table>
  </div>
</template>

<script setup lang="ts">
import statisticsApi from "@/api/statistics";
import { onMounted, ref } from 'vue';

const tableData = ref([] as any)

function tableRowClassName({ row }) {
  return `text-${row.deviceStatus}`;
}

function getInfo() {
  statisticsApi.getDeviceStatus({}).then(res => {
    tableData.value = res
  })
}

onMounted(() => {
  getInfo()
}) 
</script>

<style scoped>
::v-deep .el-table th,
::v-deep .el-table tr,
::v-deep .el-table td {
  background-color: transparent !important;
}

::v-deep .el-table td.el-table__cell,
::v-deep .el-table th.el-table__cell.is-leaf {
  border-bottom: none !important;
}

.el-table {
  --el-table-border-color: none !important;
}

.custom-table {
  background-color: transparent !important;
}

.custom-table ::v-deep .el-table__header th {
  color: #ffffff !important;
  font-family: MicrosoftYaHei;
  font-size: 14px;
}

.custom-table ::v-deep .el-table__body th {
  font-family: MicrosoftYaHei;
  font-size: 16px;
}

.custom-table ::v-deep .el-table__body tr:nth-child(odd) {
  background-color: #122d2e !important;
}
</style>

<style scoped lang="less">
.contain {
  padding: 20px 30px;
  height: 200px;
  background: rgba(23, 39, 66, 0.5);
  border: 1px solid;
  border-image: linear-gradient(180deg,
      rgba(255, 255, 255, 0),
      rgba(73, 123, 207, 1)) 1 1;
}

.custom-table ::v-deep .text-0 {
  color: #f53f3f !important;
}

// .custom-table ::v-deep .text-white {
//   color: #c9cdd4 !important;
// }

.custom-table ::v-deep .text-1 {
  color: #06b32b !important;
}

// .custom-table ::v-deep .text-blue {
//   color: #175dff !important;
// }</style>