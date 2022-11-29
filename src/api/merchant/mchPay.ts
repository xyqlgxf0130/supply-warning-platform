import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getMchPayList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"mchPay/query",
			method: "post",
			data,
            params,
		}
	)
}