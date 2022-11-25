import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getDeviceStockList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"AssetsDeviceIn/query",
			method: "post",
			data,
      params,
		}
	)
}

export function addDeviceStock(data:object) {
	return request(
		{
			url:"AssetsDeviceIn/add",
			method: "post",
			data,
		}
	)
}

export function editDeviceStock(data:object) {
	return request(
		{
			url:"AssetsDeviceIn/update",
			method: "put",
			data,
		}
	)
}

export function deleteDeviceStock(id:string) {
	return request(
		{
			url:"AssetsDeviceIn/delete/"+id,
			method: "delete",
			// data,
		}
	)
}

//批量导入
export function DeviceStockImport(data:object) {
	return request(
		{
			url:"AssetsDeviceIn/batch",
			method: "POST",
			data,
		}
	)
}

//按id查询
export function getDeviceStock(id:string) {
	return request(
		{
			url:"AssetsDeviceIn/queryById/"+id,
			method: "GET",
			// data,
		}
	)
}

