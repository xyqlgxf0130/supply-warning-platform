<script lang="ts" setup>
import { onMounted, ref, nextTick, onUnmounted } from "vue";
import { refdata } from "@/hooks/refdata";
import {
  rescueWorkOrderList,
  editRescueWork,
  addRescueWork,
} from "@/api/vip/OneClickRescue";
import { OneClickRescueFace } from "@/interface/vip";
import { handleType } from "@/api/cfg";
import { message, Modal } from "@/utils/ui";
import jsonTool from "@/utils/jsonTool";
import datetool from "@/utils/dateTool";
const txnSearchDate = datetool.dayRange(-1);

const loading = ref(false);
const innerLoading = ref(false);
const pageOptions = refdata.pageOptions();
const innerPageOptions = refdata.pageOptions();
const dlgVisible = ref(false);
const cycleVisible = ref(false);
const tableCols = refdata.columnsRef([
  // {
  //   label: "会员编号",
  //   propName: "vipNo",
  // },
  {
    label: "手机号",
    propName: "mobilePhone",
    copy: true,
  },
  // {
  //   label: "经度",
  //   propName: "lng",
  // },
  // {
  //   label: "纬度",
  //   propName: "lat",
  // },
  {
    label: "详细地址",
    propName: "addr",
    width: "250px",
  },
  // {
  //   label: "状态",
  //   propName: "status",
  //   options: handleType,
  //   // switchProps: {
  //   //   name: 'oneClickRescue:switch',
  //   //   onChange: statusChg,
  //   //   title: (scope: any) => (scope.status == '1' ? '已处理' : '未处理'),
  //   // },
  // },
  // {
  //   label: '备注',
  //   propName: 'memo',
  // },
  // {
  //   label: '创建人',
  //   propName: 'crtName',
  // },
  // {
  //   label: '创建时间',
  //   propName: 'crtTime',
  //   width: '180px',
  // },
  // {
  //   label: '更新人',
  //   propName: 'updName',
  //   width: '120px',
  // },
  {
    label: "申请时间",
    propName: "updTime",
  },
]);
const fieldData = refdata.itemsRef([
  {
    inputProps: {},
    label: "会员编号",
    propName: "vipNo",
    placeholder: "请填写会员编号",
    span: 24,
    rules: [
      {
        required: true,
        message: "请填写会员编号",
      },
    ],
  },
  {
    inputProps: {},
    label: "详细地址",
    propName: "addr",
    placeholder: "请输入详细地址",
    span: 24,
    rules: [
      {
        required: true,
        message: "请输入详细地址",
      },
    ],
  },
  {
    inputProps: {},
    label: "经度",
    propName: "lng",
    placeholder: "请输入经度",
    span: 24,
    rules: [
      {
        required: true,
        message: "请输入经度",
      },
    ],
  },
  {
    inputProps: {},
    label: "纬度",
    propName: "lat",
    placeholder: "请输入纬度",
    span: 24,
    rules: [
      {
        required: true,
        message: "请输入纬度",
      },
    ],
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    placeholder: "请选择状态",
    options: handleType,
    rules: [
      {
        required: true,
        message: "请选择状态",
      },
    ],
    defaultValue: "1",
    span: 24,
  },
  {
    inputProps: {},
    label: "描述",
    propName: "memo",
    placeholder: "请输入描述",
    span: 24,
  },
]);

const searchFiled = refdata.itemsRef([
  {
    inputProps: {},
    label: "会员号",
    propName: "vipNo",
    placeholder: "请输入会员号",
  },
  {
    inputProps: {},
    label: "手机号",
    propName: "mobilePhone",
    placeholder: "请输入手机号",
  },
  {
    inputProps: {},
    label: "详细地址",
    propName: "addr",
    placeholder: "请输入详细地址",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: handleType,
    placeholder: "请选择状态",
    defaultValue: "1",
  },
]);
const fieldFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const tableData = ref([] as OneClickRescueFace[]);
let search = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const form = refdata.formOper();
const isFlag = ref(0);
const sum = ref(0);

// 写一个定时器 每一分钟刷新一次
let timeInterval = ref();
// 重新刷新
function handleRefresh() {
  initRefresh();
  message.success("重新刷新成功");
}
// 禁止刷新
function tabooRefresh() {
  clearInterval(timeInterval.value);
  message.success("禁止刷新成功");
}
// 初始刷新
function initRefresh() {
  timeInterval.value = setInterval(() => {
    isFlag.value = 1;
    getTableData();
  }, 60000);
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await rescueWorkOrderList<OneClickRescueFace>(
    search.value,
    params
  );
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
  initMap();
  if (isFlag.value == 0) {
    sum.value = data.total;
  }
  if (isFlag.value == 1 && sum.value != data.total) {
    let ssu = new window.SpeechSynthesisUtterance();
    ssu.lang = "zh-CN";
    ssu.text = "您有新的救援信息请及时处理";
    window.speechSynthesis.speak(ssu);
    sum.value = data.total;
  } else {
    return;
  }
}

