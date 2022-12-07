import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function printDeviceList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"tPrintDevice/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function addPrintDevice(data: object) {
	return request(
		{
			url: "tPrintDevice",
			method: "post",
			data,
		}
	)
}

export function editPrintDevice(id: string, data: object) {
	return request(
		{
			url: "tPrintDevice/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delPrintDevice(id: string) {
	return request(
		{
			url: "tPrintDevice/" + id,
			method: "DELETE",
		}
	)
}