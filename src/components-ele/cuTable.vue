<template>
    <div>
        <div v-if="search" style="margin-bottom:10px">
            <slot name="search"></slot>
        </div>
        <el-row style="margin-bottom:10px" v-if="toolBtnGroup.length">
            <el-button-group>
                <template v-for="btn in toolBtnGroup">
                    <el-button :type="btn.type" :icon="btn.icon" @click="btn.onClick">
                        {{ btn.label }}
                    </el-button>
                </template>
            </el-button-group>
        </el-row>
        <el-descriptions title="" border :column="countOptions.column" v-if="countOptions">
            <el-descriptions-item width="100px" :label="item.label" v-for="item in countOptions.countData">
                {{ item.precision ? fmtAmt(item.value, item.precision) : item.value }}
            </el-descriptions-item>
        </el-descriptions>
        <el-table ref="dataTableRef" :data="dataList" border stripe fit :row-class-name="tableRowClassName"
            :default-expand-all="defaultExpandAll" :row-key="props.rowKey" :lazy="childrenLoadOption.lazy"
            :load="childrenLoadOption.load" :treeProps="childrenLoadOption.treeProps" @row-click="handleRowClick"
            highlight-current-row @selection-change="handleSelectionChange"
            :header-cell-style="{ 'color': '#626365', 'background': 'rgba(233, 231, 231, 0.76)' }"
            :max-height="tbHeight">
            <el-table-column type="selection" width="50" fixed='left' v-if="props.showCheckbox" />
            <el-table-column label="#" min-width="80px" align="right" v-if="props.showNumber" fixed='left'>
                <template #default="{ row, $index }">
                    {{ $index + 1 + startNum }}
                </template>
            </el-table-column>
            <!--type="expand"  -->
            <el-table-column type="expand" v-if="expandCols.length && props.expandShow">
                <template #default="{ row }">
                    <slot name="expand" v-bind:scope="row">
                        <el-card style='max-width: 1200px;'>
                            <cu-descriptions :value="row" :items='expandCols' :column="3" />
                        </el-card>
                    </slot>
                </template>
            </el-table-column>
            <!-- type="expand"  end -->
            <template v-for="tbColumn  in tbColumns">
                <el-table-column v-bind="tbColumn" :fixed="tbColumn.fixed" :show-overflow-tooltip="tbColumn.overflow"
                    :prop="tbColumn.propName">
                    <template #default="{ row }">
                        <span v-if="tbColumn.slot">
                            <slot :name="tbColumn.slot" v-bind:scope="row" />
                        </span>
                        <template v-else-if="tbColumn.switchProps">
                            <cu-switch v-model:value="row[tbColumn.propName]" v-bind="tbColumn.switchProps"
                                :disabled="tbColumn.switchProps.disabled ? tbColumn.switchProps.disabled(row) : false"
                                :scope="row" :options="tbColumn.options" />
                        </template>
                        <div v-else-if="tbColumn.tagProps && row[tbColumn.propName]" style="text-align:center">
                            <el-tag v-bind="tbColumn.tagProps"
                                :closable="tbColumn.tagProps.closable ? tbColumn.tagProps.closable(row) : false"
                                :type="tbColumn.tagProps.type ? tbColumn.tagProps.type(row) : 'info'"
                                :round="tbColumn.tagProps.round">
                                {{ row[tbColumn.propName] }}
                            </el-tag>
                        </div>
                        <span v-else-if="tbColumn.options" style="text-align:center">
                            <cu-tag :value="row[tbColumn.propName]" :options="tbColumn.options" />
                        </span>
                        <template v-else-if="tbColumn.imageProps">
                            <cu-image v-bind="tbColumn.imageProps" :src="row[tbColumn.propName]" />
                        </template>
                        <span v-else :style="{ float: dataStyle(row[tbColumn.propName], tbColumn) }">
                            <!--                 
                <el-button size="small" icon="DocumentCopy" circle v-show="tbColumn.copy && row[tbColumn.propName]" @click="copyText(row[tbColumn.propName])"></el-button>
                     -->
                            <template v-if="tbColumn.copy">
                                <cu-tip :length='0' :value="row[tbColumn.propName]"></cu-tip>
                            </template>
                            <template v-else-if="tbColumn.overflow">
                                <cu-tip :value="row[tbColumn.propName]"></cu-tip>
                            </template>
                            <template v-else>
                                {{ tbColumn.precision ? fmtAmt(row[tbColumn.propName], tbColumn.precision) :
                                        row[tbColumn.propName]
                                }}
                            </template>

                            <template v-if="tbColumn.propCode">
                                <span style="color: var(--el-text-color-secondary); font-size: 13px;"
                                    v-if="row[tbColumn.propCode]">
                                    【{{ row[tbColumn.propCode] }}】
                                </span>
                            </template>
                            <template v-else-if="tbColumn.propShow">
                                <span v-for="prop1 in tbColumn.propShow ">
                                    {{ ' / ' + row[prop1] }}
                                </span>
                            </template>
                        </span>
                    </template>
                </el-table-column>
            </template>
            <slot name="table-columns"></slot>
            <el-table-column label="操作" align="center" fixed="right"
                :width="actionWidth || (rowMenus?.length ? '55px' : 'auto')" v-if="rowMenus.length || slots.action">
                <template #default="{ row }">
                    <slot name="action" v-bind:scope="row">
                        <cu-popup v-if="rowMenus.length" :scope="row" :actions="rowMenus" />
                    </slot>
                </template>
            </el-table-column>

        </el-table>

        <div class="pagination" v-if="pagination">
            <el-pagination background small v-model:currentPage="pagination.current"
                v-model:page-size="pagination.pageSize" :total="pagination.total" :page-sizes="pagination.pageSizes"
                :layout="pagination.layout" @size-change="handleSizeChange" @current-change="handleCurrentChange" />
        </div>
    </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, defineExpose } from 'vue'
