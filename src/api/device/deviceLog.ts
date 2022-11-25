import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getDeviceLogList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"AssetsDeviceLog/query",
			method: "post",
			data,
      params,
		}
	)
}

export function addDeviceLog(data:object) {
	return request(
		{
			url:"AssetsDeviceLog/add",
			method: "post",
			data,
		}
	)
}

export function editDeviceLog(data:object) {
	return request(
		{
			url:"AssetsDeviceLog/update",
			method: "put",
			data,
		}
	)
}

export function deleteDeviceLog(id:string) {
	return request(
		{
			url:"AssetsDeviceLog//delete/"+id,
			method: "delete",
			// data,
		}
	)
}



//按id查询
export function getDeviceLog(id:string) {
	return request(
		{
			url:"AssetsDeviceLog/queryById/"+id,
			method: "GET",
			// data,
		}
	)
}

