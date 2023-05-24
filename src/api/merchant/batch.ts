import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function stationShiftList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"StationShift/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function addStationShift(data: object) {
	return request(
		{
			url: "StationShift/",
			method: "post",
			data,
		}
	)
}

export function editStationShift(data: object,id?: string) {
	return request(
		{
			url: "StationShift/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delStationShift(id?: string) {
	return request(
		{
			url: "StationShift/" + id,
			method: "DELETE",
		}
	)
}