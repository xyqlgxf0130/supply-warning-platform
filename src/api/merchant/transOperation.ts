import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function transOperationList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"transOperation/query",
			method: "post",
			data,
            params,
		}
	)
}