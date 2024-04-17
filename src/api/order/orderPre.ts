import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function orderPreList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "orderPre/query",
			method: "post",
			data,
			params,
		}
	)
}

export function addPre<T>(data: object) {
	return request<respFace<T>>(
		{
			url: "orderPre/addPre",
			method: "post",
			data,
		}
	)
}
export function editPre<T>(data: object) {
	return request<respFace<T>>(
		{
			url: "orderPre/editPre",
			method: "post",
			data,
		}
	)
}

export function refundPre<T>(data: object) {
	return request<respFace<T>>(
		{
			url: "orderPre/refund",
			method: "post",
			data,
		}
	)
}

export function refundAudit<T>(data: object) {
	return request<respFace<T>>(
		{
			url: "orderPre/refundAudit",
			method: "post",
			data,
		}
	)
}

export function getOrgUsers(data: object) {
	return request(
		{
			url: "baseUser/selectUserByOrg",
			method: "POST",
			data,
		}
	)
}

export function queryOrderPre(data: object) {
	return request(
		{
			url: "orderPre/queryOrderPre",
			method: "POST",
			data,
		}
	)
}

// 导出
export function Download(url: string, params: any, saveFile: string) {
	return file.export(url, params, saveFile)
  }


