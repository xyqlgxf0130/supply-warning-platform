import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function printDeviceList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "tPrintDevice/query",
			method: "post",
			data,
			params,
		}
	)
}

export function printLogList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "printLog/query",
			method: "post",
			data,
			params,
		}
	)
}

export function addPrintDevice(data: object) {
	return request(
		{
			url: "tPrintDevice/add",
			method: "post",
			data,
		}
	)
}

export function testPushData(data: object) {
	return request(
		{
			url: "tPrintDevice/pushData",
			method: "post",
			data,
		}
	)
}

export function bindBatch(data: object) {
	return request(
		{
			url: "tPrintDevice/bindBatch",
			method: "post",
			data,
		}
	)
}

export function editPrintDevice(data: object) {
	return request(
		{
			url: "tPrintDevice/edit",
			method: "post",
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


export function downloadTemp(fileName: any, saveName: string) {
	file.download('/xls/downloadTemp?fileName=' + fileName, saveName)
}

// 批量导入/新增
export function upload(data: FormData, params?: any, url = '/tPrintDevice/batchDeviceInfo') {
	return file.upload(data, params, url)
}