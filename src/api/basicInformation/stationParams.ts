import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function stationParamsList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"SStationParams/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function stationParamsAdd<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"SStationParams",
			method: "post",
			data,
		}
	)
}

export function stationParamsEdit<T>(data:object,params:number) {
	return request<respFace<T>>(
		{
			url:"SStationParams/"+params,
			method: "put",
			data,
		}
	)
}

export function stationParamsDel<T>(params:number) {
	return request<respFace<T>>(
		{
			url:"SStationParams/"+params,
			method: "delete",
		}
	)
}