<template>
  <el-card class="box-card" v-bind='props'>
    <template v-for="(item, index) in items " :key='index' class="line">
      <div v-bind="item" class="lineItem">
        <div class="lineItemTop">{{ item.label }}</div>
        <!-- <div class="lineItemBotton">{{dataList?dataList[item.propName]:""}}</div> -->
        <div class="lineItemBotton">{{ item.precision ? fmtAmt(dataList[item.propName], item.precision) :
        dataList[item.propName] ||
        ""}}</div>
      </div>
    </template>
    <slot></slot>
  </el-card>
</template>
<script lang="ts">
import { defineComponent, PropType, computed } from 'vue'
import { ColumnFace } from '@/components/types/uiFace'
import { formatAmt } from '@/utils/ui/Foundation';
export default defineComponent({
  name: 'cuCard'
})
</script>

<script lang="ts" setup>
const props = defineProps({
  items: {
    type: Array as PropType<ColumnFace<any>[]>,
    default: []
  },
  dataList: {
    type: Object,
    default: {}
  },
})
const fmtAmt = computed(() => (value: number | string, precision: number) => {
  // if(!value && value !== 0){
  //     return '-'
  // }
  // if (typeof value == "number") {
  //   return formatAmt(value, precision)
  // }
  if (typeof value == "number" || typeof value == "string") {
    return formatAmt(Number(value), precision)
  }
  return ''
})
</script>

<style>
.el-card__body {
  display: flex;
}
</style>

<style scoped lang="less">
.box-card {
  margin-top: 10px;
}

.lineItem {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: rgb(135, 97, 97);
  width: 100%;

  .lineItemBotton {
    margin-top: 10px;
  }
}
</style>