import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function shopGroupList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"mchGroup/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function shopGroupAdd<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"mchGroup",
			method: "post",
			data,
		}
	)
}

export function shopGroupEdit<T>(data:object,params:number) {
	return request<respFace<T>>(
		{
			url:"mchGroup/"+params,
			method: "put",
			data,
		}
	)
}

export function shopGroupDel<T>(params:number) {
	return request<respFace<T>>(
		{
			url:"mchGroup/"+params,
			method: "delete",
		}
	)
}