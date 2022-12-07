import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function accHisTransList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accHisTrans/query",
			method: "post",
			data,
      		params,
		}
	)
}