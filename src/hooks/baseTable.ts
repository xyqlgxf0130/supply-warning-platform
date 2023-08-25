import { Ref, ref, reactive, onMounted } from 'vue'
import { file } from '@/api/fileApi'

export interface paginationFace {
    pageSizes: number[]
    total: number
    current: number
    pageSize: number
    layout: string
}

export interface tablePropsFace<T> {
    api?: (
        search: Partial<T>,
        pageParams: Partial<{ current: number; pageSize: number }>
    ) => Promise<T>
    pageOptions?: Partial<paginationFace> | null
    isPage?: boolean,
    resKey?: string,
    initParams?: Partial<T>
    url?: any,
    saveName?: any
}

export interface TableActionType<T> {
    searchTable: (params: Partial<T>) => void
    exportTable?: (exportInfo: { url: string; saveName: string }) => void
    getTableData: () => void
    // addRows: (row: T) => void
    // delRows: (row: T) => void
}

export function useTable<T>(
    tableProps: tablePropsFace<T>,
    btnProps?: any,
    countProps?: any
) {
    const {
        api,
        pageOptions,
        isPage = true,
        initParams,
        resKey = 'rows',
        url,
        saveName
    } = tableProps
    const data: Ref<T[]> = ref([])

    // 默认分页的格式
    let pagination = reactive({
        pageSizes: [10, 20, 30, 50],
        total: 0,
        current: 1,
        pageSize: 20,
        layout: 'total,prev,pager,next'
    } as paginationFace)

    if (pageOptions) {
        pagination = reactive({ ...(pageOptions as paginationFace) })
    }
    const loading = ref(false)
    // api 普通表格接口 treeApi 树状表格接口
    const getTableData = async () => {
        loading.value = true
        let pageParams = {}
        // isPage判断是否有分页
        if (isPage) {
            const { current, pageSize } = pagination
            pageParams = { page: current, pageSize }
        }
        data.value = []
        // 普通表格api请求
        if (api) {
            // 统计后返回的格式不同
            const res: any = await api(
                { ...initParams, ...(search.value) },
                pageParams
            )
            data.value = res[resKey]

            // // isPage判断是否有分页
            if (isPage) {
                pagination.total = res.total
            }
            loading.value = false
        }
    }

    // 筛选
    const search = ref<Partial<T>>({})
    const searchTable = (params: any) => {
        search.value = params

        if (isPage) {
            pagination.current = 1
            pagination.pageSize = 20
        }
        getTableData()
    }

    // 导出

    const exportTable = () => {
        try {
            Download(url, { ...initParams, ...(search.value) }, saveName)
        } catch (error) {
            console.log("导出失败", "error");
        }
    }

    onMounted(() => {
        getTableData()
    })

    const methods: TableActionType<T> = {
        searchTable,
        getTableData,
        exportTable
    }
    return reactive({
        methods,
        props: {
            pagination,
            tableData: data,
            loading
        }
    })
}

export function Download(url: string, params: any, saveFile: string) {
    return file.export(url, params, saveFile)
}