import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function sysImgList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "sysImg/query",
			method: "post",
			data,
			params,
		}
	)
}

export function addImg(data: object) {
	return request(
		{
			url: "sysImg",
			method: "post",
			data,
		}
	)
}

export function editImg(id: string, data: object) {
	return request(
		{
			url: "sysImg/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delImg(id: string) {
	return request(
		{
			url: "sysImg/" + id,
			method: "DELETE",
		}
	)
}

export function uploadImage(data: FormData, params: any, url = '/file/uploadImage') {
	return file.upload(data, params, url)
}

// export function uploadImages(data: FormData, params: any, url = '/file/uploadImage') {
// 	return file.upload(data, params, url)
// }