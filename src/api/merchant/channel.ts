import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import { file } from '../fileApi'

export function ChannelList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"deviceChannel/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function addChannel(data: object) {
	return request(
		{
			url: "deviceChannel", 
			method: "post",
			data,
		}
	)
}

export function editChannel(data: object,id?: string) {
	return request(
		{
			url: "deviceChannel/" + id,
			method: "put",
			data,
		}
	)
}

export function delChannel(id?: string) {
	return request(
		{
			url: "deviceChannel/" + id,
			method: "DELETE",
		}
	)
}


// export function downloadTemp(fileName: any, saveName: string) {
// 	file.download('/xls/downloadTemp?fileName=' + fileName, saveName)
// }

// // 批量导入/新增
// export function upload(data: FormData, params?: any, url = '/device/batchDeviceInfo') {
// 	return file.upload(data, params, url)
// }