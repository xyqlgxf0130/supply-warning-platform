import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getTownReimburse<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "VipInfoReimbursement/query",
			method: "post",
			data,
			params,
		}
	)
}

export function addTownReimburse(data: object) {
	return request(
		{
			url: "VipInfoReimbursement/add",
			method: "post",
			data,
		}
	)
}

// export function editTownReimburse(data:object) {
export function editTownReimburse(id: string, data: object) {
	return request(
		{
			url: "VipInfoReimbursement/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delTownReimburse(id: string) {
	return request(
		{
			url: "VipInfoReimbursement/" + id,
			method: "DELETE",
		}
	)
}


export function toVoidReimburse(data: object) {
	return request(
		{
			url: "VipInfoReimbursement/edit",
			method: "post",
			data,
		}
	)
}

export function auditReimburse(data: object) {
	return request(
		{
			url: "VipInfoReimbursement/audit",
			method: "post",
			data,
		}
	)
}

export function auditBatchReimburse(data: object) {
	return request(
		{
			url: "VipInfoReimbursement/auditBatch",
			method: "post",
			data,
		}
	)
}


export function getTownReimburseWarning<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "VipInfoReimbursementErr/query",
			method: "post",
			data,
			params,
		}
	)
}

export function toVoidErrReimburse(data: object) {
	return request(
		{
			url: "VipInfoReimbursementErr/edit",
			method: "post",
			data,
		}
	)
}

export function queryAcc(data: object) {
	return request(
		{
			url: "yq/queryAcc",
			method: "post",
			data,
			transFlag:true
		}
	)
}

export function corpTrans(data: object) {
	return request(
		{
			url: "yq/corpTrans",
			method: "post",
			data,
			transFlag:true
		}
	)
}

export function corpTransBatch(data: object) {
	return request(
		{
			url: "yq/corpTransBatch",
			method: "post",
			data,
			transFlag:true
		}
	)
}

