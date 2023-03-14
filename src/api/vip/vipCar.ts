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