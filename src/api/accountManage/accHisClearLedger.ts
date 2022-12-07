import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function accHisClearLedgerList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accHisClearLedger/query",
			method: "post",
			data,
      		params,
		}
	)
}