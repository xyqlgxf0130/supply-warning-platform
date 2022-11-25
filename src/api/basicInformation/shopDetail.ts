import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function shopDetailList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"mch/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function shopDetailAdd<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"mch",
			method: "post",
			data,
		}
	)
}

export function shopDetailEdit<T>(data:object,params:number) {
	return request<respFace<T>>(
		{
			url:"mch/"+params,
			method: "put",
			data,
		}
	)
}

export function shopDetailDel<T>(params:number) {
	return request<respFace<T>>(
		{
			url:"mch/"+params,
			method: "delete",
		}
	)
}