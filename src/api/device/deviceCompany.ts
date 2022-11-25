import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getDeviceCompanyList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"AssetsCompany/query",
			method: "post",
			data,
      params,
		}
	)
}

export function addDeviceCompany(data:object) {
	return request(
		{
			url:"AssetsCompany/add",
			method: "post",
			data,
		}
	)
}

export function editDeviceCompany(data:object) {
	return request(
		{
			url:"AssetsCompany/update",
			method: "put",
			data,
		}
	)
}

export function deleteDeviceCompany(id:string) {
	return request(
		{
			url:"AssetsCompany/"+id,
			method: "delete",
			// data,
		}
	)
}

//批量导入
export function DeviceCompanyImport(data:object) {
	return request(
		{
			url:"AssetsCompany/batch",
			method: "POST",
			data,
		}
	)
}

//按id查询
export function getDeviceCompany(id:string) {
	return request(
		{
			url:"AssetsCompany/queryById/"+id,
			method: "GET",
			// data,
		}
	)
}

