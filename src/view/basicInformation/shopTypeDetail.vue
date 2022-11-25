<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { shopTypeDetailList,shopTypeDetailAdd,shopTypeDetailEdit,shopTypeDetailDel } from "@/api/basicInformation/shopTypeDetail"
import { shopTypeDetailDataFace,shopTypeDetailSelectFace,shopTypeDetailAddEditFace } from '@/interface/basicInformationFace'
import { PaginationFace } from '@/components/types/uiFace'
import { refdata } from '@/hooks/refdata'
import { message,Modal, } from "@/utils/ui"
import { dialogEmits } from 'element-plus'

const loading = ref(false)
const dlgVisible=ref(false)
const pageOptions = refdata.pageOptions()
const tableCols = refdata.columnsRef([
    {
	    label: '机构',
	    propName: 'orgName',
		propCode: 'orgCode',
		width:'200px'
	},
    {
	    label: '类型',
	    propName: 'typeName',
        propCode:'merTypeCode',
		width:'300px'
	},
    {
	    label: '创建人',
	    propName: 'crtName',
		width:'100px'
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
                label: '机构名称',
                propName: 'orgCode',
                placeholder: '请选择机构名称',
                orgSelect:{},
                rules: [
                        {
                        required: true,
                        message: '请选择机构名称'
                        }
                ],     
            },
             {
		inputProps: {},
	    label: '类型名称',
	    propName: 'typeName',
	    placeholder: '请填写类型名称',
        rules: [
                        {
                        required: true,
                        message: '请填写类型名称'
                        }
                ], 
	},
    
    {
		inputProps: {},
	    label: '类型编号',
	    propName: 'merTypeCode',
	    placeholder: '请填写类型编号',
        rules: [
                        {
                        required: true,
                        message: '请填写类型编号'
                        }
                ], 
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
		inputProps: {},
	    label: '类型名称',
	    propName: 'typeName',
	    placeholder: '请填写类型名称',
	},
    {
		datePicker:{showTime:true},
	    label: '创建时间',
	    propName: 'crtTime',
	    placeholder: '请选择创建时间',
	},
])



const tableData = ref([] as shopTypeDetailDataFace[])
const form = refdata.formOper()
let seach = ref({} as { [key: string]: any })
const editForm=ref<null | HTMLFormElement >(null);


async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await shopTypeDetailList<shopTypeDetailDataFace>(seach.value,params)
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
function searchChange(searchParams: shopTypeDetailSelectFace) {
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

function add(row:shopTypeDetailAddEditFace){
                fieldData.value.forEach(item=>{
                    if(item.propName=="orgCode" || item.propName=="merTypeCode"){
                        item.disabled=false
                    }
                })
                if(editForm.value){
                    editForm.value.resetForm()
                }
                
                form.value.operType=true
                dlgVisible.value=true
 }


    async function edit(row:shopTypeDetailAddEditFace){
            fieldData.value.forEach(item=>{
                if(item.propName=="orgCode" || item.propName=="merTypeCode"){
                    item.disabled=true
                }
            })
            let {merTypeCode,orgCode,typeName,id} = row
            form.value={
                operType:false,
                id
            }
            dlgVisible.value=true
             nextTick(()=>{
                 if(editForm.value){
                   editForm.value.setFormVal({merTypeCode,orgCode,typeName})
                }
            })
        }


    function del(row:shopTypeDetailAddEditFace){
        console.log("ssss",row);
        Modal.confirm({
            title: '确定删除商户类型【'+row.typeName+'】？',
            onOk(){
                shopTypeDetailDel(row.id as number).then(()=>{
                    message.success('删除成功');
                    setTimeout(() => {
                        getTableData()  
                    }, 1000)
                })
            },
        });
    }
	function editFormChange(queryParams:shopTypeDetailAddEditFace){
            if(!queryParams){
                return 
            }
            
            let params=Object.assign(queryParams,form.value)
            if(form.value.operType){
                delete params.id;
                shopTypeDetailAdd(params).then(res=>{
                    dlgVisible.value=false
                    message.success('新增成功');
                    setTimeout(() => {
                        getTableData()  
                    }, 1000)                
                })
            }else{
                shopTypeDetailEdit(params,params.id as number).then(res=>{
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