import request from "@/utils/net/request"
import { respFace } from "@/interface/indexFace"

export function accRptCompanyLedgerList<T>(data:object,params:object) {
	return request<respFace<T>>(
		{
			url:"accRptCompanyLedger/query",
			method: "post",
			data,
      		params,
		}
	)
}