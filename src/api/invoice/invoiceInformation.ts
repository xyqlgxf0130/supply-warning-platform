import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function invoiceInformationList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"invoice/query",
			method: "post",
			data,
      		params,
		}
	)
}