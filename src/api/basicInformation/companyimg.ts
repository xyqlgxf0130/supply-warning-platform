import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import {file} from '../fileApi'

export function sysCompanyImgList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"sysCompany/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function addCompanyImg(data: object) {
	return request(
		{
			url: "sysCompany/add",
			method: "post",
			data,
		}
	)
}

export function editCompanyImg(id: string, data: object) {
	return request(
		{
			url: "sysCompany/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delCompanyImg(id: string) {
	return request(
		{
			url: "sysCompany/" + id,
			method: "DELETE",
		}
	)
}

export function uploadImage(data:FormData,params:any, url='/file/uploadImage'){
	return file.upload(data,params, url )
}