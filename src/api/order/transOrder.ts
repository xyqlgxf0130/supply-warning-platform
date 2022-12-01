import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function transOrderList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"transOrder/query",
			method: "post",
			data,
      		params,
		}
	)
}