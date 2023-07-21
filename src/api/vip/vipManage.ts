import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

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

export function editVip(id: string, data: object) {
	return request(
		{
			url: `vipInfo/${id}`,
			method: "PUT",
			data,
		}
	)
}

export function editVipUser(data: object) {
	return request(
		{
			url: `vipInfo/editVip`,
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

// 转为党员
export function ToParty(data: object) {
	return request(
		{
			url: "vipInfo/convertToParty",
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

export function queryMenu<T>() {
	return request<respFace<T>>(
		{
			url: "sysMenu/queryMenu",
			method: "get",
		}
	)
}

// 批量导入/新增
export function upload(data: FormData, params?: any, url = '/vipInfo/batch') {
	return file.upload(data, params, url)
}

// 导出
export function vipDownload(url: string, params: any, saveFile: string) {
	return file.export(url, params, saveFile)
}