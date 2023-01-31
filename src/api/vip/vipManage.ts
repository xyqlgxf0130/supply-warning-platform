import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function vipInfoList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "vipInfo/query",
			method: "post",
			data,
			params,
		}
	)
}

// 新增会员
export function addVip(data: object) {
	return request(
		{
			url: "vipInfo/addVip",
			method: "POST",
			data,
		}
	)
}

// 转为企业会员
export function ToCompanyVip(data: object) {
	return request(
		{
			url: "vipInfo/convertToCompanyVip",
			method: "POST",
			data,
		}
	)
}

// 会员菜单角色
export function vipMenuRoleList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "vipInfo/query",
			method: "post",
			data,
			params,
		}
	)
}