<template>
    <div>
        <el-form :model="form" 
            :inline="inline" 
            :label-position="labelPosition"
            :label-width="labelWidth" ref="formRef">
            <!-- <div style="{ border-top: 1px solid blue;}">xxx</div> -->
            <el-row :gutter="2" style="{border: 10px solid red;}">
            <!-- <el-col :span="formItem.span"  > -->
                <el-col v-if="props.inline" >
                    <template v-for="(item, index) in formItems" :span="item.span" >
                        <template  v-if="item.titleProps" ><br v-if = "index>0" />
                             <el-form-item><cu-tag>{{item.label}}</cu-tag></el-form-item>
                        </template>
                        <el-form-item v-else-if="item.slot" > 
                            <slot  :name="item.slot" ></slot>
                        </el-form-item>  
                        <fieldItemVue v-else :formItem="item" :formVal="form" :inline='true'/>
                    </template>
                     <slot></slot>
                </el-col>
                <el-col v-else v-for="item in formItems" :span="item.span || props.span" >
                    <template v-if="item.dividerProps">
                        <cu-divider>{{item.label}}</cu-divider>
                    </template>
                    <el-form-item v-else-if="item.slot" > 
                            <slot  :name="item.slot" ></slot>
                        </el-form-item> 
                    <!-- <slot v-else-if="item.slot" :name="item.slot" ></slot> -->
                    <fieldItemVue v-else :formItem="item" :formVal="form"/>
                </el-col>
                <el-col v-show='showMore' >
                    <template v-for="item in moreItems" v-if="moreItems">
                        <fieldItemVue  :formItem="item" :formVal="form"/>
                    </template>
                </el-col>
            </el-row>
        </el-form>
    </div>
</template>

