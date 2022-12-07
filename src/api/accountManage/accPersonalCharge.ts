import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function accPersonalChargeList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accRptPersonalCharge/query",
			method: "post",
			data,
      		params,
		}
	)
}