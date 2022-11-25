import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function getVipInfoOrgList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"VipInfoOrg/query",
			method: "post",
			data,
      		params,
		}
	)
}