import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function shopTypeDetailList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"mchType/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function shopTypeDetailAdd<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"mchType",
			method: "post",
			data,
		}
	)
}

export function shopTypeDetailEdit<T>(data:object,params:number) {
	return request<respFace<T>>(
		{
			url:"mchType/"+params,
			method: "put",
			data,
		}
	)
}

export function shopTypeDetailDel<T>(params:number) {
	return request<respFace<T>>(
		{
			url:"mchType/"+params,
			method: "delete",
		}
	)
}