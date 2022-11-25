import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getVipTownList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "vipTownInfo/query",
			method: "post",
			data,
			params,
		}
	)
}

export function addVipTown(data: object) {
	return request(
		{
			url: "vipTownInfo/add",
			method: "post",
			data,
		}
	)
}

export function checkType(data: object) {
	return request(
		{
			url: "vipTownInfo/checkType",
			method: "post",
			data,
		}
	)
}

export function checkStatus(data: object) {
	return request(
		{
			url: "vipTownInfo/checkStatus",
			method: "post",
			data,
		}
	)
}

// export function editVipTown(id: string, data: object) {
// 	return request(
// 		{
// 			url: "edit/" + id,
// 			method: "put",
// 			data,
// 		}
// 	)
// }

export function editVipTown(data: object) {
	return request(
		{
			url: "vipTownInfo/edit",
			method: "post",
			data,
		}
	)
}

// 获取手机号或获取身份证
export function getDecrypt(data: object) {
	return request(
		{
			url: "vipTownInfo/getDecrypt",
			method: "post",
			data,
		}
	)
}


// 按照id查询
export function getVipTown<T>(id: string) {
	return request<T>(
		{
			url: "vipTownInfo/" + id,
			method: "GET",
		}
	)
}

export function delVipTown(id: string) {
	return request(
		{
			url: "vipTownInfo/" + id,
			method: "DELETE",
		}
	)
}

// 查询户主信息
export function getHouseholder<T>(data: string) {
	return request<T>(
		{
			url: "vipTownInfo/queryByIdCard?idCardHolder=" + data,
			method: "GET",
		}
	)
}