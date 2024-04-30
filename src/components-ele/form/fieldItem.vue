<template>
  <el-form-item
    v-if="dynamicShow"
    :label="formItem.label"
    :prop="formItem.propName"
    :rules="dynamicRules"
    :label-width="formItem.labelWidth"
  >
    <cu-tag
      v-if="formItem.tagProps"
      v-bind="formItem.tagProps"
      :options="formItem.options"
      :style="{ width: formItem.width }"
      :placeholder="formItem.placeholder"
      :size="formItem.size"
      :value="formVal[formItem.propName]"
      :disabled="getDisabled"
      :clearable="formItem.allowClear"
      @change="formItem.onChange"
    />
    <el-input
      v-if="formItem.type === 'textarea'"
      v-model="formVal[formItem.propName]"
      :rows="formItem.textRows ? formItem.textRows : 2"
      type="textarea"
      :placeholder="formItem.placeholder"
      :disabled="getDisabled"
    />
    <el-input-number
      v-else-if="formItem.numberProps"
      v-bind="formItem.numberProps"
      :size="formItem.size"
      controls-position="right"
      :placeholder="formItem.placeholder"
      :disabled="getDisabled"
      :style="{ width: props.inline ? formItem.width || '120px' : 'atuo' }"
      :precision="formItem.numberPops?.precision || formItem.precision"
      :clearable="formItem.allowClear"
      v-model="formVal[formItem.propName]"
      @change="formItem.onChange"
    />
    <el-select
      v-else-if="formItem.selectProps"
      v-bind="formItem.selectProps"
      :size="formItem.size"
      :placeholder="formItem.placeholder"
      :disabled="getDisabled"
      :clearable="formItem.allowClear"
      filterable
      remote
      :remote-method="formItem.remoteMethod"
      :style="{ width: props.inline ? formItem.width || '150px' : '280px' }"
      v-model="formVal[formItem.propName]"
      @change="formItem.onChange"
    >
      <el-option
        v-for="option in formItem.options"
        :value="option.value"
        :label="option.label"
      >
        <span style="float: left" v-if="formItem.showSpecs">{{
          option.label
        }}</span>
        <span
          v-if="formItem.showSpecs"
          style="
            margin-left: 20px;
            float: right;
            color: var(--el-text-color-secondary);
            font-size: 13px;
          "
          >{{ option.flag }}</span
        >
      </el-option>
    </el-select>
    <el-cascader
      v-else-if="formItem.cascaderProps"
      v-bind="formItem.cascaderProps"
      :size="formItem.size"
      :placeholder="formItem.placeholder"
      :options="formItem.options"
      :props="formItem.cascaderProps"
      :disabled="getDisabled"
      :clearable="formItem.allowClear"
      filterable
      :style="{ width: formItem.width || '200px' }"
      v-model="formVal[formItem.propName]"
      @change="formItem.onChange"
    />
    <org-select
      v-else-if="formItem.orgSelect"
      v-bind="formItem"
      v-model="formVal[formItem.propName]"
      :clearable="formItem.allowClear"
      @change="formItem.onChange"
      @select="formItem.onChange"
    />
    <department-select
      v-else-if="formItem.departmentSelect"
      v-bind="formItem"
      v-model="formVal[formItem.propName]"
      :clearable="formItem.allowClear"
      @change="formItem.onChange"
      @select="formItem.onChange"
    />
    <mer-select
      v-else-if="formItem.merSelect"
      v-bind="formItem"
      v-model="formVal[formItem.propName]"
      :clearable="formItem.allowClear"
      @change="formItem.onChange"
    />
    <cu-upload
      v-else-if="formItem.uploadProps"
      v-bind="formItem.uploadProps"
      v-model:value="formVal[formItem.propName]"
      @change="formItem.onChange"
      :disabled="getDisabled"
    />
    <el-radio-group
      v-else-if="formItem.radioBtn"
      v-bind="formItem.radioProps"
      v-model="formVal[formItem.propName]"
      :size="formItem.size"
      :disabled="getDisabled"
      :clearable="formItem.allowClear"
      @change="formItem.onChange"
    >
      <el-radio-button v-for="option in formItem.options" :label="option.value">
        {{ option.label }}
      </el-radio-button>
    </el-radio-group>
    <cu-image
      v-else-if="formItem.imgList"
      v-bind="formItem.imgList"
      :previewSrc="formVal[formItem.propName]"
      @change="formItem.onChange"
    />
    <el-checkbox-group
      v-else-if="formItem.checkGrpProps"
      v-bind="formItem.checkGrpProps"
      v-model="formVal[formItem.propName]"
      :size="formItem.size"
      :disabled="getDisabled"
      :clearable="formItem.allowClear"
      @change="formItem.onChange"
    >
      <el-checkbox v-for="option in formItem.options" :label="option.value">
        {{ option.label }}
      </el-checkbox>
    </el-checkbox-group>
    <el-date-picker
      v-else-if="formItem.datePicker?.showTime && formItem.datePicker?.isRange"
      v-bind="formItem.datePicker"
      v-model="formVal[formItem.propName]"
      :size="formItem.size"
      :disabled="getDisabled"
      :type="formItem.datePicker.isRange ? 'datetimerange' : 'datetime'"
      :value-format="
        formItem.disabledDate ? 'YYYY-MM-DD HH:mm' : 'YYYY-MM-DD HH:mm:ss'
      "
      :default-time="formItem.datePicker.isRange ? defaultTime2 : defaultTime1"
      :rangeSeparator="formItem.rangeSeparator"
      start-placeholder="开始时间"
      end-placeholder="结束时间"
      :placeholder="
        formItem.datePicker?.isRange ? '选择时间' : formItem.placeholder
      "
      @change="dateChange"
      :disabled-date="formItem.disabledDate ? disabledDate1 : disabledDate2"
      :disabled-hours="disabledHours"
      :disabled-minutes="disabledMinutes"
    />
    <el-date-picker
      v-else-if="formItem.datePicker?.showTime"
      v-bind="formItem.datePicker"
      v-model="formVal[formItem.propName]"
      :size="formItem.size"
      :disabled="getDisabled"
      type="datetime"
      value-format="YYYY-MM-DD HH:mm:ss"
      :default-time="defaultTime1"
      :placeholder="
        formItem.datePicker?.isRange ? '选择时间' : formItem.placeholder
      "
      @change="dateChange"
    />
    <el-date-picker
      v-else-if="formItem.datePicker"
      v-bind="formItem.datePicker"
      v-model="formVal[formItem.propName]"
      :size="formItem.size"
      :disabled="getDisabled"
      :type="
        formItem.datePicker.isMonth
          ? formItem.datePicker.isMonth
          : formItem.datePicker.isRange
          ? 'daterange'
          : 'date'
      "
      :value-format="formItem.datePicker.isMonth ? 'YYYY-MM' : 'YYYY-MM-DD'"
      :rangeSeparator="formItem.rangeSeparator"
      start-placeholder="开始日期"
      end-placeholder="结束日期"
      :placeholder="
        formItem.datePicker.isRange ? '选择日期' : formItem.placeholder
      "
      @change="dateChange"
    />
    <el-time-picker
      v-else-if="formItem.timePicker"
      v-bind="formItem.timePicker"
      v-model="formVal[formItem.propName]"
      :size="formItem.size"
      :disabled="getDisabled"
      :is-range="formItem.timePicker.isRange"
      value-format="hh:ii:ss"
      :start-placeholder="
        formItem.placeholder?.length ? formItem.placeholder[0] : '开始时间'
      "
      :end-placeholder="
        formItem.placeholder?.length ? formItem.placeholder[1] : '结束时间'
      "
      :placeholder="
        formItem.timePicker.isRange ? '选择时间' : formItem.placeholder
      "
      @change="formItem.onChange"
    />
    <el-date-picker
      v-else-if="formItem.monthPicker"
      v-bind="formItem.monthPicker"
      v-model="formVal[formItem.propName]"
      :size="formItem.size"
      :disabled="getDisabled"
      :type="formItem.monthPicker.isRange ? 'monthrange' : 'month'"
      value-format="YYYY-MM"
      :rangeSeparator="formItem.rangeSeparator"
      start-placeholder="开始日期"
      end-placeholder="结束日期"
      :placeholder="
        formItem.monthPicker.isRange ? '选择日期' : formItem.placeholder
      "
      @change="formItem.onChange"
    />
    <el-autocomplete
      v-else-if="formItem.autoProps"
      :options="formItem.options"
      v-model="formVal[formItem.propName]"
      :fetch-suggestions="querySearch"
      clearable
      value-key="label"
      :placeholder="formItem.placeholder"
      @select="formItem.onSelect"
    />
    <!-- <el-input v-else-if="formItem.inputAreaProps" v-bind="formItem.inputAreaProps" :style="{ width: props.inline ? formItem.width || '180px' : 'atuo' }" :placeholder="formItem.placeholder" :size="formItem.size" v-model="formVal[formItem.propName]" :disabled="getDisabled" :clearable="formItem.allowClear"/> -->
    <el-divider v-else-if="formItem.divider" />
    <el-tag
      v-else-if="formItem.tags"
      style="margin: 5px 5px 0 0"
      v-for="tag in formItem.options"
      :key="tag"
      closable
      :disable-transitions="false"
      @close="formItem.onClose(tag, formItem.options)"
    >
      {{ tag.label }}
    </el-tag>
    <icon-popup
      v-else-if="formItem.iconPopup"
      v-bind="formItem"
      v-model="formVal[formItem.propName]"
      :placeholder="formItem.placeholder"
    />
    <el-input
      v-else
      :type="formItem.type ? formItem.type : 'text'"
      :maxlength="formItem.maxlength"
      :minlength="formItem.minlength"
      v-bind="formItem.inputProps"
      :style="{ width: props.inline ? formItem.width || '180px' : 'atuo' }"
      :placeholder="formItem.placeholder"
      :size="formItem.size"
      v-model="formVal[formItem.propName]"
      :disabled="getDisabled"
      :clearable="formItem.allowClear"
      @change="formItem.onChange"
    >
      <template #prepend v-if="formItem.prepend">{{
        formItem.prependTitle
      }}</template>
      <template #suffix v-if="formItem.pop">
        <el-tooltip class="box-item" effect="dark" placement="right">
          <template #content>
            <div v-for="(item, index) in PlateInfo" :key="index">
              {{ item.value }} - {{ item.label }}
            </div>
          </template>
          <template #default>
            <el-icon size="18">
              <Warning />
            </el-icon>
          </template>
        </el-tooltip>
      </template>
    </el-input>
  </el-form-item>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { PlateInfo } from "@/api/cfg";

