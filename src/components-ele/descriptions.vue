<template>
  <el-descriptions border v-bind="props" :style="{ 'max-width': props.maxWidth }" :title="title">
    <template v-for="(item, index) in descItems" :key="index">
      <el-descriptions-item v-bind="item" :width="columnWidth" :span="item.span || 1"  v-if="item.visible">
        <template #label>
          <div class="cell-item">
            <svg-icon style="margin-right: 6px" v-if="item.iconName" :name="item.iconName" />
            {{ item.label }}
          </div>
        </template>
        <cu-tag v-if="item.options" :options="item.options" :value="itemValues[item.propName]"></cu-tag>
        <span v-else-if="item.precision">
          {{ itemValues[item.propName]?.toFixed(item.precision) }}
        </span>
        <!-- <span v-else-if="item.amount ">
                    {{(itemValues[item.propName]).toFixed(2)}}
                </span> -->
        <div v-else-if="item.imageProps">
          <cu-image v-if="typeof itemValues[item.propName] == 'string'" :src="itemValues[item.propName]" :preview="item.preview" />
          <cu-image v-else :previewSrc="itemValues[item.propName]" :preview="item.preview" />
        </div>
        <div v-else-if="item.overflow">
          <cu-tip :value="itemValues[item.propName]" />
        </div>
        <div v-else-if="item.copy">
          <cu-tip :value="itemValues[item.propName]" :length="0" />
        </div>
        <span v-else-if="item.propShow && item.propShow.length > 0">
          <template v-for="(name, index) in item.propShow" :key="index">
            <template v-if="index > 0">{{ ' / ' }}</template
            >{{ itemValues[name] }}
          </template>
        </span>
        <template v-else>
          {{ itemValues[item.propName] }}
        </template>
        <template v-if="item.propCode">
          <span style="color: var(--el-text-color-secondary); font-size: 13px"> 【{{ itemValues[item.propCode] }}】 </span>
        </template>
        <slot :name="item.slot" />
      </el-descriptions-item>
    </template>
  </el-descriptions>
</template>
<script lang="ts">
import { computed, defineComponent, ref, PropType,onMounted } from 'vue';
import { ColumnFace, SizeType, AlignType } from '@/components/types/uiFace';
export default defineComponent({
  name: 'cuDescriptions',
});
</script>

<script lang="ts" setup>
const props = defineProps({
  value: {
    type: Object,
  },
  items: {
    type: Array as PropType<ColumnFace<any>[]>,
    default: [],
  },
  title: {
    type: String,
    default: ""
  },
  column: {
    type: Number,
    default: 2,
  },
  /** 颜色 */
  size: {
    type: String,
    default: 'default',
  },
  align: {
    type: String as PropType<AlignType>,
    default: 'left',
  },
  maxWidth: {
    type: String,
  },
  columnWidth: {
    type: String,
    default: '150px',
  },
  // labelWidth: {
  //   type: String,
  //   default: '60px'
  // },
});

//const text=ref('CU示例')
const color = ref();
const itemValues = computed(() => {
  let tmp = {};
  if (props.value) return props.value;
  return tmp;
});

const descItems = computed(() => {
  // console.log('props.items-1',props.items)
  props.items.forEach((item, index) => {
    item.align = item.align || props.align;
    // if(!item.visible){
    //   props.items.splice(index)
    // }
    item.visible = dynamicShow(item)
  });
  // console.log('props.items-2',props.items)
  return props.items;
});

function dynamicShow(item:any){
  let { visible } =item;
    if (visible === undefined) return true;
      else if (typeof visible === 'function') {
      return visible(props.value);
    }
    return visible;
}

// const labelStyle=computed(()=>{
//     return {width:props.labelWidth}
// })
</script>

<style scoped lang="less">
.cell-item {
  display: flex;
  align-items: center;
}
.margin-top {
  margin-top: 20px;
}
</style>
