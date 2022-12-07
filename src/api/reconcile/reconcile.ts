import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

// 商户对账
export function getDzMerTrans<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"dzMerTrans/query",
			method: "post",
			data,
      params,
		}
	)
}


// 银行对账
export function getDzAcqTrans<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"dzAcqTrans/query",
			method: "post",
			data,
      params,
		}
	)
}

// 对账结果
export function getDzStatResult<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"/dzStatResult/query",
			method: "post",
			data,
      params,
		}
	)
}

// 错账汇总
export function getDzError<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"/dzErrTrans/query",
			method: "post",
			data,
      params,
		}
	)
}

export function accHisTransAcc<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accHisTransAcc/query",
			method: "post",
			data,
      params,
		}
	)
}

export function accHisTransAccLock<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accHisTransAccLock/query",
			method: "post",
			data,
      params,
		}
	)
}