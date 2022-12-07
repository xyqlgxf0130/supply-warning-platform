import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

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