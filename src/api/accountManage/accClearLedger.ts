import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function accClearLedgerList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accClearLedger/query",
			method: "post",
			data,
      		params,
		}
	)
}