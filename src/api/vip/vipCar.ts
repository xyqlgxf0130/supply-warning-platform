import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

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

export function addVipCar<T>(data: object) {
    return request<respFace<T>>(
        {
            url: "VipMonthCar/addVipCar",
            method: "post",
            data
        }
    )
}

export function editVipCar<T>(data: object) {
    return request<respFace<T>>(
        {
            url: "VipMonthCar/editVipCar",
            method: "post",
            data
        }
    )
}

export function delCar<T>(params: any) {
    return request<respFace<T>>(
        {
            url: "VipMonthCar/" + params,
            method: "delete",
            params
        }
    )
}

export function editVipCarStatus<T>(data: object) {
    return request<respFace<T>>(
        {
            url: "VipMonthCar/editVipCarStatus",
            method: "post",
            data
        }
    )
}

export function audit<T>(data: object) {
    return request<respFace<T>>(
        {
            url: "VipMonthCar/audit",
            method: "post",
            data
        }
    )
}

export function uploadImage(data: FormData, params: any, url = '/file/uploadImage') {
	return file.upload(data, params, url)
}