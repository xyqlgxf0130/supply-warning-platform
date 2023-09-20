<template>
  <div class="cardBox">
    <div v-for="o in dataList" :key="o.id" class="cardItem">
      <el-card
        v-for="(i, index) in itemsCol"
        :key="index"
        :body-style="{
          padding: '0px',
          background: o.printMethod == 'print' ? '#98F5FF' : '#FFEC8B',
        }"
      >
        <div style="padding: 14px">
          <span>
            <span style="font-weight: bold;">{{ i.label }}：</span>
            <span
              >{{ o[i.propName]
              }}<span v-if="i.propCode">【{{ o[i.propCode] }}】</span></span
            >
          </span>
        </div>
      </el-card>
      <div
        style="padding: 0 0 10px 14px"
        :style="{
          background: o.printMethod == 'print' ? '#98F5FF' : '#FFEC8B',
        }"
      >
        <cu-button
          @click="edit(o)"
          size="small"
          shape="round"
          name="printDevice:edit"
          iconName="edit"
          color="blue"
        >
        </cu-button>
        <cu-button
          @click="del(o)"
          size="small"
          shape="round"
          name="printDevice:del"
          iconName="del"
          color="red"
        >
        </cu-button>
      </div>
    </div>
  </div>
  <div class="pagination" v-if="pagination">
    <el-pagination
      background
      small
      v-model:currentPage="pagination.current"
      v-model:page-size="pagination.pageSize"
      :total="pagination.total"
      :page-sizes="pagination.pageSizes"
      :layout="pagination.layout"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>
<script lang="ts">
import { computed, defineComponent, PropType, ref } from "vue";
export default defineComponent({
  name: "cuCardList",
});
</script>

<script lang="ts" setup>
import { PaginationFace } from "@/components/types/uiFace";

const props = defineProps({
  dataList: {
    type: Array as any,
    default: [],
  },
  pagination: {
    type: Object as PropType<PaginationFace> | null,
    default: {
      pageSizes: [10, 20, 30, 50],
      total: 0,
      page: 1,
      pageSize: 10,
      layout: "total,sizes,prev,pager,next",
    },
  },
  itemsCol: {
    type: Array as any,
    default: [],
  },
});

const emit = defineEmits(["pagechange","editCard","delCard"]);

const handleCurrentChange = () => {
  emit("pagechange", props.pagination);
};
const handleSizeChange = () => {
  emit("pagechange", props.pagination);
};
const edit = (o:any) => {
  emit("editCard", o);
};
const del = (o:any) => {
  emit("delCard", o);
};
</script>

<style scoped lang="less">
.pagination {
  display: flex;
  justify-content: right;
  padding: 5px 0;
  text-align: right;
  background-color: #ffffff;
}

.cardBox {
  margin-top: 10px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  grid-gap: 20px;
}

:deep(.el-card) {
  border: none;
  box-shadow: none;
  border-radius: 0;
}

:deep(.el-card__body) {
  display: flex;
  flex-direction: column;
}
</style>