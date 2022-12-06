<template>
    <el-form-item v-if="dynamicShow" :label="formItem.label" :prop="formItem.propName" :rules="dynamicRules"
        :label-width="formItem.labelWidth">
        <cu-tag v-if="formItem.tagProps" v-bind="formItem.tagProps" :options="formItem.options"
            :style="{ width: formItem.width }" :placeholder="formItem.placeholder" :size="formItem.size"
            :value="formVal[formItem.propName]" :disabled="getDisabled" :clearable="formItem.allowClear"
            @change="formItem.onChange" />
        <!-- <el-input 
                type="text" 
                v-if="formItem.type === 'text'"
                :style="{width:formItem.width}"
                v-bind="formItem"
                :placeholder="formItem.placeholder"
                :size="formItem.size"
                v-model="formVal[formItem.propName]"
                :disabled="getDisabled"
                :clearable="formItem.allowClear"
                @change="formItem.change"
            />
            <el-input
                v-if="formItem.type === 'textarea'"
                    v-model="formVal[formItem.propName]"
                :rows="formItem.textRows?formItem.textRows:2"
                type="textarea"
                :placeholder="formItem.placeholder"
            />
            <el-input 
                type="password" 
                v-if="formItem.type === 'password'"
                :placeholder="formItem.placeholder"
                :disabled="getDisabled"
                :size="formItem.size"
                :clearable="formItem.allowClear"
                v-model="formVal[formItem.propName]"
                @change="formItem.change"
            /> -->
        <el-input-number v-else-if="formItem.numberProps" v-bind="formItem.numberProps" :size="formItem.size"
            controls-position="right" :placeholder="formItem.placeholder" :disabled="getDisabled"
            :style="{ 'width': props.inline ? (formItem.width || '120px') : 'atuo', }"
            :precision="formItem.numberPops?.precision || formItem.precision" :clearable="formItem.allowClear"
            v-model="formVal[formItem.propName]" @change="formItem.onChange" />
        <el-select v-else-if="formItem.selectProps" v-bind="formItem.selectProps" :size="formItem.size"
            :placeholder="formItem.placeholder" :disabled="getDisabled" :clearable="formItem.allowClear" filterable
            :style="{ 'width': props.inline ? (formItem.width || '150px') : 'atuo', }" v-model="formVal[formItem.propName]"
            @change="formItem.onChange">
            <el-option v-for="option in formItem.options" :value="option.value" :label="option.label" />
        </el-select>
        <el-cascader v-else-if="formItem.cascaderProps" v-bind="formItem.cascaderProps" :size="formItem.size"
            :placeholder="formItem.placeholder" :options="formItem.options" :props="formItem.cascaderProps"
            :disabled="getDisabled" :clearable="formItem.allowClear" filterable
            :style="{ 'width': formItem.width || '100px', }" v-model="formVal[formItem.propName]"
            @change="formItem.onChange" />
        <org-select v-else-if="formItem.orgSelect" v-bind="formItem" v-model="formVal[formItem.propName]"
            :clearable="formItem.allowClear" @change="formItem.onChange" @select="formItem.onChange" />
        <mer-select v-else-if="formItem.merSelect" v-bind="formItem" v-model="formVal[formItem.propName]"
            :clearable="formItem.allowClear" @change="formItem.onChange" />
        <cu-upload v-else-if="formItem.uploadProps" v-bind="formItem.uploadProps" v-model="formVal[formItem.propName]"
            @change="formItem.onChange" :disabled="getDisabled"/>
        <el-radio-group v-else-if="formItem.radioBtn" v-bind="formItem.radioProps" v-model="formVal[formItem.propName]"
            :size="formItem.size" :disabled="getDisabled" :clearable="formItem.allowClear" @change="formItem.onChange">
            <el-radio-button v-for="option in formItem.options" :label="option.value">
                {{ option.label }}
            </el-radio-button>
        </el-radio-group>
        <el-checkbox-group v-else-if="formItem.checkGrpProps" v-bind="formItem.checkGrpProps"
            v-model="formVal[formItem.propName]" :size="formItem.size" :disabled="getDisabled"
            :clearable="formItem.allowClear" @change="formItem.onChange">
            <el-checkbox v-for="option in formItem.options" :label="option.value">
                {{ option.label }}
            </el-checkbox>
        </el-checkbox-group>
        <el-date-picker v-else-if="formItem.datePicker?.showTime && formItem.datePicker?.isRange "
             v-bind="formItem.datePicker"
            v-model="formVal[formItem.propName]" :size="formItem.size" :disabled="getDisabled"
            :type="formItem.datePicker.isRange ? 'datetimerange' : 'datetime'" value-format="YYYY-MM-DD HH:mm:ss"
            :default-time="formItem.datePicker.isRange ? defaultTime2 : defaultTime1 "
            :rangeSeparator="formItem.rangeSeparator" start-placeholder="开始时间" end-placeholder="结束时间"
            :placeholder="formItem.datePicker?.isRange ? '选择时间' : formItem.placeholder" @change="dateChange" />
        <el-date-picker v-else-if="formItem.datePicker?.showTime" v-bind="formItem.datePicker"
            v-model="formVal[formItem.propName]" :size="formItem.size" :disabled="getDisabled"
            type = 'datetime' value-format="YYYY-MM-DD HH:mm:ss"
            :default-time="defaultTime1"
            :placeholder="formItem.datePicker?.isRange ? '选择时间' : formItem.placeholder" @change="dateChange" />
        <el-date-picker v-else-if="formItem.datePicker" v-bind="formItem.datePicker"
            v-model="formVal[formItem.propName]" :size="formItem.size" :disabled="getDisabled"
            :type="formItem.datePicker.isRange ? 'daterange' : 'date'" value-format="YYYY-MM-DD"
            :rangeSeparator="formItem.rangeSeparator" start-placeholder="开始日期" end-placeholder="结束日期"
            :placeholder="formItem.datePicker.isRange ? '选择日期' : formItem.placeholder" @change="dateChange" />
        <el-time-picker v-else-if="formItem.timePicker" v-bind="formItem.timePicker"
            v-model="formVal[formItem.propName]" :size="formItem.size" :disabled="getDisabled"
            :is-range="formItem.timePicker.isRange" value-format="hh:ii:ss"
            :start-placeholder="(formItem.placeholder?.length) ? formItem.placeholder[0] : '开始时间'"
            :end-placeholder="(formItem.placeholder?.length) ? formItem.placeholder[1] : '结束时间'"
            :placeholder="formItem.timePicker.isRange ? '选择时间' : formItem.placeholder" @change="formItem.onChange" />
        <el-input v-else v-bind="formItem.inputProps"
            :style="{ 'width': props.inline ? (formItem.width || '180px') : 'atuo', }" :placeholder="formItem.placeholder"
            :size="formItem.size" v-model="formVal[formItem.propName]" :disabled="getDisabled"
            :clearable="formItem.allowClear" @change="formItem.onChange" />
    </el-form-item>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
    formItem: {
        type: Object,
        default: {}
    },
    formVal: {
        type: Object,
        default: {}
    },
    inline: {
        type: Boolean,
        default: false,
    }
})
const dynamicRules = computed(() => {
    if (typeof props.formItem.rules == "function") {
        return props.formItem.rules(props.formVal)
    }
    return props.formItem.rules
})
const dynamicShow = computed(() => {
    let { visible } = props.formItem
    if (visible === undefined) return true
    else if (typeof visible === "function") {
        return visible(props.formVal)
    }
    return visible
})

const getDisabled = computed(() => {
    let { disabled } = props.formItem
    if (typeof disabled === "function") {
        return disabled(props.formVal)
    }
    return disabled
})

const defaultTime2: [Date, Date] = [
    new Date(2000, 1, 1, 0, 0, 0),
    new Date(2000, 2, 1, 23, 59, 59),
]

const defaultTime1 = [
    new Date(2000, 1, 1, 0, 0, 0),
]

//  console.log(props.formItem.propName,props.formVal[props.formItem.propName])

function dateChange(curDate: any) {
    console.log('datechange', curDate, '===>', curDate?.length)
    if(!props.formItem.propNames) return
    if (curDate?.length ) {
        props.formVal[props.formItem.propNames.start] = curDate[0]
        props.formVal[props.formItem.propNames.end] = curDate[1]
    } else {
        props.formVal[props.formItem.propNames.start] = null
        props.formVal[props.formItem.propNames.end] = null
    }
}
</script>

<style scoped>

</style>