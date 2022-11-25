import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getQrcodeUrlList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"qrcodeUrl/query",
			method: "post",
			data,
      params,
		}
	)
}
//按id查询
export function getQrcodeUrl(data:object) {
	return request(
		{
			url:"qrcodeUrl/2",
			method: "get",
			data,
		}
	)
}

export function addQrcodeUrl(data:object) {
	return request(
		{
			url:"qrcodeUrl/",
			method: "post",
			data,
		}
	)
}

export function editQrcodeUrl(data:object) {
	return request(
		{
			url:"qrcodeUrl/1529036548233424898",
			method: "put",
			data,
		}
	)
}

export function deleteQrcodeUrl(id:number) {
	return request(
		{
			url:"qrcodeUrl/"+id,
			method: "delete",
		}
	)
}




