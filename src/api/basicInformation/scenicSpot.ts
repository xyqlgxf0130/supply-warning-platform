import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function getScenicSpotList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "sysAttractionsInfo/query",
			method: "post",
			data,
			params,
		}
	)
}

// 按id查询
export function getScenicSpot<T>(id: string) {
	return request<respFace<T>>(
		{
			url: "sysAttractionsInfo/" + id,
			method: "GET",
		}
	)
}

export function addScenicSpot(data: object) {
	return request(
		{
			url: "sysAttractionsInfo",
			method: "post",
			data,
		}
	)
}

export function editScenicSpot(id: string, data: object) {
	return request(
		{
			url: "sysAttractionsInfo/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delScenicSpot(id: string) {
	return request(
		{
			url: "sysAttractionsInfo/" + id,
			method: "DELETE",
		}
	)
}

export function uploadImage(data: FormData, params: any, url = '/file/uploadImage') {
	return file.upload(data, params, url)
}
