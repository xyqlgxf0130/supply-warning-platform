import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function getServiceList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "sysServiceInfo/query",
			method: "post",
			data,
			params,
		}
	)
}

// 按id查询
export function getServiceInfo<T>(id: string) {
	return request<respFace<T>>(
		{
			url: "sysServiceInfo/" + id,
			method: "GET",
		}
	)
}

export function addServiceInfo(data: object) {
	return request(
		{
			url: "sysServiceInfo/add",
			method: "post",
			data,
		}
	)
}

export function editServiceInfo(id: string, data: object) {
	return request(
		{
			url: "sysServiceInfo/update/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delServiceInfo(id: string) {
	return request(
		{
			url: "sysServiceInfo/" + id,
			method: "DELETE",
		}
	)
}
