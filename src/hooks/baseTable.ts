import { Ref, ref, reactive, onMounted } from 'vue'

export interface paginationFace {
    pageSizes: number[]
    total: number
    page: number
    pageSize: number
    layout: string
}

export interface tablePropsFace<T> {
    api?: (
        search: Partial<T>,
        pageParams: Partial<{ page: number; pageSize: number }>
    ) => Promise<T>
    pageOptions?: Partial<paginationFace> | null
    isPage?: boolean,
    resKey?: string,
    initParams?: Partial<T>
}

export interface TableActionType<T> {
    searchTable: (params: Partial<T>) => void
    exportTable?: (exportInfo: { key: string; saveName: string }) => void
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
    } = tableProps
    const data: Ref<T[]> = ref([])

    // 默认分页的格式
    let pagination = reactive({
        pageSizes: [10, 20, 30, 50],
        total: 0,
        page: 1,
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
            const { page, pageSize } = pagination
            pageParams = { page, pageSize }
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
            pagination.page = 1
            pagination.pageSize = 20
        }
        getTableData()
    }

    onMounted(() => {
        getTableData()
    })

    const methods: TableActionType<T> = {
        searchTable,
        getTableData,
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