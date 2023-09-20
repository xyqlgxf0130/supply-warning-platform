<script setup lang="ts">
import * as eCharts from "echarts";
import { ref, onMounted, nextTick } from "vue";
import { shopTop } from "@/api/base/dash";
import {
  canteenLogData,
  mchPayLogData,
  stationLogData,
} from "./dashHooks/eCharts";
import { refdata } from "@/hooks/refdata";

const ModRadioList = ref([
  { label: "7天", value: "7" },
  { label: "15天", value: "15" },
  { label: "30天", value: "30" },
]);
// 食堂
const canteenVal = ref("7");
const canteenLoading = ref(false);
const canteenLogRef = ref<HTMLElement>();
// 商户
const mchPayVal = ref("7");
const mchPayLoading = ref(false);
const mchPayLogRef = ref<HTMLElement>();
// 站点
const stationVal = ref("7");
const stationLoading = ref(false);
const stationLogRef = ref<HTMLElement>();
// 排行
const numVal = ref("7");
const numLoading = ref(false);
const tableData = ref([] as any);
const tableCols = refdata.columnsRef([
  {
    label: "站点名称",
    propName: "shopName",
  },
  {
    label: "交易笔数",
    propName: "transCnt",
  },
  {
    label: "交易金额",
    propName: "transAmt",
    precision: 2,
  },
  {
    label: "退款笔数",
    propName: "refundCnt",
  },
  {
    label: "退款金额",
    propName: "refundAmt",
    precision: 2,
  },
]);

const changeCanteenRadioVal = (val: string | number | boolean = "7") => {
  canteenLoading.value = true;
  canteenLogData(val as string).then((appModLogData) => {
    const appModLogECharts = eCharts.init(canteenLogRef.value as HTMLElement);
    appModLogECharts.setOption(appModLogData);
    canteenLoading.value = false;
  });
};

const changeMchPayRadioVal = (val: string | number | boolean = "7") => {
  mchPayLoading.value = true;
  mchPayLogData(val as string).then((appModLogData) => {
    const appModLogECharts = eCharts.init(mchPayLogRef.value as HTMLElement);
    appModLogECharts.setOption(appModLogData);
    mchPayLoading.value = false;
  });
};

const changeStationRadioVal = (val: string | number | boolean = "7") => {
  stationLoading.value = true;
  stationLogData(val as string).then((appModLogData) => {
    const appModLogECharts = eCharts.init(stationLogRef.value as HTMLElement);
    appModLogECharts.setOption(appModLogData);
    stationLoading.value = false;
  });
};

async function changeNumRadioVal(val: string | number | boolean = "7") {
  numLoading.value = true;
  tableData.value = await shopTop({ val });
  numLoading.value = false;
}

onMounted(async () => {
  nextTick(() => {
    changeCanteenRadioVal();
    changeMchPayRadioVal();
    changeStationRadioVal();
    changeNumRadioVal();
  });
});
</script>

<template>
  <div>
    <el-row :gutter="8" style="margin-top: 8px">
      <!-- 食堂销售汇总 -->
      <el-col :span="12">
        <el-card class="count-card">
          <template #header>
            <div class="card-header">
              <div>食堂销售汇总</div>
              <el-radio-group
                v-model="canteenVal"
                size="small"
                @change="changeCanteenRadioVal"
              >
                <el-radio-button
                  :label="radio.value"
                  :key="radio.value"
                  v-for="radio in ModRadioList"
                >
                  {{ radio.label }}
                </el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <div
            v-loading="canteenLoading"
            ref="canteenLogRef"
            style="width: 100%; height: 400px"
          ></div>
        </el-card>
      </el-col>

      <!-- 支付商户汇总 -->
      <el-col :span="12">
        <el-card class="count-card">
          <template #header>
            <div class="card-header">
              <div>支付商户汇总</div>
              <el-radio-group
                v-model="mchPayVal"
                size="small"
                @change="changeMchPayRadioVal"
              >
                <el-radio-button
                  :label="radio.value"
                  :key="radio.value"
                  v-for="radio in ModRadioList"
                >
                  {{ radio.label }}
                </el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <div
            v-loading="mchPayLoading"
            ref="mchPayLogRef"
            style="width: 100%; height: 400px"
          ></div>
        </el-card>
      </el-col>
    </el-row>
    <el-row :gutter="8" style="margin-top: 8px">
      <!-- 站点收款汇总 -->
      <el-col :span="12">
        <el-card class="count-card">
          <template #header>
            <div class="card-header">
              <div>站点收款汇总</div>
              <el-radio-group
                v-model="stationVal"
                size="small"
                @change="changeStationRadioVal"
              >
                <el-radio-button
                  :label="radio.value"
                  :key="radio.value"
                  v-for="radio in ModRadioList"
                >
                  {{ radio.label }}
                </el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <div
            v-loading="stationLoading"
            ref="stationLogRef"
            style="width: 100%; height: 477px"
          ></div>
        </el-card>
      </el-col>
      <!-- 站点排行榜 -->
      <el-col :span="12">
        <el-card class="count-card">
          <template #header>
            <div class="card-header">
              <div>站点排行榜</div>
              <el-radio-group
                v-model="numVal"
                size="small"
                @change="changeNumRadioVal"
              >
                <el-radio-button
                  :label="radio.value"
                  :key="radio.value"
                  v-for="radio in ModRadioList"
                >
                  {{ radio.label }}
                </el-radio-button>
              </el-radio-group>
            </div>
          </template>

          <cu-table
            :columns="tableCols"
            :data-list="tableData"
            :pagination="false"
            style="width: 100%;"
          >
            <template #left-columns>
              <el-table-column align="center" width="60">
                <template #default="{ $index }">
                  <img src="../assets/images/home_rank_1.png" alt="" v-if="$index == 0" width="25" height="25"/>
                  <img src="../assets/images/home_rank_2.png" alt="" v-else-if="$index == 1" width="25" height="25" />
                  <img src="../assets/images/home_rank_3.png" alt="" v-else-if="$index == 2" width="25" height="25" />
                  <div v-else>{{ $index + 1 }}</div>
                </template>
              </el-table-column>
            </template>
          </cu-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped lang="less">
.count-card {
  :deep(.el-card__header) {
    padding: 10px 20px;
  }
  :deep(.el-card__body) {
    padding: 20px;
  }
  .card-header {
    font-size: 16px;
    font-weight: 600;
    line-height: 30px;
    display: flex;
    justify-content: space-between;
  }
}
</style>
