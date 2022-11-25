import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function stationOilMachList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"stationOilMach/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function stationOilMachAdd<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"stationOilMach",
			method: "post",
			data,
		}
	)
}

export function stationOilMachEdit<T>(data:object,params:number) {
	return request<respFace<T>>(
		{
			url:"stationOilMach/"+params,
			method: "put",
			data,
		}
	)
}

export function stationOilMachDel<T>(params:number) {
	return request<respFace<T>>(
		{
			url:"stationOilMach/"+params,
			method: "delete",
		}
	)
}