<script lang="ts">
import { computed, defineComponent, PropType,reactive,ref } from 'vue'
import { FormInstance, inputEmits } from 'element-plus';
export default defineComponent({
  name:'cuForm'
})
</script>
<script setup lang="ts">
import fieldItemVue from './fieldItem.vue';
import { FormItemFace } from "@/components/types/uiFace"
    const form = reactive({} as {[key:string] : any })
    const formRef= ref<FormInstance>()
    const props = defineProps({
        formItems:{
            type:Array as PropType<FormItemFace[]>,
            default:[
                {
                    label:"字段1",
                    labelWidth:60,
                    type:'text',
                    propName:"field1",
                    placeholder:"请输入文本",
                    defaultValue:'',
                    span:12,
                    rules: [
                                {
                                required: true,
                                message: '必填',
                                trigger: 'blur',
                                }
                            ],
                    
                },
                {
                    label:"字段2",
                    type:'number',
                    propName:"field2",
                    placeholder:"请输入数字",
                    defaultValue:1,
                    labelWidth:60,
                    span:12,
                    rules: [
                                {
                                required: true,
                                message: '必填',
                                trigger: 'blur',
                                }
                            ]
                },
                {
                    label:"字段3",
                    type:'password',
                    propName:"field3",
                    placeholder:"请输入密码",
                    defaultValue:'123',
                    labelWidth:60,
                    span:12,
                    rules: [
                                {
                                required: true,
                                message: '必填',
                                trigger: 'blur',
                                }
                            ]
                },
                 {
                    label:"字段4",
                    type:'select',
                    propName:"field4",
                    placeholder:"请选择",
                    defaultValue:['1'],
                    multiple:true,
                    labelWidth:60,
                    span:12,
                    options:[
                        {label:"选择1",value:"1"},
                        {label:"选择2",value:"2"},
                        {label:"选择3",value:"3"},
                        {label:"选择4",value:"4"},
                    ]
                    
                },
                 {
                    label:"字段5",
                    type:'radio',
                    propName:"field5",
                    placeholder:"请选择",
                    defaultValue:'1',
                    labelWidth:60,
                    span:12,
                    options:[
                        {label:"选择1",value:"1"},
                        {label:"选择2",value:"2"},
                        {label:"选择3",value:"3"},
                        {label:"选择4",value:"4"},
                    ]
                    
                },
                {
                    label:"字段6",
                    type:'checkbox',
                    propName:"field6",
                    placeholder:"请选择",
                    defaultValue:['1'],
                    labelWidth:60,
                    span:12,
                    options:[
                        {label:"选择1",value:"1"},
                        {label:"选择2",value:"2"},
                        {label:"选择3",value:"3"},
                        {label:"选择4",value:"4"},
                    ]
                    
                },
                {
                    label:"字段7",
                    type:'cascader',
                    propName:"field7",
                    placeholder:"请选择",
                    defaultValue:["1","2","3"],
                    labelWidth:60,
                    span:12,
                    options:[
                        {label:"选择1",value:"1",children:[
                             {label:"选择2",value:"2",children:[
                            {label:"选择3",value:"3"},
                            {label:"选择4",value:"4"},
                             ]},
                       
                        ]},

                    ],
                    cascaderProps:{
                        multiple:true,
                    }
                    
                },
                {
                    label:"字段8",
                    type:'datePicker',
                    propName:"field8",
                    placeholder:"请选择",
                    defaultValue:[new Date().getTime(),new Date().getTime()+86400],
                    labelWidth:60,
                    span:12,
                    isRange:true,
                    rangeSeparator:'~'
                },
                {
                    label:"字段9",
                    type:'timePicker',
                    propName:"field9",
                    placeholder:"请选择",
                    defaultValue:[new Date().getTime(),new Date().getTime()+86400],
                    labelWidth:60,
                    span:12,
                    isRange:true,
                    rangeSeparator:'~'
                },

            ]                        
        },  
        moreItems:{
            type:Array as PropType<FormItemFace<string|number>[]>
        },
        showMore:{
            type:Boolean,
        },
        labelWidth:{
            type:String || Number,
        },
        labelPosition:{
            type:String as PropType<"right" | "left" | "top">,
            default:"right"
        },
        span:{
            type:Number,
            default:12
        },
        size:{
            type:String as PropType<"large" | "default" | "small">,
        },
        inline:{
            type:Boolean,
        },
    })
    const labelWidth=computed(()=>{
        if(props.labelWidth) return props.labelWidth
        return props.inline?undefined:'100px'
    })
    for(let item of props.formItems){
        // if(item.span == undefined){
        //     item.span = ''
        // }
        if(item.size == undefined){
            item.size = props.size || (props.inline?'small':'default')//|| props.inline?'small':'default'
        }
        if(item.allowClear == undefined){
            item.allowClear = true
        }
        let { propName, propNames, defaultValue} = item     
        if( (item.datePicker?.isRange || item.timePicker?.isRange ) && defaultValue?.length ){
            form[propNames?.start] = defaultValue[0]
            form[propNames?.end] = defaultValue[1]
        }
        if(propName && defaultValue !== undefined )
            form[propName] = defaultValue
    }
    
    const setFormVal= <T>(values:T)=>{
        for(let key in values){
            let tmp = values[key]
            if(tmp === undefined){
                // form[key] = ''
                continue
            }
            form[key] = tmp
        }
    }
    const getFormVal=()=>{
        return form
    }

    const handleParams = (obj:{[key:string]:any})=>{
     // 判断必须为obj
     if (!(Object.prototype.toString.call(obj) === '[object Object]')) {
       return {};
     }
     let tempObj:any = {};
     for (let [key, value] of Object.entries(obj)) {
       if (Array.isArray(value) && value.length <= 0) continue;
       if (Object.prototype.toString.call(value) === '[object Function]') continue;

       // 若是为字符串则清除两边空格
       if (value && typeof value === 'string') {
         value = value.trim();
       }
       tempObj[key] = value;
     }

     return tempObj;
   }

    // const getFormParams = (callback:<T>(params:T)=>void)=>{
    //     formRef.value?.validate(async(valid)=>{
    //         if(valid){
    //             let params = handleParams(form)
    //             callback(params)
    //         }
    //     })
    // }
    const emits = defineEmits(['submit'])
    function submitForm(callback?:<T>(params:T)=>void){
        formRef.value?.validate(async(valid)=>{
            if(valid){
                let params = handleParams(form)
                if(callback && (typeof callback === 'function')){
                     callback(params)
                }else{
                    emits('submit', params )
                }
            }
        })
    }

    const resetForm = ()=>{
        formRef.value?.resetFields()
    }
     defineExpose({
        resetForm,
        //getFormParams,
        setFormVal,
        getFormVal,
        submitForm,
    })
     
</script>

<style lang='less' scoped>
.el-form-item{
    margin-bottom: 8px;
    margin-right: 6px;
}
</style>