import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function baishiList<T>(data: object, params: object) {
    return request<respFace<T>>(
        {
            url: "baishi/query",
            method: "post",
            data,
            params,
        }
    )
}

export function baishiLogList<T>(data: object, params: object) {
    return request<respFace<T>>(
        {
            url: "/baishi/queryLog",
            method: "post",
            data,
            params,
        }
    )
}