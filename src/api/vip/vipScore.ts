import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getVipScoreList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"VipScore/query",
			method: "post",
			data,
      		params,
		}
	)
}