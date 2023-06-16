<template>
  <el-form label-width="100px">
    <el-row v-if="form.operType">
      <el-button type="primary" @click="addRow">
        <el-icon>
          <Plus />
        </el-icon>
      </el-button>
    </el-row>
    <el-row v-for="(item, index) in editFormData" :key="index" style="margin-top: 10px;">
      <el-descriptions
        class="margin-top"
        :column="2"
        border
        style="width: 90%;"
        width="200px"
      >
        <el-descriptions-item label="规格" :span="2" width="100px">
          <el-select v-model="item.specsId" class="m-2" placeholder="规格">
            <el-option
              v-for="site in props.specs"
              :key="site.value"
              :label="site.label"
              :value="site.value"
            />
          </el-select>
        </el-descriptions-item>
        <el-descriptions-item label="售卖价">
          <el-input v-model="item.salePrice" placeholder="售卖价"></el-input>
        </el-descriptions-item>
        <el-descriptions-item label="进货价">
          <el-input v-model="item.purchasPrice" placeholder="进货价"></el-input>
        </el-descriptions-item>
        <el-descriptions-item label="购买上限">
          <el-input
            v-model="item.buyLimitMax"
            placeholder="购买上限"
          ></el-input>
        </el-descriptions-item>
        <el-descriptions-item label="购买下限">
          <el-input
            v-model="item.buyLimitMin"
            placeholder="购买下限"
          ></el-input>
        </el-descriptions-item>
        <el-descriptions-item label="商品简介">
          <rich-Editor v-model="item.productDetail" :height="400"></rich-Editor>
        </el-descriptions-item>
      </el-descriptions>
      <el-button type="danger" @click="deleteRow(index)" style="margin-left: 10px;" v-if="form.operType">
        <el-icon>
          <Delete />
        </el-icon>
      </el-button>
    </el-row>
  </el-form>
</template>
  
<script lang="ts">
import { computed, defineComponent, ref, PropType } from "vue";
import richEditor from '@/components/editorTiny.vue';
export default defineComponent({
  name: "Goods",
});
</script>

<script lang="ts" setup>
const props = defineProps({
  editFormData: {
    type: Array as any,
    default: [],
  },
  form: {
    type: Object,
    default: {},
  },
  specs: {
    type: Object,
    default: [],
  }
});

// 点击加号按钮的事件处理函数
function addRow() {
  props.editFormData.push({
    specsId: "",
    salePrice: "",
    purchasPrice: "",
    buyLimitMax: "",
    buyLimitMin: "0",
    productDetail: "",
  });
}

function deleteRow(index:any) {
  // 从editFormData.specData数组中删除指定行的对象
  props.editFormData.splice(index, 1);
}

const emits = defineEmits(['edit-form-data']);
emits('edit-form-data', props.editFormData);
</script>