const props = defineProps({
  formItem: {
    type: Object,
    default: {},
  },
  formVal: {
    type: Object,
    default: {},
  },
  inline: {
    type: Boolean,
    default: false,
  },
});
const dynamicRules = computed(() => {
  if (typeof props.formItem.rules == "function") {
    return props.formItem.rules(props.formVal);
  }
  return props.formItem.rules;
});
const dynamicShow = computed(() => {
  let { visible } = props.formItem;
  if (visible === undefined) return true;
  else if (typeof visible === "function") {
    return visible(props.formVal);
  }
  return visible;
});

const getDisabled = computed(() => {
  let { disabled } = props.formItem;
  if (typeof disabled === "function") {
    return disabled(props.formVal);
  }
  return disabled;
});

const defaultTime2: [Date, Date] = [
  new Date(2000, 1, 1, 0, 0, 0),
  new Date(2000, 2, 1, 23, 59, 59),
];

const defaultTime1 = [new Date(2000, 1, 1, 0, 0, 0)];

//  console.log(props.formItem.propName,props.formVal[props.formItem.propName])
function dateChange(curDate: any) {
  console.log("datechange", curDate, "===>", curDate?.length);
  if (!props.formItem.propNames) return;
  if (curDate?.length) {
    props.formVal[props.formItem.propNames.start] = curDate[0];
    props.formVal[props.formItem.propNames.end] = curDate[1];
  } else {
    props.formVal[props.formItem.propNames.start] = null;
    props.formVal[props.formItem.propNames.end] = null;
  }
}

function disabledDate1(time: any) {
  const now = new Date();
  return (
    time.getTime() > now.getTime() || time.getTime() < now.getTime() - 259200000
  );
}
function disabledDate2() {
  return;
}

/* 限制时 */
const disabledHours = () => {
  console.log("2222", props.formVal[props.formItem.propNames]);

  const arrs = [];
  for (let i = 0; i < 24; i++) {
    // 限制之前 < 之后 > ，下面同理
    if (new Date().getHours() <= i) continue;
    arrs.push(i);
  }
  return arrs;
};

const querySearch = (queryString: string, cb: any) => {
  const results = queryString
    ? props.formItem.options.filter(createFilter(queryString))
    : props.formItem.options;
  cb(results);
};

const createFilter = (queryString: string) => {
  return (restaurant: any) => {
    return (
      restaurant.label.toLowerCase().indexOf(queryString.toLowerCase()) === 0
    );
  };
};

/* 限制分 */
const disabledMinutes = () => {
  const arrs = [];
  for (let i = 0; i < 60; i++) {
    if (new Date().getMinutes() <= i) continue;
    arrs.push(i);
  }
  return arrs;
};
</script>

<style scoped></style>
