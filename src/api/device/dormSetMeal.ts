import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getComboList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"/combo/query",
			method: "post",
			data,
      params,
		}
	)
}

// export function addDeviceType(data:object) {
// 	return request(
// 		{
// 			url:"AssetsDeviceType/add",
// 			method: "post",
// 			data,
// 		}
// 	)
// }

// export function editDeviceType(data:object) {
// 	return request(
// 		{
// 			url:"AssetsDeviceType/update",
// 			method: "put",
// 			data,
// 		}
// 	)
// }

// export function deleteDeviceType(id:string) {
// 	return request(
// 		{
// 			url:"AssetsDeviceType/delete/"+id,
// 			method: "delete",
// 			// data,
// 		}
// 	)
// }

// //批量导入
// export function DeviceTypeImport(data:object) {
// 	return request(
// 		{
// 			url:"AssetsDeviceType/batch",
// 			method: "POST",
// 			data,
// 		}
// 	)
// }

// //按id查询
// export function getDeviceType(id:string) {
// 	return request(
// 		{
// 			url:"AssetsDeviceType/queryById/"+id,
// 			method: "GET",
// 			// data,
// 		}
// 	)
// }

