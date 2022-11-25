import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getVipCouponList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"VipCoupon/query",
			method: "post",
			data,
      		params,
		}
	)
}