import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function transAccLockList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"transAccLock/query",
			method: "post",
			data,
      		params,
		}
	)
}