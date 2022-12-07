import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function accPlatformMchInfoList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accPlatformMchInfo/query",
			method: "post",
			data,
      		params,
		}
	)
}