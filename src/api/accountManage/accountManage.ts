import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function accClearLedgerList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accClearLedger/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function accHisClearLedgerList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accHisClearLedger/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function accHisPersonalLedgerList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accHisPersonalLedger/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function accHisTransList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accHisTrans/query",
			method: "post",
			data,
      		params,
		}
	)
}


export function accMerInfoList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accMerInfo/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function addAccMerInfo(data: object) {
	return request(
		{
			url: "accMerInfo", 
			method: "post",
			data,
		}
	)
}

export function editAccMerInfo(data: object,id?: string) {
	return request(
		{
			url: "accMerInfo/" + id,
			method: "put",
			data,
		}
	)
}

export function delAccMerInfo(id?: string) {
	return request(
		{
			url: "accMerInfo/" + id,
			method: "DELETE",
		}
	)
}



export function accMerOrderList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accMerOrder/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function accPersonalChargeList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accRptPersonalCharge/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function accPersonalLedgerList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accBtcPersonalLedger/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function accPlatformMchInfoList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accPlatformMchInfo/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function accRptMchSettleList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accRptMchSettle/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function accRptPersonalClearList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accRptPersonalClear/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function accSysIssuAccTypeList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accSysIssuAccType/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function accPlatformTransList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accPlatformTrans/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function accRptCompanyBillList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accRptCompanyBill/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function accRptCompanyLedgerList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accRptCompanyLedger/query",
			method: "post",
			data,
      		params,
		}
	)
}