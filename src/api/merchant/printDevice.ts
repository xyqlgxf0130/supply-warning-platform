import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getPrintDeviceList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"printDevice/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addPrintDevice(data:object) {
	return request(
		{
			url:"printDevice",
			method: "post",
			data,
		}
	)
}

export function editPrintDevice(data:object) {
	return request(
		{
			url:"printDevice/1522110847483854850",
			method: "put",
			data,
		}
	)
}

export function deletePrintDevice(data:object) {
	return request(
		{
			url:"printDevice/1522110847483854850",
			method: "delete",
			data,
		}
	)
}




