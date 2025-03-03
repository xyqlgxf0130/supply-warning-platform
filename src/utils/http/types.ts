type Recordable<T = any> = Record<string, T>
// 和后端约定好接口返回的数据结构
export interface Response<T = ResponsePageType> {
  code: number | string
  message: string
  data: T
}
// 翻页表格数据格式
export interface ResponsePageType<T = Recordable[]> extends Recordable {
  page: number
  rows: T[]
  total: number
}