import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function userAccountList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"userAccount/query",
			method: "post",
			data,
            params,
		}
	)
}

export function queryVip<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"vipInfo/queryVip",
			method: "post",
			data,
		}
	)
}

export function charge<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"userAccount/charge",
			method: "post",
			data,
		}
	)
}
export function preCharge<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"userAccount/preCharge",
			method: "post",
			data,
		}
	)
}
export function preChargeCancel<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"userAccount/cancelPreCharge",
			method: "post",
			data,
		}
	)
}
export function chargeBatch<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"userAccount/chargeBatch",
			method: "post",
			data,
		}
	)
}
export function preChargeBatch<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"userAccount/preChargeBatch",
			method: "post",
			data,
		}
	)
}

export function adjust<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"userAccount/adjustAcc",
			method: "post",
			data,
		}
	)
}

// 导出
export function accountDownload(url: string, params: any, saveFile: string) {
	return file.export(url, params, saveFile)
}

