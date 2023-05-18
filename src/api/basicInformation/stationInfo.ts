import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function getStationList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "sysStationInfo/query",
			method: "post",
			data,
			params,
		}
	)
}

// 按id查询
export function getStationInfo<T>(id: string) {
	return request<respFace<T>>(
		{
			url: "sysStationInfo/" + id,
			method: "GET",
		}
	)
}

export function addStationInfo(data: object) {
	return request(
		{
			url: "sysStationInfo/add",
			method: "post",
			data,
		}
	)
}

export function editStationInfo(id: string, data: object) {
	return request(
		{
			url: "sysStationInfo/update/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delStationInfo(id: string) {
	return request(
		{
			url: "sysStationInfo/" + id,
			method: "DELETE",
		}
	)
}


export function getStations(data: object) {
	return request(
		{
			url: "sysStationInfo/station",
			method: "post",
			data,
		}
	)
}