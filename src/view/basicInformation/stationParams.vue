<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { stationParamsList,stationParamsAdd,stationParamsEdit,stationParamsDel } from "@/api/basicInformation/stationParams"
import { stationParamsDataFace,stationParamsSelectFace,stationParamsAddEditFace } from '@/interface/basicInformationFace'
import { PaginationFace } from '@/components/types/uiFace'
import { refdata } from '@/hooks/refdata'
import { message,Modal, } from "@/utils/ui"
import { gradeStaus,openType,oilType,orgBuildType } from "@/api/cfg"

const loading = ref(false)
const dlgVisible=ref(false)
const pageOptions = refdata.pageOptions()
const tableCols = refdata.columnsRef([
    {
	    label: '机构',
	    propName: 'orgName',
		propCode: 'orgCode',
		width:'250px'
	},
    {
	    label: '子母站',
	    propName: 'gradeId',
        options:gradeStaus,
		width:'100px'
	},
    {
	    label: '状态',
	    propName: 'status',
        options:openType,
		width:'80px'
	},
    {
	    label: '经度',
	    propName: 'longitude',
		width:'150px'
	},
    {
	    label: '纬度',
	    propName: 'latitude',
		width:'150px'
	},
    {
	    label: '站点建筑',
	    propName: 'orgJson',
		width:'200px'
	},
    {
	    label: '油品类型',
	    propName: 'oilType',
		width:'100px'
	},
    {
	    label: '联系方式',
	    propName: 'mobilePhone',
		width:'130px'
	},
    {
	    label: '站点地址',
	    propName: 'orgAddr',
		width:'300px'
	},
    {
	    label: '创建人',
	    propName: 'crtName',
		width:'180px'
	},
    {
	    label: '创建时间',
	    propName: 'crtTime',
		width:'180px'
	},
    {
	    label: '更新人',
	    propName: 'updName',
		width:'100px'
	},
    {
	    label: '更新时间',
	    propName: 'updTime',
		width:'180px'
	},
])

const fieldData=refdata.itemsRef([
            {
                label: '机构',
                propName: 'orgCode',
                placeholder: '请选择机构',
                orgSelect:{},
                rules: [
                        {
                        required: true,
                        message: '请选择机构'
                        }
                ],     
            },
            {
                selectProps:{},
                label: '子母站',
                propName: 'gradeId',
                options:gradeStaus,
                placeholder: '请选择子母站',
                rules: [
                    {
                    required: true,
                    message: '请选择子母站'
                    }
                ]
            },
             {
                inpurtProps:{},
                label: '服务区名称',
                propName: 'orgName',
                placeholder: '请填写服务区名称',
                rules: [
                    {
                    required: true,
                    message: '请填写服务区名称'
                    }
                ]
            },
            {
                inpurtProps:{},
                label: '经度',
                propName: 'longitude',
                placeholder: '请填写经度',
                rules: [
                    {
                    required: true,
                    message: '请填写经度'
                    }
                ]
            },
            {
                inpurtProps:{},
                label: '纬度',
                propName: 'latitude',
                placeholder: '请填写纬度',
                rules: [
                    {
                    required: true,
                    message: '请填写纬度'
                    }
                ]
            },
            {
                inpurtProps:{},
                label: '联系方式',
                propName: 'mobilePhone',
                placeholder: '请填写联系方式',
            },
            {
                inpurtProps:{},
                label: '站点地址',
                propName: 'orgAddr',
                placeholder: '请填写站点地址',
                rules: [
                    {
                    required: true,
                    message: '请填写站点地址'
                    }
                ]
            },
            {
                selectProps:{},
                label: '状态',
                propName: 'status',
                options:openType,
                placeholder: '请选择状态',
                rules: [
                    {
                    required: true,
                    message: '请选择状态'
                    }
                ]
            },
            {
                checkGrpProps:{},
                label: '站点建筑',
                propName: 'orgJson',
                options:orgBuildType,
                placeholder: '请选择站点建筑',
            },
            {
                checkGrpProps:{},
                label: '油品类型',
                propName: 'oilType',
                options:oilType,
                placeholder: '请选择油品类型',
            },
        ])

const searchFiled = refdata.itemsRef([
    {
        label: '机构名称',
        propName: 'orgCode',
        placeholder: '请选择机构名称',
        orgSelect:{},   
    },
    {
		selectProps: {},
	    label: '状态',
        options:openType,
	    propName: 'status',
	    placeholder: '请选择状态',
        width:"120px"
	},
	{
		inputProps: {},
	    label: '商户分组编联系方式号',
	    propName: 'mobilePhone',
	    placeholder: '请填写联系方式',
	},
    {
		datePicker:{showTime:true},
	    label: '开始时间',
	    propName: 'startTime',
	    placeholder: '请选择开始时间',
	},
    {
		datePicker:{showTime:true},
	    label: '结束时间',
	    propName: 'endTime',
	    placeholder: '请选择结束时间',
	},
])



