import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function OrderJoggleList<T>(data: object, params: object) {
	return request<respFace<T>>(
		{
			url: "tOrderJoggle/query",
			method: "post",
			data,
			params,
		}
	)
}

export function joggleDataDo<T>(data: object) {
	return request<T>(
	  {
		url: "tOrderJoggle/joggleDataDo",
		method: "post",
		data,
	  }
	)
  }

  export function addJoggleData<T>(data: object) {
	return request<T>(
	  {
		url: "tOrderJoggle/addJoggleData",
		method: "post",
		data,
	  }
	)
  }

  export function updJoggleData(data: object) {
	return request(
		{
			url: "tOrderJoggle/updJoggleData",
			method: "post",
			data
		}
	)
}