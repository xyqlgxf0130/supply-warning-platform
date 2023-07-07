import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function transList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "trans/query",
			method: "post",
			data,
			params,
		}
	)
}

export function transBillList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "transBill/query",
			method: "post",
			data,
			params,
		}
	)
}

export function preChargeAudit<T>(data: object,) {
	return request<respFace<T>>(
		{
			url: "transBill/preChargeAudit",
			method: "post",
			data,
		}
	)
}

// 导出
export function transDownload(url: string, params: any, saveFile: string) {
	return file.export(url, params, saveFile)
}