const tableData = ref([] as stationParamsDataFace[])
const form = refdata.formOper()
let seach = ref({} as { [key: string]: any })
const editForm=ref<null | HTMLFormElement >(null);


async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await stationParamsList<stationParamsDataFace>(seach.value,params)
    tableData.value = data.rows
    pageOptions.total = data.total
    loading.value = false
}

function handleSearch(pagination: PaginationFace) {
    let { pageSize, current } = pagination
    pageOptions.pageSize = pageSize
    pageOptions.current = current
    getTableData()
}
function searchChange(searchParams: stationParamsSelectFace) {
    if (searchParams) {
        // 执行查询
        seach.value = searchParams
		if(!seach.value.orgCode){
            delete seach.value.orgCode;
        }
    } else {
        // 执行了重置，一般默认重新请求整个不带参数的列表
        seach.value = {}
    }
    pageOptions.current = 1
    getTableData()
}

function add(row:stationParamsAddEditFace){
                fieldData.value.forEach(item=>{
                    if(item.propName=="orgCode"){
                        item.disabled=false
                    }
                })
                if(editForm.value){
                    editForm.value.resetForm()
                }
                form.value.operType=true
                dlgVisible.value=true
            }
    async function edit(row:stationParamsAddEditFace){
            fieldData.value.forEach(item=>{
                if(item.propName=="orgCode"){
                    item.disabled=true
                }
            })
            let {id,orgCode,orgName,gradeId,longitude,latitude,orgAddr,orgJson,status,mobilePhone,oilType} = row
            form.value={
                operType:false,
                id
            }
            dlgVisible.value=true
             nextTick(()=>{
                 if(editForm.value){
                   editForm.value.setFormVal({orgCode,orgName,gradeId,longitude,latitude,orgAddr,orgJson,status,mobilePhone,oilType})
                }
            })
        }
    function del(row:stationParamsAddEditFace){
        Modal.confirm({
            title: '确定删除站点【'+row.orgName+'】？',
            onOk(){
                stationParamsDel(row.id).then(()=>{
                    message.success('删除成功');
                    setTimeout(() => {
                        getTableData()  
                    }, 1000)
                })
            },
        });
    }
	function editFormChange(queryParams:stationParamsAddEditFace){
            if(!queryParams){
                return 
            }
            let params=Object.assign(queryParams,form.value)
            if(form.value.operType){
                delete params.id;
                stationParamsAdd(params).then(res=>{
                    dlgVisible.value=false
                    message.success('新增成功');
                    setTimeout(() => {
                        getTableData()  
                    }, 1000)                
                })
            }else{
                stationParamsEdit(params,params.id).then(res=>{
                    dlgVisible.value=false
                    message.success('修改成功');
                    setTimeout(() => {
                        getTableData()  
                    }, 1000)
                
                })
            }
            
        }
	function handleOk(e:HTMLElement){
            //启动from表单里的提交editFormChange回调处理方法
              if(editForm.value){
                editForm.value.submitForm(editFormChange)
              }
            }
    function handleCancel(){
                if(editForm.value){
                    editForm.value.resetForm()
                }
                dlgVisible.value=false
            }


onMounted(() => {
})
</script>


<template>
    <div>
		<cu-action :form-items="searchFiled" @search="searchChange">
        	<cu-button name="baseUser:add" type="primary"  @click="add">
            	新 增
        	</cu-button>
    	</cu-action>
        <cu-table  
        :columns="tableCols" actionWidth="120px"
        :dataList="tableData" 
        :pagination="pageOptions" 
        :loading="loading"
        :defaultExpandAll="true"
        @pagechange="getTableData"
    >
        <template #action="{scope}" v-if="true">   
            <button-grp>
            <cu-button  @click="edit(scope)"  size="small" shape="round" name="module:edit"
                        iconName="edit" color="blue">
            
            </cu-button>
            <!-- v-if="scope.moduleId !=='adminSys'" -->
             <cu-button  @click="del(scope)"  size="small" shape="round" name="module:del"
                        :disabled="scope.moduleId ==='adminSys'"
                        iconName="del" color="red"  > 
            </cu-button>
            </button-grp>
        </template>
    </cu-table>
		<cu-dialog  width="500px"
        :title="form.operType?'新增' :'修改'"
        :visible="dlgVisible"
        @ok="handleOk"
        @cancel="handleCancel"
       >
        <cu-form  :form-items="fieldData" 
                ref="editForm" 
                :span="24" ></cu-form>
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