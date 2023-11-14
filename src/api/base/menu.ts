import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { DataFace } from "@/interface/moduleFace"
import { file } from '../fileApi'

//菜单开始
export function getmenuTree<T>(params:any) {
	return request<T>(
		{
			url:"baseMenu/menuTree",
			method: "get",
			params,
		}
	)
}

export function addmenu(data:any) {
	return request(
		{
			url:"baseMenu/addMenu",
			method: "post",
			data,
		}
	)
}

export function editmenu(data:any) {
	return request(
		{
			url:"baseMenu/updateMenu",
			method: "post",
			data,
		}
	)
}



export function delmenu(params:any) {
	return request(
		{
			url:"baseMenu/deleteMenu",
			method: "get",
			params,
		}
	)
}
// 菜单结束

// 模块开始
export function addModule(data:object) {
	return request(
		{
			url:"baseModule/addModule",
			method: "post",
			data,
		}
	)
}

export function getModuleList<T>(data:object,params:object) {
	return request<respFace<DataFace>>(
		{
			url:"baseModule/query",
			method: "post",
			data,
            params,
		}
	)
}

export function editModule(data:object) {
	return request(
		{
			url:"baseModule/updateModule",
			method: "post",
			data,
		}
	)
}

export function delModule(params:object) {
	return request(
		{
			url:"baseModule/delModule",
			method: "get",
			params,
		}
	)
}
// 模块结束

// 功能按钮开始
export function getElementList<T>(menuId:string) {
	return request<T>(
		{
			url:"element/list?menuId="+ menuId,
			method: "get",
		}
	)
}

export function addElement(data:object) {
	return request(
		{
			url:"element/addElement",
			method: "post",
			data,
		}
	)
}

export function editElement(data:object) {
	return request(
		{
			url:"element/updateElement",
			method: "post",
			data,
		}
	)
}

export function delElement(data:object) {
	return request(
		{
			url:"element/deleteElement",
			method: "post",
			data,
		}
	)
}
// 功能按钮结束

// 参数管理
export function sysArgList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"sysArg/query",
			method: "post",
			data,
            params,
		}
	)
}

export function addSysArg(data: object) {
	return request(
		{
			url: "sysArg",
			method: "post",
			data,
		}
	)
}

export function editSysArg(name: string,data: object) {
	return request(
		{
			url: "sysArg/" + name,
			method: "put",
			data,
		}
	)
}

export function delSysArg(name: string) {
	return request(
		{
			url: "sysArg/" + name,
			method: "DELETE",
		}
	)
}

export function uploadImage(data: FormData, params: any, url = '/file/uploadImage') {
	return file.upload(data, params, url)
}