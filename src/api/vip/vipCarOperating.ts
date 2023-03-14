import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function vipCarOperatingList<T>(data: object, params: object) {
    return request<respFace<T>>(
        {
            url: "vipCarOperating/query",
            method: "post",
            data,
            params,
        }
    )
}