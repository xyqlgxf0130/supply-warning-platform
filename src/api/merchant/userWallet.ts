import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function userWalletInfoList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"userWalletInfo/query",
			method: "post",
			data,
            params,
		}
	)
}

export function userWalletTotalList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"userWalletTotal/query",
			method: "post",
			data,
            params,
		}
	)
}