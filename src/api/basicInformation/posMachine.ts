import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function posMachineList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"posInfo/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function posMachineAdd<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"posInfo",
			method: "post",
			data,
		}
	)
}

export function posMachineEdit<T>(data:object,params:number) {
	return request<respFace<T>>(
		{
			url:"posInfo/"+params,
			method: "put",
			data,
		}
	)
}

export function posMachineDel<T>(params:number) {
	return request<respFace<T>>(
		{
			url:"posInfo/"+params,
			method: "delete",
		}
	)
}