import { message } from '@/utils/ui'
export default defineComponent({
    name: 'cuTable'
})
</script>
<script setup lang="ts">

import { computed, PropType, nextTick } from 'vue';
// import { formatAmt } from '@/utils/ui/Foundation';
import {formatAmt} from "@/utils/index"

//import { tableKeysFace,paginationFace,btnGroupFace, countFace } from "./types/tableFace"
import { useSlots } from 'vue'
import { ColumnFace, PaginationFace, BtnFace, CountFace } from "@/components/types/uiFace"

const dataTableRef = ref()
const slots = useSlots()
const props = defineProps({
    // 工具按钮组
    toolBtnGroup: {
        type: Array as PropType<BtnFace<{}>[]>,
        default: [
            // {label:"新增",name:"add",icon:"Plus",type:"primary",click:()=>{}},
            // {label:"导出",name:"export",icon:"FolderOpened",type:"primary",click:()=>{}},
            // {label:"下载",name:"download",icon:"Download",type:"primary",click:()=>{}},
        ]
    },
    rowActions: {
        type: Array as PropType<BtnFace<{}>[]>,
        default: [],
    },
    actionWidth: {
        type: String,
    },
    // 头部筛选
    search: {
        type: Boolean,
        default: true
    },
    showCheckbox: {
        type: Boolean,
        default: false
    },
    showNumber: {//multi
        type: [Boolean, String],
        default: false
    },
    //统计信息展示
    countOptions: {
        type: Object as PropType<{ countData: CountFace<"1" | "2">[], column: number }>,
        default: {
        }
    },
    //表格行的唯一标识
    rowKey: {
        type: String,
        default: "id"
    },
    //是否展开所有子
    defaultExpandAll: {
        type: Boolean,
        default: false
    },
    // 子节点懒加载设置
    childrenLoadOption: {
        type: Object,
        default: {
            lazy: false,
            load: () => { },
            treeProps: { children: 'children', hasChildren: 'hasChildren' },
        }
    },
    /** 表格加载 */
    loading: {
        type: Boolean,
        default: false
    },
    //   分页设置
    pagination: {
        type: Object as PropType<PaginationFace> | null,
        default: {
            pageSizes: [10, 20, 30, 50],
            total: 0,
            page: 1,
            pageSize: 10,
            layout: "total,sizes,prev,pager,next"
        }
    },
    //table数据
    dataList: {
        type: Array,
        default: [
            { TBtext: "普通文本显示", TBtag: 'tag标签显示', TBswitch: 1, TBprice: 10000, TBinput: "我是input的值" },
            { TBtext: "普通文本显示", TBtag: 'tag标签显示', TBswitch: 1, TBprice: 10000, TBinput: "我是input的值" },
            { TBtext: "普通文本显示", TBtag: 'tag标签显示', TBswitch: 1, TBprice: 10000, TBinput: "我是input的值" },
        ]
    },
    expandShow: {
        type: Boolean,
        default: true,
    },
    expandSpan: {
        type: Number,
        default: 4
    },
    keepHeight: {
        type: String,
        default: '360px',
    },
    // table-columns设置
    columns: {
        type: Array as PropType<ColumnFace<{ [key: string]: string }>[]>,
        default: [
            {
                label: '普通文本',
                prop: 'TBtext',
                width: 160,
            },
            {
                label: 'tag标签',
                prop: 'TBtag',
                tagOptions: {
                    closable: (): boolean => {
                        return false
                    },
                    type: (): string => {
                        return 'info'
                    },
                    color: "",
                    size: "small",
                    effect: "light",
                    round: "",
                }
            },
            {
                label: '价格',
                prop: 'TBprice',
                price: true,
            },
            {
                label: '文本框',
                prop: 'TBinput',
                inputOptions: {
                    clearable: true,
                    size: "small",
                    prefixIcon: "",
                    suffixIcon: "",
                    max: "",
                    min: "",
                    disabled: (): boolean => {
                        return false
                    },
                    blur: () => { },
                    change: () => { },
                    focus: () => { },
                    clear: () => { },
                }
            },
            {
                label: '开关',
                prop: 'TBswitch',
                switchOptions: {
                    activeValue: 1,
                    inactiveValue: 0,
                    size: "small",
                    width: "",
                    activeIcon: "",
                    inactiveIcon: "",
                    activeText: "",
                    inactiveText: "",
                    activeColor: "",
                    inactiveColor: "",
                    name: "",
                    disabled: (): boolean => {
                        return false
                    },
                    change: () => {
                        console.log('改变了switch')
                    }
                }
            },
        ]
    },
})

