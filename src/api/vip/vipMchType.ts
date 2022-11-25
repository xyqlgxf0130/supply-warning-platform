import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getVipList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"vipMchType/query",
			method: "post",
			data,
            params,
		}
	)
}





