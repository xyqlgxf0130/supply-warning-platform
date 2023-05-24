import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function vipCarList<T>(data: object, params: object) {
    return request<respFace<T>>(
        {
            url: "vipCar/query",
            method: "post",
            data,
            params,
        }
    )
}

export function VipMonthCarList<T>(data: object, params: object) {
    return request<respFace<T>>(
        {
            url: "VipMonthCar/select",
            method: "post",
            data,
            params,
        }
    )
}