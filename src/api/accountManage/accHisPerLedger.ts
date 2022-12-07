import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function accHisPersonalLedgerList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accHisPersonalLedger/query",
			method: "post",
			data,
      		params,
		}
	)
}