import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function vipCouponList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"vipCoupon/query",
			method: "post",
			data,
      		params,
		}
	)
}