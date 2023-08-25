import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function stationHexList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "stationHex/query",
			method: "post",
			data,
			params,
		}
	)
}

export function addStationHex(data: object) {
	return request(
		{
			url: "stationHex/",
			method: "post",
			data,
		}
	)
}

export function editStationHex(data: object, id?: string) {
	return request(
		{
			url: "stationHex/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delStationHex(id?: string) {
	return request(
		{
			url: "stationHex/" + id,
			method: "DELETE",
		}
	)
}

export function getStationHex(params: object) {
	return request(
		{
			url: "stationHex/getStationHex",
			method: "get",
			params,
		}
	)
}