const emit = defineEmits(['pagechange', 'row-click', 'select-change'])
const tbHeight = computed(() => {
    return "calc(100vh - " + props.keepHeight + ")"
})
const tableRowClassName = ({ rowIndex }: { rowIndex: number }) => {
    return rowIndex % 2 === 1 ? 'success-row' : ''
}
const handleRowClick = (row: any, column: any, evt: any) => {
    emit('row-click', row, column, evt)
}
const rowMenus = computed(() => {
    return props.rowActions || []
})
const handleCurrentChange = () => {
    emit("pagechange", props.pagination)
}
const handleSizeChange = () => {
    emit("pagechange", props.pagination)
}
const dataStyle = computed(() => (value: any, column: any) => {
    // console.log(rowKey)
    //  console.log(typeof value)
    if (typeof value == "number" && !column.align) {
        return 'right' //{ 'float':'right' }
    }
    return 'none'
})
const fmtAmt = computed(() => (value: number | string, precision: number) => {
    // if(!value && value !== 0){
    //     return '-'
    // }
    //后台有时候返回的strig 类型的数字
    if (typeof value == "number" || typeof value == "string") {
        return formatAmt(Number(value), precision)
    }
    // if (typeof value == "number") {
    //     return formatAmt(value, precision)
    // }
    return '-'
})
const startNum = computed(() => {
    if (props.pagination?.current && props.showNumber === 'multi') {
        return (props.pagination.current - 1) * props.pagination.pageSize
    }
    return 0
})
const copyText = (text: string) => {
    let input: HTMLInputElement = document.createElement("input");
    input.value = text
    document.body.appendChild(input);
    input.select();
    document.execCommand("Copy");
    document.body.removeChild(input)
    message.success("复制成功")
}

type Key = string | number;
let selectedSet = new Set<Key>()
const selectedKeys = ref<Key[]>([])
function addKeySet(rowKeys: Key[]) {
    props.dataList.forEach((item: any) => {
        selectedSet.delete(item[props.rowKey])
    })
    rowKeys.forEach((item: Key) => {
        selectedSet.add(item)
    })
}
function handleSelectionChange(changeRows: []) {
    //console.log(" cu table SelectionChange=>",  changeRows )
    let changeRowKeys: (string | number)[] = []
    changeRows.forEach((item) => {
        changeRowKeys.push(item[props.rowKey])
    })
    addKeySet(changeRowKeys)
    selectedKeys.value = getSelectedKeys()
    //let allKeys = getSelectedKeys()
    emit('select-change', selectedKeys.value, changeRowKeys, changeRows);
};
function getSelectedKeys(): Key[] {
    let tmp: Key[] = []
    selectedSet.forEach((item: Key) => {
        tmp.push(item)
    })
    //console.log(" cu table props.getSelectedAllKeys=>",tmp)
    return tmp
}
const tableKey = ref(0)
function setSelectedKeys(keys: Key[]) {
    //tableKey.value =tableKey.value + 1    
    selectedSet.clear()
    selectedKeys.value = keys
    addKeySet(keys)
    //console.log('Table setSelectedKeys============>', keys)
    nextTick(() => {
        props.dataList.forEach((row: any) => {
            let chked = keys.indexOf(row[props.rowKey]) > -1
            dataTableRef.value!.toggleRowSelection(row, chked)
        });
    })
}

const expandCols = ref([] as ColumnFace<{ [key: string]: string }>[])
const tmpCols = ref([] as ColumnFace<{ [key: string]: string }>[])
const tbColumns = computed(() => {
    tmpCols.value = []
    expandCols.value = []
    for (let col of props.columns) {
        if (col.expand) {
            expandCols.value.push(col)
        } else {
            tmpCols.value.push(col)
            if (col.precision !== undefined) {
                col.align = 'right' || col.align
            }
            if (col.width === undefined && col.minWidth === undefined && col.label) {
                //col.width = col.label?.length*28  +'px'
                col.minWidth = col.label?.length * 28 + 'px'
            }
        }
    }
    return tmpCols.value
})
// as ColumnFace<{[key:string]:string}>[]
onMounted(() => {

})
defineExpose({
    setSelectedKeys,
    getSelectedKeys
})
</script>

<style scoped lang="less">
/** 分页样式 */
.pagination {
    display: flex;
    justify-content: right;
    padding: 5px 0;
    text-align: right;
    background-color: #ffffff;

}

.deep(tbHeader th) {
    background-color: rgba(233, 231, 231, 0.76);
    color: #626365;
}

.el-table {

    & :deep(th.el-table__cell),
    :deep(td.el-table__cell) {
        // 设置position 使得 子元素不与其产生新的层叠关系
        position: static;
    }
}

.count-box {
    padding: 0 10px;
    margin-bottom: 10px;
    color: #909399;
    font-weight: 600;
    font-size: 14px;
}
</style>