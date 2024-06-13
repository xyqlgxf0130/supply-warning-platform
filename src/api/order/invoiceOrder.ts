import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function OrderJoggleList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "tOrderJoggle/query",
			method: "post",
			data,
			params,
		}
	)
}

export function joggleDataDo<T>(data: object) {
	return request<T>(
		{
			url: "tOrderJoggle/joggleDataDo",
			method: "post",
			data,
		}
	)
}

export function addJoggleData<T>(data: object) {
	return request<T>(
		{
			url: "tOrderJoggle/addJoggleData",
			method: "post",
			data,
		}
	)
}

export function updJoggleData(data: object) {
	return request(
		{
			url: "tOrderJoggle/updJoggleData",
			method: "post",
			data
		}
	)
}

export function examine(data: object) {
	return request(
		{
			url: "tOrderJoggle/examine",
			method: "post",
			data
		}
	)
}

export function uploadImage(data: FormData, params: any, url = '/file/uploadImage') {
	return file.upload(data, params, url)
}

export function queryTemp<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "tOrderJoggle/queryTemp",
			method: "post",
			data,
			params,
		}
	)
}

export function getAllDataHis<T>(data: object) {
	return request<T>(
		{
			url: "tOrderJoggle/getAllDataHis",
			method: "post",
			data,
		}
	)
}

export function doJoggleData<T>(data: object) {
	return request<T>(
		{
			url: "tOrderJoggle/doJoggleData",
			method: "post",
			data,
		}
	)
}

export function queryInvoiceTrans<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "invoice/queryInvoiceTrans",
			method: "post",
			data,
			params,
		}
	)
}