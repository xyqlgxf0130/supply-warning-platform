import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function stationLandList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"StationLand/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function addStationLand(data: object) {
	return request(
		{
			url: "StationLand/",
			method: "post",
			data,
		}
	)
}

export function editStationLand(data: object,id?: string) {
	return request(
		{
			url: "StationLand/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delStationLand(id?: string) {
	return request(
		{
			url: "StationLand/" + id,
			method: "DELETE",
		}
	)
}