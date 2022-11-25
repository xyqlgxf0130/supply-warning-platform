import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getDeviceInfoList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"/assetsDevice/query",
			method: "post",
			data,
      params,
		}
	)
}

export function addDeviceInfo(data:object) {
	return request(
		{
			url:"assetsDevice/add",
			method: "post",
			data,
		}
	)
}

export function editDeviceInfo(data:object) {
	return request(
		{
			url:"assetsDevice/update",
			method: "put",
			data,
		}
	)
}

export function deleteDeviceInfo(id:string) {
	return request(
		{
			url:"assetsDevice/removeById/"+id,
			method: "delete",
			// data,
		}
	)
}

//批量导入
export function DeviceInfoImport(data:object) {
	return request(
		{
			url:"assetsDevice/batch",
			method: "POST",
			data,
		}
	)
}

//按id查询
export function getDeviceInfo(id:string) {
	return request(
		{
			url:"assetsDevice/queryById/"+id,
			method: "GET",
			// data,
		}
	)
}

