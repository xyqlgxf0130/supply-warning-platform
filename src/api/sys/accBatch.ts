import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function setClearDate<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"check/setClearDate",
			method: "post",
			data,
		}
	)
}

export function initTmp<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"check/initTmp",
			method: "post",
			data,
		}
	)
}
export function checkAccountTrans<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"check/checkAccountTrans",
			method: "post",
			data,
		}
	)
}
export function checkAllAmt<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"check/checkAllAmt",
			method: "post",
			data,
		}
	)
}
export function toHis<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"check/toHis",
			method: "post",
			data,
		}
	)
}
export function personalLedger<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"check/personalLedger",
			method: "post",
			data,
		}
	)
}
export function nextClearReady<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"check/nextClearReady",
			method: "post",
			data,
		}
	)
}
export function companyLedger<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"check/companyLedger",
			method: "post",
			data,
		}
	)
}
export function companyBillCreate<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"check/companyBillCreate",
			method: "post",
			data,
		}
	)
}
export function personalClearCreate<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"check/personalClearCreate",
			method: "post",
			data,
		}
	)
}
export function mchClearInfo<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"check/mchClearInfo",
			method: "post",
			data,
		}
	)
}


