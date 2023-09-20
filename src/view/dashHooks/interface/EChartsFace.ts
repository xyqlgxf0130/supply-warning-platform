// export type eChartsFace<T extends readonly string []>={
//     [P in T[number]] :string[]
// }

export type eChartsFace<T, R = string> = {
    [P in keyof T]: R[]
}
export interface canteenLogFace {
    transDate: string
    shopName: string
    shopId: string
    transAmt: number
}
