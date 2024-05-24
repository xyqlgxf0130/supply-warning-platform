import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function labelList<T>(data: object, params: object) {
    return request<respFace<T>>(
        {
            url: "financingLabel/query",
            method: "post",
            data,
            params,
        }
    )
}

export function addLabel(data: object) {
    return request(
        {
            url: "financingLabel",
            method: "post",
            data,
        }
    )
}

export function editLabel(data: object, id?: string) {
    return request(
        {
            url: "financingLabel/" + id,
            method: "PUT",
            data,
        }
    )
}

export function delLabel(id?: string) {
    return request(
        {
            url: "financingLabel/" + id,
            method: "DELETE",
        }
    )
}