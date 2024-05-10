import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

//用户开始
export function getUserList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "baseUser/query",
			method: "post",
			data,
			params,
		}
	)
}

export function getUserInfo<T>(params: object) {
	return request<T>(
		{
			url: "baseUser/userInfo",
			method: "get",
			params,
		}
	)
}

export function addUser(data: object) {
	return request(
		{
			url: "baseUser/addUser",
			method: "post",
			data,
		}
	)
}

//后端保存用户输入的：银行id，部门编号，食堂列表
// export function userCanteen(data: object) {
// 	return request(
// 		{
// 			url: "baseUser/competence",
// 			method: "post",
// 			data,
// 		}
// 	)
// }

export function editUser(data: object) {
	return request(
		{
			url: "baseUser/updateUser",
			method: "post",
			data,
		}
	)
}

export function delUser(params: object) {
	return request(
		{
			url: "baseUser/delUser",
			method: "get",
			params,
		}
	)
}

export function editUserPwd(data: object) {
	return request(
		{
			url: "baseUser/chPwd",
			method: "post",
			data,
		}
	)
}

export function addAuth(data: object) {
	return request(
		{
			url: "baseUserData",
			method: "post",
			data,
		}
	)
}

export function editAuth(id: string, data: object) {
	return request(
		{
			url: "baseUserData/" + id,
			method: "PUT",
			data,
		}
	)
}

export function getAuth(data: string) {
	return request(
		{
			url: "baseUserData/queryByUserId?userId=" + data,
			method: "get",
		}
	)
}

export function getWechatCode(data: string) {
	return request(
		{
			url: "baseUser/wechatCode?userId=" + data,
			method: "get",
		}
	)
}

export function bindWechat(data: object) {
	return request(
		{
			url: "baseUser/bindWechat",
			method: "post",
			data,
		}
	)
}

export function resetUserPwd(params: object) {
	return request(
		{
			url: "baseUser/resetPwd",
			method: "get",
			params,
		}
	)
}

export const userLogout = <T>(data: object) => {
	return request<T>({
		url: "/auth/logout",
		method: 'post',
		data
	});
}
//用户结束

// 角色开始
export function getRoleList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "baseRole/query",
			method: "post",
			data,
			params,
		}
	)
}

export function getRoleByOrg<T>(params: object) {
	return request<T>(
		{
			url: "baseRole/queryByOrg",
			method: "get",
			params,
		}
	)
}

export function addRole(data: object) {
	return request(
		{
			url: "baseRole/addRole",
			method: "post",
			data,
		}
	)
}

export function editRole(data: object) {
	return request(
		{
			url: "baseRole/updateRole",
			method: "post",
			data,
		}
	)
}

export function setRoleAuth(data: object) {
	return request(
		{
			url: "baseRole/updateRoleFunc",
			method: "post",
			data,
		}
	)
}

export function delRole(params: object) {
	return request(
		{
			url: "baseRole/deleteRole",
			method: "get",
			params,
		}
	)
}

export function getRoleAuth<T>(params: any) {
	return request<respFace<T>>(
		{
			url: "baseRole/getCheckedMenuList",
			method: "get",
			params,
		}
	)
}

export function updateRoleOrg<T>(data: object) {
	return request<respFace<T>>(
		{
			url: "baseRole/updateRoleOrg",
			method: "post",
			data,
		}
	)
}
//角色结束

// 批量导入/新增
export function upload(data: FormData, params?: any, url = '/baseUser/batchAddUser') {
	return file.upload(data, params, url)
}

export function uploadExit(data: FormData, params?: any, url = '/baseUser/batchChOnePwd') {
	return file.upload(data, params, url)
}

