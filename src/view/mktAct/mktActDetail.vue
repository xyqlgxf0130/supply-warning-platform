<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue';
import { mktActInfo, mktActDetail } from '@/api/mktAct/mktAct';
import { MktActInfoFace, DetailDataFace } from '@/interface/mktAct';
import { rightsTypes, actStatus, calcTypes, useSubFlagType, useMultiFlagType, giveTypes } from '@/api/cfg';
import { vipInfoFace } from '@/interface/vip';
import { refdata } from '@/hooks/refdata';
import { useRouter, useRoute } from 'vue-router';
import jsonTool from '@/utils/jsonTool';

const loading = ref(false);
const pageOptions = refdata.pageOptions();
// const txnSearchDate = datetool.dayRange(-7);
const tableCols = refdata.columnsRef([
  {
    label: '权益名称',
    propName: 'rightsName',
    width: '150px',
  },
  {
    label: '权益类型',
    propName: 'rightsType',
    options: rightsTypes,
    width: '100px',
  },
  {
    label: '权益状态',
    propName: 'status',
    options: actStatus,
    width: '100px',
  },
  {
    label: '算法',
    propName: 'calcType',
    options: calcTypes,
    width: '100px',
  },
  {
    label: '券使用范围',
    propName: 'useSubFlag',
    options: useSubFlagType,
    width: '120px',
  },
  {
    label: '券使用条件',
    propName: 'useCondition',
    width: '200px',
  },
  {
    label: '前置条件处理',
    propName: 'calcCondition',
    width: '200px',
    overflow: true,
  },
  {
    label: '权益图片',
    propName: 'rightsImg',
    width: '200px',
    // overflow: true,
  },
  {
    label: '开始时间',
    propName: 'useStart',
    width: '180px',
  },
  {
    label: '截止时间',
    propName: 'useExp',
    width: '180px',
  },
  {
    label: '支持使用叠加',
    propName: 'useMultiFlag',
    options: useMultiFlagType,
    width: '100px',
  },

  {
    label: '活动优先级',
    propName: 'usePriority',
    width: '110px',
  },
  {
    label: '赠送有效期标识',
    propName: 'giveType',
    options: giveTypes,
    width: '150px',
  },
  {
    label: '优惠有效期天数',
    propName: 'giveDay',
    width: '150px',
  },
  {
    label: '更新时间',
    propName: 'updTime',
    width: '180px',
  },
  {
    label: '更新人',
    propName: 'updName',
  },
]);
const searchFiled = refdata.itemsRef([
  {
    selectProps: {},
    label: '活动名称',
    propName: 'actId',
    placeholder: '活动名称',
    width: '300px',
    defaultValue: useRoute().query.actId,
  },
]);

const route = useRoute();
const router = useRouter();
const actId = route.query.actId;
const tableData = ref([] as DetailDataFace[]);
let search = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, 'propName');

/**
 * 获取数据相关
 * start
 */
async function getOptions() {
  //获取活动表
  const options = await mktActInfo<MktActInfoFace>({}, { page: 1, pageSize: 99 });
  let searchActIdItem = searchFormItems.actId;
  searchActIdItem.options = options.rows.map(item => {
    return {
      label: item.actName,
      value: item.actId,
    };
  });
}

async function getTableData() {
  loading.value = true;
  if (actId) {
    search.value.actId = actId;
  }
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await mktActDetail<DetailDataFace>(search.value, params);
  tableData.value = data.rows;
  // console.log("data.rows", data.rows)
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: vipInfoFace) {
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
  getTableData();
}

// 添加
function add() {
  router.push({
    path: '/add-mkt-act-detail',
    query: {
      actId: actId,
    },
  });
}

//修改
async function edit(row: DetailDataFace) {
  router.push({
    path: '/add-mkt-act-detail',
    query: {
      id: row.id,
    },
  });
}

onMounted(() => {
  getTableData();
  getOptions();
});
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange" ref="searchForm">
      <cu-button name="mktActDetail:add" type="primary" @click="add"> 新 增 </cu-button>
    </cu-action>
    <cu-table :columns="tableCols" actionWidth="120px" :dataList="tableData" :pagination="pageOptions" :loading="loading" :defaultExpandAll="true" @pagechange="getTableData">
      <template #action="{ scope }">
        <button-grp>
          <cu-button @click="edit(scope)" size="small" shape="round" name="mktActDetail:edit" iconName="edit" color="blue"> </cu-button>
          <!-- <cu-button
              @click="del(scope)"
              size="small"
              shape="round"
              name="transType:del"
              iconName="del"
              color="red"
            >
            </cu-button> -->
        </button-grp>
      </template>
    </cu-table>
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
