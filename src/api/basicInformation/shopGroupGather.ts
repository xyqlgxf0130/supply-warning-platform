import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function shopGroupGatherList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"mchGroupList/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function shopGroupGatherAdd<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"mchGroupList",
			method: "post",
			data,
		}
	)
}

export function shopGroupGatherEdit<T>(data:object,params:number) {
	return request<respFace<T>>(
		{
			url:"mchGroupList/"+params,
			method: "put",
			data,
		}
	)
}

export function shopGroupGatherDel<T>(params:number) {
	return request<respFace<T>>(
		{
			url:"mchGroupList/"+params,
			method: "delete",
		}
	)
}