import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function getFeeTypeList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"feeType/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function addFeeType(data: object) {
	return request(
		{
			url: "feeType/",
			method: "post",
			data,
		}
	)
}

export function editFeeType(data: object,id?: string) {
	return request(
		{
			url: "feeType/" + id,
			method: "PUT",
			data,
		}
	)
}

export function deleteFeeType(id?: string) {
	return request(
		{
			url: "feeType/" + id,
			method: "DELETE",
		}
	)
}

export function uploadImage(data: FormData, params: any, url = '/file/uploadImage') {
	return file.upload(data, params, url)
}