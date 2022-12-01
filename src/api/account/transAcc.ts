import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function transAccList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"transAcc/query",
			method: "post",
			data,
      		params,
		}
	)
}