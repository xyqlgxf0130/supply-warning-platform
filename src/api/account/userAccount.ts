import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function userAccountList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"userAccount/query",
			method: "post",
			data,
            params,
		}
	)
}