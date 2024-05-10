import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function departyPayList<T>(data: object, params: object) {
    return request<respFace<T>>(
        {
            url: "vipDepartyPay/query",
            method: "post",
            data,
            params,
        }
    )
}

export function addDepartyPay<T>(data: object) {
    return request<T>(
        {
            url: "vipDepartyPay/",
            method: "post",
            data,
        }
    )
}

export function editDepartyPay(data: object, id?: string) {
    return request(
        {
            url: `vipDepartyPay/${id}`,
            method: "PUT",
            data,
        }
    )
}

export function delDepartyPay(id?: string) {
    return request(
        {
            url: `vipDepartyPay/${id}`,
            method: "DELETE",
        }
    )
}