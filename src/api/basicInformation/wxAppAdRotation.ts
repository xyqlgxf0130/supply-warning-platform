import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"
import {file} from '../fileApi'

export function wxAppAdRotationList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"sStationImage/query",
			method: "post",
			data,
      		params,
		}
	)
}

export function wxAppAdRotationAdd<T>(data:object) {
	return request<respFace<T>>(
		{
			url:"sStationImage",
			method: "post",
			data,
		}
	)
}

export function wxAppAdRotationEdit<T>(data:object,params:number) {
	return request<respFace<T>>(
		{
			url:"sStationImage/"+params,
			method: "put",
			data,
		}
	)
}

export function wxAppAdRotationDel<T>(params:number) {
	return request<respFace<T>>(
		{
			url:"sStationImage/"+params,
			method: "delete",
		}
	)
}

export function uploadImage(data:FormData,params:any, url='/file/uploadImage'){
	return file.upload(data,params, url )
}
