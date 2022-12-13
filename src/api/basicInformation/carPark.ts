import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function getCarParkList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "sysParkingInfo/query",
			method: "post",
			data,
			params,
		}
	)
}

// 按id查询
export function getCarPark<T>(id: string) {
	return request<respFace<T>>(
		{
			url: "sysParkingInfo/" + id,
			method: "GET",
		}
	)
}

export function addCarPark(data: object) {
	return request(
		{
			url: "sysParkingInfo",
			method: "post",
			data,
		}
	)
}

export function editCarPark(id: string, data: object) {
	return request(
		{
			url: "sysParkingInfo/" + id,
			method: "PUT",
			data,
		}
	)
}

export function delCarPark(id: string) {
	return request(
		{
			url: "sysParkingInfo/" + id,
			method: "DELETE",
		}
	)
}

export function uploadImage(data: FormData, params: any, url = '/file/uploadImage') {
	return file.upload(data, params, url)
}
