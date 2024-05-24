import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"


export function consulteList<T>(data: object, params: object) {
    return request<respFace<T>>(
        {
            url: "financingUser/query",
            method: "post",
            data,
            params,
        }
    )
}

export function followUp(data: object) {
    return request(
        {
            url: "financingUser/followUp",
            method: "post",
            data,
        }
    )
}

export function consulteLogList<T>(data: object, params: object) {
    return request<respFace<T>>(
        {
            url: "financingUserLog/query",
            method: "post",
            data,
            params,
        }
    )
}