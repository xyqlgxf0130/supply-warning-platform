import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function accPersonalLedgerList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accBtcPersonalLedger/query",
			method: "post",
			data,
      		params,
		}
	)
}