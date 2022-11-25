import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function invoiceTitleList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"invoiceHeader/query",
			method: "post",
			data,
      		params,
		}
	)
}