const TMap = (window as any).TMap;
// 初始化地图
const initMap = () => {
  let center = new TMap.LatLng("32.041544", "118.767413");
  let map = new TMap.Map(document.getElementById("amp-container"), {
    center: center, //设置地图中心点坐标
    zoom: 10, //设置地图缩放级别
    viewMode: "2D",
  });
  //地图地点数据
  const markerArr = tableData.value.map((item, key) => {
    return {
      position: new TMap.LatLng(item.lat, item.lng),
    };
  });

  //创建点聚合对象
  const markerCluster = new TMap.MarkerCluster({
    id: "cluster", //图层id
    map: map, //设置点聚合显示在哪个map对象中（创建map的段落省略）
    enableDefaultStyle: true, //使用默认样式
    minimumClusterSize: 2, //最小聚合点数：2个
    geometries: markerArr,
    zoomOnClick: false, //点击聚合数字放大展开
    gridSize: 60, //聚合算法的可聚合距离，即距离小于该值的点会聚合至一起，默认为60，以像素为单位
    averageCenter: false, //每个聚和簇的中心是否应该是聚类中所有标记的平均值
    maxZoom: 8, //采用聚合策略的最大缩放级别，若地图缩放级别大于该值，则不进行聚合，标点将全部被展开
  });

  const infoWindow = new TMap.InfoWindow({
    map: map,
    position: new TMap.LatLng("32.041544", "118.767413"),
    offset: { x: -10, y: -37 }, //设置信息窗相对position偏移像素
  });
  infoWindow.close(); //关闭信息窗

  markerCluster.on("click", function (evt: any) {
    console.log("evt", evt);
    //设置infoWindow
    var mgrName = evt.cluster.geometries[0].properties.mgrName;
    var subBrName = evt.cluster.geometries[0].properties.subBrName;
    var mgrNo = evt.cluster.geometries[0].properties.mgrNo;
    var createTime = evt.cluster.geometries[0].properties.createTime;
    var properties = evt.cluster.center;
    // infoWindow.open(); //打开信息窗
    // infoWindow.setPosition(properties); //设置信息窗位置
    // infoWindow.setContent(
    //   `<div style="width:auto;text-align:left;padding:0 10px;">
    //           <div>机构名称：${subBrName}</div>
    //           <div>客户经理姓名：${mgrName}</div>
    //           <div>客户经理工号：${mgrNo}</div>
    //           <div>创建时间：${createTime}</div>
    //           <div class="btns" style="display: flex; justify-content: center; padding: 0 10px;">
    //               <a href="javascript:;">查看更多</a>
    //           </div>
    //         </div>`
    // ); //设置信息窗内容
  });
};

function searchChange(searchParams: OneClickRescueFace) {
  isFlag.value = 0;
  if (searchParams) {
    // 执行查询
    search.value = searchParams;
    if (!search.value.orgCode) {
      delete search.value.orgCode;
    }
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    search.value = {};
  }
  pageOptions.current = 1;
  innerPageOptions.current = 1;
  getTableData();
}

// 状态切换
function statusChg(row: OneClickRescueFace) {
  editRescueWork(row.id).then(() => {
    getTableData();
    message.success("状态切换成功");
  });
}

// 新增
function add() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}
function handleOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (editForm.value) {
    editForm.value.submitForm(editFormChange);
  }
}
function handleCancel() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  dlgVisible.value = false;
}

// 提交表单数据
function editFormChange(queryParams: OneClickRescueFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  params.downTodayTrans = "1";
  // console.log('params', params);
  // return false;
  if (form.value.operType) {
    addRescueWork(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    // editDeptPayChannel(params).then(res => {
    //   dlgVisible.value = false;
    //   message.success('修改成功');
    //   setTimeout(() => {
    //     getTableData();
    //   }, 1000);
    // });
  }
}

onMounted(async () => {
  await initRefresh();
});

onUnmounted(() => {
  clearInterval(timeInterval.value);
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
    >
      <cu-button
        size="small"
        type="primary"
        @click="add"
        name="oneClickRescue:add"
        >新增</cu-button
      >
      <cu-button size="small" type="success" @click="handleRefresh"
        >重新刷新</cu-button
      >
      <cu-button size="small" type="danger" @click="tabooRefresh"
        >禁止刷新</cu-button
      >
    </cu-action>
    <el-row :gutter="10">
      <el-col :span="12">
        <!-- 地图 -->
        <el-card class="count-card" style="margin-top: 10px">
          <template #header>
            <div class="card-header">
              <div class="header-left">地图</div>
            </div>
          </template>
          <div id="amp-container" style="height: 580px"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <cu-table
          :columns="tableCols"
          :dataList="tableData"
          actionWidth="120px"
          :pagination="pageOptions"
          :loading="loading"
          :defaultExpandAll="true"
          @pagechange="getTableData"
        >
          <template #action="{ scope }">
            <button-grp>
              <cu-button
                v-if="scope.status == '1'"
                @click="statusChg(scope)"
                size="small"
                shape="round"
                name="oneClickRescue:switch"
                iconName="edit"
                color="blue"
                label="处理"
              >
              </cu-button>
            </button-grp>
          </template> </cu-table
      ></el-col>
    </el-row>
    <cu-dialog
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      width="600px"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form :form-items="fieldData" ref="editForm" :span="24"> </cu-form>
    </cu-dialog>
  </div>
</template>

<style lang="less" scoped>
.action-btn {
  margin-right: 10px;

  &:last-child {
    margin-right: 0px;
  }
}
</style>
