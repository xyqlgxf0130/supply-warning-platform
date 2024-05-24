import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'


export function productList<T>(data: object, params: object) {
    return request<respFace<T>>(
        {
            url: "financingProduct/query",
            method: "post",
            data,
            params,
        }
    )
}

export function addProduct(data: object) {
    return request(
        {
            url: "financingProduct",
            method: "post",
            data,
        }
    )
}

export function editProduct(data: object, id?: string) {
    return request(
        {
            url: "financingProduct/" + id,
            method: "PUT",
            data,
        }
    )
}

export function delProduct(id?: string) {
    return request(
        {
            url: "financingProduct/" + id,
            method: "DELETE",
        }
    )
}

export function uploadImage(data: FormData, params: any, url = '/file/uploadImage') {
    return file.upload(data, params, url)
}